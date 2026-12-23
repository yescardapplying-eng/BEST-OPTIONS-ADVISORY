"use client";

import React, { useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import { AlertCircle, CheckCircle2, ShieldAlert } from "lucide-react";
import {
  DEFAULT_INVESTMENT_OPTION,
  DEFAULT_SEGMENT_OPTION,
  ENQUIRY_PACKAGE_OPTIONS,
  ENQUIRY_SERVICE_OPTIONS,
  INDIAN_STATES_AND_UTS,
} from "@/data/indianStates";
import {
  LocationEnquiryContext,
  isValidEmail,
  isValidIndianMobile,
  normalizeIndianMobile,
  submitEnquiry,
} from "@/lib/enquiry";
import { trackEvent } from "@/lib/analytics";

interface ContactEnquiryFormProps {
  showEmailAndMessage?: boolean;
  submitLabel?: string;
  defaultState?: string;
  defaultCity?: string;
  locationContext?: LocationEnquiryContext;
}

export function ContactEnquiryForm({
  showEmailAndMessage = true,
  submitLabel = "Send Enquiry",
  defaultState = "",
  locationContext,
}: ContactEnquiryFormProps) {
  const pathname = usePathname();
  const router = useRouter();

  const [started, setStarted] = useState(false);
  const [fullName, setFullName] = useState("");
  const [mobileNumber, setMobileNumber] = useState("");
  const [email, setEmail] = useState("");
  const [stateValue, setStateValue] = useState(defaultState);
  const [segmentValue, setSegmentValue] = useState(DEFAULT_SEGMENT_OPTION);
  const [investmentValue, setInvestmentValue] = useState(
    DEFAULT_INVESTMENT_OPTION
  );
  const [message, setMessage] = useState("");

  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<
    "idle" | "submitting" | "success" | "error" | "preview"
  >("idle");
  const [statusMessage, setStatusMessage] = useState("");

  const markStarted = () => {
    if (!started) {
      setStarted(true);
      trackEvent("contact_form_start", { source_page: pathname });
    }
  };

  const validate = (): boolean => {
    const errors: Record<string, string> = {};
    if (fullName.trim().length < 2) {
      errors.fullName = "Please enter your full name.";
    }
    if (!isValidIndianMobile(mobileNumber)) {
      errors.mobileNumber =
        "Please enter a valid 10-digit Indian mobile number.";
    }
    if (showEmailAndMessage && email.trim() && !isValidEmail(email)) {
      errors.email = "Please enter a valid email address.";
    }
    setFieldErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (status === "submitting") return;
    if (!validate()) return;

    setStatus("submitting");
    setStatusMessage("");
    trackEvent("contact_form_submit", {
      source_page: pathname,
      service_id: segmentValue,
      package_id: investmentValue,
    });

    const result = await submitEnquiry({
      fullName: fullName.trim(),
      mobileNumber: normalizeIndianMobile(mobileNumber),
      email: showEmailAndMessage && email.trim() ? email.trim() : undefined,
      state: stateValue.trim() || undefined,
      interestedService: segmentValue || DEFAULT_SEGMENT_OPTION,
      interestedPackage: investmentValue || DEFAULT_INVESTMENT_OPTION,
      message: showEmailAndMessage && message.trim() ? message.trim() : undefined,
      sourcePage: pathname,
      submittedAt: new Date().toISOString(),
      locationContext,
    });

    if (result.ok) {
      setStatus("success");
      setStatusMessage(
        result.message ||
          "Thank you for your enquiry. Your request has been received."
      );
      trackEvent("generate_lead", {
        source_page: pathname,
        service_id: segmentValue,
        package_id: investmentValue,
        location_slug: locationContext?.locationSlug || undefined,
      });
      window.setTimeout(() => {
        router.push("/thank-you");
      }, 1200);
    } else if (result.previewMode) {
      setStatus("preview");
      setStatusMessage(
        result.error ||
          "Private Preview Mode: Form validation passed, but no live database endpoint is connected yet."
      );
    } else {
      setStatus("error");
      setStatusMessage(
        result.error || "Unable to submit enquiry. Please try again."
      );
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      onFocus={markStarted}
      noValidate
      className="space-y-4 rounded-2xl border border-[#D6DDD1] bg-white p-6 shadow-xs sm:p-8"
    >
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label
            htmlFor="contact-full-name"
            className="block text-sm font-semibold text-[#052E24]"
          >
            Full Name <span className="text-[#B42318]">*</span>
          </label>
          <input
            id="contact-full-name"
            type="text"
            required
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            placeholder="Your full name"
            className="mt-1.5 w-full rounded-lg border border-[#D6DDD1] bg-[#F8F7F2]/60 px-3.5 py-2.5 text-sm text-[#1F2925] focus:border-[#14532D] focus:bg-white focus:outline-none"
          />
          {fieldErrors.fullName && (
            <p className="mt-1 text-xs text-[#B42318]" role="alert">
              {fieldErrors.fullName}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="contact-mobile"
            className="block text-sm font-semibold text-[#052E24]"
          >
            Mobile Number <span className="text-[#B42318]">*</span>
          </label>
          <input
            id="contact-mobile"
            type="tel"
            inputMode="numeric"
            required
            value={mobileNumber}
            onChange={(e) => setMobileNumber(e.target.value)}
            placeholder="10-digit mobile number"
            className="mt-1.5 w-full rounded-lg border border-[#D6DDD1] bg-[#F8F7F2]/60 px-3.5 py-2.5 text-sm text-[#1F2925] focus:border-[#14532D] focus:bg-white focus:outline-none"
          />
          {fieldErrors.mobileNumber && (
            <p className="mt-1 text-xs text-[#B42318]" role="alert">
              {fieldErrors.mobileNumber}
            </p>
          )}
        </div>
      </div>

      {showEmailAndMessage && (
        <div>
          <label
            htmlFor="contact-email"
            className="block text-sm font-semibold text-[#052E24]"
          >
            Email Address (Optional)
          </label>
          <input
            id="contact-email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
            className="mt-1.5 w-full rounded-lg border border-[#D6DDD1] bg-[#F8F7F2]/60 px-3.5 py-2.5 text-sm text-[#1F2925] focus:border-[#14532D] focus:bg-white focus:outline-none"
          />
          {fieldErrors.email && (
            <p className="mt-1 text-xs text-[#B42318]" role="alert">
              {fieldErrors.email}
            </p>
          )}
        </div>
      )}

      <div>
        <label
          htmlFor="contact-state"
          className="block text-sm font-semibold text-[#052E24]"
        >
          State
        </label>
        <select
          id="contact-state"
          value={stateValue}
          onChange={(e) => setStateValue(e.target.value)}
          className="mt-1.5 w-full rounded-lg border border-[#D6DDD1] bg-[#F8F7F2]/60 px-3.5 py-2.5 text-sm text-[#1F2925] focus:border-[#14532D] focus:bg-white focus:outline-none"
        >
          <option value="">Select State</option>
          {INDIAN_STATES_AND_UTS.map((st) => (
            <option key={st} value={st}>
              {st}
            </option>
          ))}
        </select>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label
            htmlFor="contact-segment"
            className="block text-sm font-semibold text-[#052E24]"
          >
            Segment
          </label>
          <select
            id="contact-segment"
            value={segmentValue}
            onChange={(e) => setSegmentValue(e.target.value)}
            className="mt-1.5 w-full rounded-lg border border-[#D6DDD1] bg-[#F8F7F2]/60 px-3.5 py-2.5 text-sm text-[#1F2925] focus:border-[#14532D] focus:bg-white focus:outline-none"
          >
            {ENQUIRY_SERVICE_OPTIONS.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label
            htmlFor="contact-investment"
            className="block text-sm font-semibold text-[#052E24]"
          >
            Investment
          </label>
          <select
            id="contact-investment"
            value={investmentValue}
            onChange={(e) => setInvestmentValue(e.target.value)}
            className="mt-1.5 w-full rounded-lg border border-[#D6DDD1] bg-[#F8F7F2]/60 px-3.5 py-2.5 text-sm text-[#1F2925] focus:border-[#14532D] focus:bg-white focus:outline-none"
          >
            {ENQUIRY_PACKAGE_OPTIONS.map((inv) => (
              <option key={inv} value={inv}>
                {inv}
              </option>
            ))}
          </select>
        </div>
      </div>

      {showEmailAndMessage && (
        <div>
          <label
            htmlFor="contact-message"
            className="block text-sm font-semibold text-[#052E24]"
          >
            Message (Optional)
          </label>
          <textarea
            id="contact-message"
            rows={3}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Share your enquiry message"
            className="mt-1.5 w-full rounded-lg border border-[#D6DDD1] bg-[#F8F7F2]/60 px-3.5 py-2.5 text-sm text-[#1F2925] focus:border-[#14532D] focus:bg-white focus:outline-none"
          />
        </div>
      )}

      {/* Status */}
      <div aria-live="polite">
        {status === "success" && (
          <div className="flex items-start gap-2 rounded-lg border border-[#14532D]/30 bg-[#14532D]/10 p-3.5 text-sm text-[#052E24]">
            <CheckCircle2
              className="mt-0.5 h-5 w-5 shrink-0 text-[#14532D]"
              aria-hidden="true"
            />
            <span>{statusMessage}</span>
          </div>
        )}
        {status === "preview" && (
          <div className="flex items-start gap-2 rounded-lg border border-[#C6A15B] bg-[#F8F7F2] p-3.5 text-sm text-[#052E24]">
            <ShieldAlert
              className="mt-0.5 h-5 w-5 shrink-0 text-[#92703C]"
              aria-hidden="true"
            />
            <span>{statusMessage}</span>
          </div>
        )}
        {status === "error" && (
          <div className="flex items-start gap-2 rounded-lg border border-[#B42318]/30 bg-[#B42318]/10 p-3.5 text-sm text-[#B42318]">
            <AlertCircle
              className="mt-0.5 h-5 w-5 shrink-0"
              aria-hidden="true"
            />
            <span>{statusMessage}</span>
          </div>
        )}
      </div>

      <button
        type="submit"
        disabled={status === "submitting"}
        className="w-full rounded-lg bg-[#14532D] px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[#052E24] disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
      >
        {status === "submitting" ? "Submitting..." : submitLabel}
      </button>
    </form>
  );
}
