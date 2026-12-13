import { NextResponse } from "next/server";
import {
  EnquiryPayload,
  isValidEmail,
  isValidIndianMobile,
  normalizeIndianMobile,
} from "@/lib/enquiry";
import {
  ensureLeadsTable,
  getDbPool,
  isDatabaseConfigured,
} from "@/lib/db";

export async function POST(request: Request) {
  let body: Partial<EnquiryPayload>;

  try {
    body = (await request.json()) as Partial<EnquiryPayload>;
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid request payload." },
      { status: 400 }
    );
  }

  const fullName = (body.fullName || "").trim();
  const mobile = normalizeIndianMobile(body.mobileNumber || "");
  const email = (body.email || "").trim();
  const state = (body.state || "").trim();
  const city = (body.city || "").trim();
  const interestedService = (body.interestedService || "").trim();
  const interestedPackage = (body.interestedPackage || "").trim();
  const message = (body.message || "").trim();
  const consentAccepted = Boolean(body.consentAccepted);
  const consentVersion = (body.consentVersion || "2026-04-v1").trim();
  const sourcePage = (body.sourcePage || "/").trim();
  const locationSlug = body.locationContext?.locationSlug?.trim() || null;

  if (fullName.length < 2) {
    return NextResponse.json(
      { ok: false, error: "Please enter your full name." },
      { status: 400 }
    );
  }

  if (!isValidIndianMobile(mobile)) {
    return NextResponse.json(
      { ok: false, error: "Please enter a valid 10-digit Indian mobile number." },
      { status: 400 }
    );
  }

  if (email && !isValidEmail(email)) {
    return NextResponse.json(
      { ok: false, error: "Please enter a valid email address." },
      { status: 400 }
    );
  }

  if (!state || !city || !interestedService) {
    return NextResponse.json(
      { ok: false, error: "Please complete all required fields." },
      { status: 400 }
    );
  }

  if (!consentAccepted) {
    return NextResponse.json(
      { ok: false, error: "Privacy consent must be accepted before submitting." },
      { status: 400 }
    );
  }

  // 1. Direct MySQL / TiDB Cloud connection (shared with BEST OPTIONS ADVISORY Admin)
  if (isDatabaseConfigured()) {
    try {
      const formType =
        sourcePage === "/contact-us" || Boolean(email) || Boolean(message)
          ? "contact"
          : "popup";
      const prefix = formType === "contact" ? "BOA-CON" : "BOA-POP";
      const dateStr = new Date().toISOString().slice(0, 10).replace(/-/g, "");
      const randomSuffix = Math.floor(1000 + Math.random() * 9000);
      const leadRef = `${prefix}-${dateStr}-${randomSuffix}`;

      const ipAddress =
        request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
        request.headers.get("x-real-ip") ||
        "127.0.0.1";
      const userAgent = (
        request.headers.get("user-agent") || "Unknown"
      ).substring(0, 255);

      await ensureLeadsTable();
      const db = getDbPool();

      const insertSql = `
        INSERT INTO \`leads\` (
          \`form_type\`, \`lead_reference\`, \`full_name\`, \`mobile_number\`,
          \`email\`, \`state\`, \`city\`, \`interested_service\`, \`interested_package\`,
          \`message\`, \`consent_accepted\`, \`consent_version\`, \`source_page\`,
          \`location_slug\`, \`ip_address\`, \`user_agent\`, \`status\`, \`created_at\`
        ) VALUES (
          ?, ?, ?, ?,
          ?, ?, ?, ?, ?,
          ?, 1, ?, ?,
          ?, ?, ?, 'new', NOW()
        )
      `;

      await db.execute(insertSql, [
        formType,
        leadRef,
        fullName,
        mobile,
        email || null,
        state,
        city,
        interestedService,
        interestedPackage || null,
        message || null,
        consentVersion,
        sourcePage.substring(0, 255),
        locationSlug,
        ipAddress,
        userAgent,
      ]);

      return NextResponse.json({
        ok: true,
        leadReference: leadRef,
        message: "Thank you for your enquiry. Your request has been received.",
      });
    } catch (err) {
      console.error("[Enquiry DB Error]:", (err as Error).message);
      return NextResponse.json(
        {
          ok: false,
          error: "Unable to record enquiry at the moment. Please try again later.",
        },
        { status: 500 }
      );
    }
  }

  // 2. Optional external webhook fallback
  const webhookUrl = process.env.ENQUIRY_WEBHOOK_URL;
  if (webhookUrl) {
    try {
      const upstream = await fetch(webhookUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...body,
          fullName,
          mobileNumber: mobile,
          email: email || undefined,
          state,
          city,
          interestedService,
        }),
      });

      if (!upstream.ok) {
        return NextResponse.json(
          {
            ok: false,
            error: "Unable to record enquiry at the moment. Please try again later.",
          },
          { status: 502 }
        );
      }

      return NextResponse.json({
        ok: true,
        message: "Thank you for your enquiry. Your request has been received.",
      });
    } catch {
      return NextResponse.json(
        {
          ok: false,
          error: "Enquiry service is temporarily unavailable.",
        },
        { status: 502 }
      );
    }
  }

  // 3. Private Preview Gate when no DB or webhook is configured
  return NextResponse.json(
    {
      ok: false,
      previewMode: true,
      error:
        "Private Preview Mode: Form validation passed, but no live enquiry database endpoint is connected yet.",
    },
    { status: 503 }
  );
}
