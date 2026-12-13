"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { AlertCircle, CheckCircle2, ShieldAlert } from "lucide-react";
import {
  ENQUIRY_PACKAGE_OPTIONS,
  ENQUIRY_SERVICE_OPTIONS,
  INDIAN_STATES_AND_UTS,
} from "@/data/indianStates";
import {
  CONSENT_VERSION,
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
  defaultCity = "",
  locationContext,
}: ContactEnquiryFormProps) {
  const pathname = usePathname();
  const router = useRouter();

  const [started, setStarted] = useState(false);
  const [fullName, setFullName] = useState("");
  const [mobileNumber, setMobileNumber] = useState("");
  const [email, setEmail] = useState("");
  const [stateValue, setStateValue] = useState(defaultState);
  const [cityValue, setCityValue] = useState(defaultCity);
  const [interestedService, setInterestedService] = useState("");
  const [interestedPackage, setInterestedPackage] = useState("");
  const [message, setMessage] = useState("");
  const [consentAccepted, setConsentAccepted] = useState(false);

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
    if (!stateValue.trim()) {
      errors.stateValue = "Please select your State or Union Territory.";
    }
    if (cityValue.trim().length < 2) {
      errors.cityValue = "Please enter your city or locality.";
    }
    if (!interestedService.trim()) {
      errors.interestedService = "Please select an interested service.";
    }
    if (!consentAccepted) {
      errors.consentAccepted =
        "Please accept the privacy consent before submitting.";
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
      service_id: interestedService,
      package_id: interestedPackage || undefined,
    });

    const result = await submitEnquiry({
      fullName: fullName.trim(),
      mobileNumber: normalizeIndianMobile(mobileNumber),
      email: showEmailAndMessage && email.trim() ? email.trim() : undefined,
      state: stateValue.trim(),
      city: cityValue.trim(),
      interestedService: interestedService.trim(),
      interestedPackage: interestedPackage.trim() || undefined,
      message: showEmailAndMessage && message.trim() ? message.trim() : undefined,
      consentAccepted,
      consentVersion: CONSENT_VERSION,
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
        service_id: interestedService,
        package_id: interestedPackage || undefined,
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
            Indian Mobile Number <span className="text-[#B42318]">*</span>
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

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label
            htmlFor="contact-state"
            className="block text-sm font-semibold text-[#052E24]"
          >
            State or Union Territory <span className="text-[#B42318]">*</span>
          </label>
          <select
            id="contact-state"
            required
            value={stateValue}
            onChange={(e) => setStateValue(e.target.value)}
            className="mt-1.5 w-full rounded-lg border border-[#D6DDD1] bg-[#F8F7F2]/60 px-3.5 py-2.5 text-sm text-[#1F2925] focus:border-[#14532D] focus:bg-white focus:outline-none"
          >
            <option value="">Select State / UT</option>
            {INDIAN_STATES_AND_UTS.map((st) => (
              <option key={st} value={st}>
                {st}
              </option>
            ))}
          </select>
          {fieldErrors.stateValue && (
            <p className="mt-1 text-xs text-[#B42318]" role="alert">
              {fieldErrors.stateValue}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="contact-city"
            className="block text-sm font-semibold text-[#052E24]"
          >
            City / Locality <span className="text-[#B42318]">*</span>
          </label>
          <input
            id="contact-city"
            type="text"
            required
            value={cityValue}
            onChange={(e) => setCityValue(e.target.value)}
            placeholder="Your city or locality"
            className="mt-1.5 w-full rounded-lg border border-[#D6DDD1] bg-[#F8F7F2]/60 px-3.5 py-2.5 text-sm text-[#1F2925] focus:border-[#14532D] focus:bg-white focus:outline-none"
          />
          {fieldErrors.cityValue && (
            <p className="mt-1 text-xs text-[#B42318]" role="alert">
              {fieldErrors.cityValue}
            </p>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label
            htmlFor="contact-service"
            className="block text-sm font-semibold text-[#052E24]"
          >
            Interested Service <span className="text-[#B42318]">*</span>
          </label>
          <select
            id="contact-service"
            required
            value={interestedService}
            onChange={(e) => setInterestedService(e.target.value)}
            className="mt-1.5 w-full rounded-lg border border-[#D6DDD1] bg-[#F8F7F2]/60 px-3.5 py-2.5 text-sm text-[#1F2925] focus:border-[#14532D] focus:bg-white focus:outline-none"
          >
            <option value="">Select Service</option>
            {ENQUIRY_SERVICE_OPTIONS.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
          {fieldErrors.interestedService && (
            <p className="mt-1 text-xs text-[#B42318]" role="alert">
              {fieldErrors.interestedService}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="contact-package"
            className="block text-sm font-semibold text-[#052E24]"
          >
            Interested Package (Optional)
          </label>
          <select
            id="contact-package"
            value={interestedPackage}
            onChange={(e) => setInterestedPackage(e.target.value)}
            className="mt-1.5 w-full rounded-lg border border-[#D6DDD1] bg-[#F8F7F2]/60 px-3.5 py-2.5 text-sm text-[#1F2925] focus:border-[#14532D] focus:bg-white focus:outline-none"
          >
            <option value="">Select Plan (Optional)</option>
            {ENQUIRY_PACKAGE_OPTIONS.map((pkg) => (
              <option key={pkg} value={pkg}>
                {pkg}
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
            placeholder="Share your service or onboarding questions (do not enter passwords, OTPs, or account credentials)."
            className="mt-1.5 w-full rounded-lg border border-[#D6DDD1] bg-[#F8F7F2]/60 px-3.5 py-2.5 text-sm text-[#1F2925] focus:border-[#14532D] focus:bg-white focus:outline-none"
          />
        </div>
      )}

      {/* Consent */}
      <div className="rounded-lg border border-[#D6DDD1] bg-[#F8F7F2] p-3.5">
        <label className="flex cursor-pointer items-start gap-2.5 text-xs leading-relaxed text-[#1F2925]">
          <input
            type="checkbox"
            checked={consentAccepted}
            onChange={(e) => setConsentAccepted(e.target.checked)}
            className="mt-0.5 h-4 w-4 shrink-0 rounded border-[#D6DDD1] text-[#14532D] focus:ring-[#14532D]"
          />
          <span>
            I have read the{" "}
            <Link
              href="/privacy-policy"
              className="font-semibold text-[#14532D] underline"
            >
              Privacy Policy
            </Link>{" "}
            and agree to be contacted regarding my enquiry. I understand that
            submitting this form does not establish an advisory relationship or
            guarantee investment outcomes.
          </span>
        </label>
        {fieldErrors.consentAccepted && (
          <p className="mt-1.5 text-xs text-[#B42318]" role="alert">
            {fieldErrors.consentAccepted}
          </p>
        )}
      </div>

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

      <p className="text-xs text-[#52675B]">
        Options trading involves significant market risk. Do not share brokerage
        passwords, OTPs, or trading-account credentials.
      </p>
    </form>
  );
}
