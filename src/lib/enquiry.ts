export interface LocationEnquiryContext {
  locationId?: string;
  locationSlug?: string;
  sourceGroup?: string;
  administrativeState?: string | null;
  sourcePage: string;
  selectedServiceId?: string | null;
  selectedPackageId?: string | null;
}

export interface EnquiryPayload {
  fullName: string;
  mobileNumber: string;
  email?: string;
  state?: string;
  city?: string;
  interestedService?: string;
  interestedPackage?: string;
  message?: string;
  consentAccepted?: boolean;
  consentVersion?: string;
  sourcePage: string;
  submittedAt: string;
  locationContext?: LocationEnquiryContext;
}

export interface EnquirySubmitResult {
  ok: boolean;
  previewMode?: boolean;
  message?: string;
  error?: string;
}

export const CONSENT_VERSION = "2026-04-v1";

export function normalizeIndianMobile(raw: string): string {
  const digits = raw.replace(/\D/g, "");
  if (digits.length === 12 && digits.startsWith("91")) {
    return digits.slice(2);
  }
  if (digits.length === 11 && digits.startsWith("0")) {
    return digits.slice(1);
  }
  return digits;
}

export function isValidIndianMobile(raw: string): boolean {
  const normalized = normalizeIndianMobile(raw);
  return /^[6-9]\d{9}$/.test(normalized);
}

export function isValidEmail(email: string): boolean {
  if (!email.trim()) return true;
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
}

export async function submitEnquiry(
  payload: EnquiryPayload
): Promise<EnquirySubmitResult> {
  const baseUrl = (process.env.NEXT_PUBLIC_API_URL || "").replace(/\/$/, "");
  const endpoint = `${baseUrl}/api/enquiry`;

  try {
    const response = await fetch(endpoint, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(payload),
    });

    const data = (await response.json().catch(() => ({}))) as EnquirySubmitResult;

    if (!response.ok) {
      return {
        ok: false,
        previewMode: Boolean(data.previewMode),
        error:
          data.error ||
          "Enquiry submission could not be completed. Please try again later.",
      };
    }

    return {
      ok: true,
      message:
        data.message || "Thank you for your enquiry. Your request has been received.",
    };
  } catch {
    return {
      ok: false,
      error:
        "Network unavailable. Please check your connection and try again.",
    };
  }
}
