"use client";

import React, { useEffect, useId, useRef, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { AlertCircle, CheckCircle2, MessageSquare, ShieldAlert, X } from "lucide-react";
import { siteConfig } from "@/config/site";
import {
  ENQUIRY_PACKAGE_OPTIONS,
  ENQUIRY_SERVICE_OPTIONS,
  INDIAN_STATES_AND_UTS,
} from "@/data/indianStates";
import {
  CONSENT_VERSION,
  isValidIndianMobile,
  normalizeIndianMobile,
  submitEnquiry,
} from "@/lib/enquiry";
import { trackEvent } from "@/lib/analytics";
import { useEnquiryModal } from "./EnquiryModalContext";

const DISMISS_STORAGE_KEY = "boa_popup_dismissed_until";
const SUBMITTED_STORAGE_KEY = "boa_popup_submitted_until";

export function LeadEnquiryModal() {
  const pathname = usePathname();
  const router = useRouter();
  const { isOpen, options, pageLocationContext, openModal, closeModal } =
    useEnquiryModal();

  const titleId = useId();
  const descId = useId();
  const dialogRef = useRef<HTMLDivElement | null>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);

  const [showMobileInvite, setShowMobileInvite] = useState(false);

  const [fullName, setFullName] = useState("");
  const [mobileNumber, setMobileNumber] = useState("");
  const [stateValue, setStateValue] = useState("");
  const [cityValue, setCityValue] = useState("");
  const [interestedService, setInterestedService] = useState("");
  const [interestedPackage, setInterestedPackage] = useState("");
  const [consentAccepted, setConsentAccepted] = useState(false);

  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<
    "idle" | "submitting" | "success" | "error" | "preview"
  >("idle");
  const [statusMessage, setStatusMessage] = useState("");

  const isExcludedRoute = siteConfig.popup.excludedRoutes.some((route) =>
    pathname.startsWith(route)
  );

  const defaultCityFromContext =
    options.defaultCity ??
    options.locationContext?.locationSlug ??
    pageLocationContext?.locationSlug ??
    "";
  const formattedDefaultCity = defaultCityFromContext
    ? defaultCityFromContext
        .split("-")
        .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
        .join(" ")
    : "";

  const effectiveState =
    stateValue ||
    options.defaultState ||
    options.locationContext?.administrativeState ||
    pageLocationContext?.administrativeState ||
    "";
  const effectiveCity = cityValue || formattedDefaultCity;
  const effectiveService = interestedService || options.defaultService || "";
  const effectivePackage = interestedPackage || options.defaultPackage || "";

  // Automatic 25s first-visit timer on eligible routes
  useEffect(() => {
    if (isExcludedRoute) {
      return;
    }

    try {
      const now = Date.now();
      const dismissedUntil = Number(
        localStorage.getItem(DISMISS_STORAGE_KEY) || "0"
      );
      const submittedUntil = Number(
        localStorage.getItem(SUBMITTED_STORAGE_KEY) || "0"
      );
      if (now < dismissedUntil || now < submittedUntil) {
        return;
      }
      if (sessionStorage.getItem("boa_popup_shown_session") === "1") {
        return;
      }
    } catch {
      // Storage unavailable
    }

    const timer = window.setTimeout(() => {
      try {
        sessionStorage.setItem("boa_popup_shown_session", "1");
      } catch {
        // Ignore
      }
      const isMobile = window.innerWidth < 768;
      if (isMobile) {
        setShowMobileInvite(true);
      } else {
        openModal({ trigger: "auto_25s" });
      }
    }, siteConfig.popup.autoOpenDelayMs);

    return () => window.clearTimeout(timer);
  }, [isExcludedRoute, openModal]);

  // Focus management & Escape key
  useEffect(() => {
    if (isOpen) {
      previousFocusRef.current = document.activeElement as HTMLElement | null;
      document.body.style.overflow = "hidden";
      window.setTimeout(() => {
        const firstInput =
          dialogRef.current?.querySelector<HTMLElement>("input, select, button");
        firstInput?.focus();
      }, 20);
    } else {
      document.body.style.overflow = "";
      previousFocusRef.current?.focus();
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  const handleDismiss = () => {
    try {
      const suppressUntil =
        Date.now() + siteConfig.popup.dismissSuppressionHours * 3600 * 1000;
      localStorage.setItem(DISMISS_STORAGE_KEY, String(suppressUntil));
      sessionStorage.setItem("boa_popup_shown_session", "1");
    } catch {
      // Ignore
    }
    trackEvent("enquiry_popup_dismiss", {
      source_page: pathname,
    });
    setShowMobileInvite(false);
    closeModal();
  };

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        handleDismiss();
        return;
      }
      if (e.key === "Tab" && dialogRef.current) {
        const focusable = Array.from(
          dialogRef.current.querySelectorAll<HTMLElement>(
            'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'
          )
        );
        if (focusable.length === 0) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  });

  const validate = (): boolean => {
    const errors: Record<string, string> = {};
    if (fullName.trim().length < 2) {
      errors.fullName = "Please enter your full name.";
    }
    if (!isValidIndianMobile(mobileNumber)) {
      errors.mobileNumber =
        "Please enter a valid 10-digit Indian mobile number.";
    }
    if (!effectiveState.trim()) {
      errors.stateValue = "Please select your State or Union Territory.";
    }
    if (effectiveCity.trim().length < 2) {
      errors.cityValue = "Please enter your city or locality.";
    }
    if (!effectiveService.trim()) {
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

    const result = await submitEnquiry({
      fullName: fullName.trim(),
      mobileNumber: normalizeIndianMobile(mobileNumber),
      state: effectiveState.trim(),
      city: effectiveCity.trim(),
      interestedService: effectiveService.trim(),
      interestedPackage: effectivePackage.trim() || undefined,
      consentAccepted,
      consentVersion: CONSENT_VERSION,
      sourcePage: pathname,
      submittedAt: new Date().toISOString(),
      locationContext: options.locationContext ?? pageLocationContext ?? undefined,
    });

    if (result.ok) {
      setStatus("success");
      setStatusMessage(
        result.message ||
          "Thank you for your enquiry. Your request has been received."
      );
      try {
        const suppressUntil = Date.now() + 7 * 24 * 3600 * 1000;
        localStorage.setItem(SUBMITTED_STORAGE_KEY, String(suppressUntil));
      } catch {
        // Ignore
      }
      trackEvent("generate_lead", {
        source_page: pathname,
        service_id: interestedService,
        package_id: interestedPackage || undefined,
        location_slug:
          (options.locationContext ?? pageLocationContext)?.locationSlug ||
          undefined,
      });
      window.setTimeout(() => {
        closeModal();
        router.push("/thank-you");
      }, 1200);
    } else if (result.previewMode) {
      setStatus("preview");
      setStatusMessage(
        result.error ||
          "Private Preview Mode: Enquiry endpoint is not yet connected."
      );
    } else {
      setStatus("error");
      setStatusMessage(
        result.error || "Unable to submit enquiry. Please try again."
      );
    }
  };

  return (
    <>
      {/* Mobile Compact Non-Intrusive Invitation */}
      {!isExcludedRoute && showMobileInvite && !isOpen && (
        <div
          role="region"
          aria-label="Advisory enquiry invitation"
          className="fixed bottom-3 left-3 right-3 z-40 rounded-xl border border-[#C6A15B]/60 bg-[#052E24] p-3.5 text-white shadow-xl md:hidden"
        >
          <div className="flex items-start justify-between gap-3">
            <div className="flex items-start gap-2.5">
              <MessageSquare
                className="mt-0.5 h-5 w-5 shrink-0 text-[#C6A15B]"
                aria-hidden="true"
              />
              <div>
                <p className="text-sm font-semibold text-white">
                  Questions on Options Advisory?
                </p>
                <p className="text-xs text-[#D6DDD1]">
                  Request information on services &amp; subscription scope.
                </p>
              </div>
            </div>
            <button
              type="button"
              aria-label="Dismiss invitation"
              onClick={handleDismiss}
              className="rounded p-1 text-[#D6DDD1] hover:bg-[#14532D] hover:text-white"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
          <div className="mt-3 flex gap-2">
            <button
              type="button"
              onClick={() => {
                setShowMobileInvite(false);
                openModal({ trigger: "mobile_compact_invite" });
              }}
              className="flex-1 rounded-lg bg-[#C6A15B] px-3 py-2 text-xs font-semibold text-[#052E24] hover:bg-[#d4b26f]"
            >
              Request a Callback
            </button>
            <button
              type="button"
              onClick={handleDismiss}
              className="rounded-lg border border-[#D6DDD1]/40 px-3 py-2 text-xs text-[#D6DDD1] hover:bg-[#14532D]"
            >
              Not Now
            </button>
          </div>
        </div>
      )}

      {/* Global Enquiry Modal */}
      {isOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5"
          role="presentation"
        >
          <div
            className="fixed inset-0 bg-[#052E24]/60 backdrop-blur-xs"
            onClick={handleDismiss}
            aria-hidden="true"
          />

          <div
            ref={dialogRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby={titleId}
            aria-describedby={descId}
            className="relative z-10 max-h-[92vh] w-full max-w-lg overflow-y-auto rounded-2xl border border-[#D6DDD1] bg-white p-5 shadow-2xl sm:p-7"
          >
            {/* Header */}
            <div className="flex items-start justify-between gap-4 border-b border-[#D6DDD1] pb-4">
              <div className="flex items-center gap-3">
                <img
                  src={siteConfig.assets.icon}
                  alt=""
                  width={40}
                  height={40}
                  className="h-10 w-10 shrink-0 rounded-lg"
                />
                <div>
                  <h2
                    id={titleId}
                    className="font-heading text-lg font-bold text-[#052E24] sm:text-xl"
                  >
                    Discuss Your Options Advisory Requirements
                  </h2>
                  <p id={descId} className="mt-0.5 text-xs text-[#52675B] sm:text-sm">
                    Request information about available advisory services,
                    subscription plans and onboarding requirements.
                  </p>
                </div>
              </div>
              <button
                type="button"
                aria-label="Close enquiry dialog"
                onClick={handleDismiss}
                className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[#D6DDD1] text-[#052E24] hover:bg-[#F8F7F2]"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            {/* Form */}
            <form onSubmit={handleSubmit} noValidate className="mt-4 space-y-3.5">
              <div>
                <label
                  htmlFor="popup-full-name"
                  className="block text-xs font-semibold text-[#052E24] sm:text-sm"
                >
                  Full Name <span className="text-[#B42318]">*</span>
                </label>
                <input
                  id="popup-full-name"
                  type="text"
                  required
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="Enter your full name"
                  className="mt-1 w-full rounded-lg border border-[#D6DDD1] bg-[#F8F7F2]/60 px-3.5 py-2.5 text-sm text-[#1F2925] focus:border-[#14532D] focus:bg-white focus:outline-none"
                />
                {fieldErrors.fullName && (
                  <p className="mt-1 text-xs text-[#B42318]" role="alert">
                    {fieldErrors.fullName}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="popup-mobile"
                  className="block text-xs font-semibold text-[#052E24] sm:text-sm"
                >
                  Indian Mobile Number <span className="text-[#B42318]">*</span>
                </label>
                <input
                  id="popup-mobile"
                  type="tel"
                  inputMode="numeric"
                  required
                  value={mobileNumber}
                  onChange={(e) => setMobileNumber(e.target.value)}
                  placeholder="10-digit mobile number"
                  className="mt-1 w-full rounded-lg border border-[#D6DDD1] bg-[#F8F7F2]/60 px-3.5 py-2.5 text-sm text-[#1F2925] focus:border-[#14532D] focus:bg-white focus:outline-none"
                />
                {fieldErrors.mobileNumber && (
                  <p className="mt-1 text-xs text-[#B42318]" role="alert">
                    {fieldErrors.mobileNumber}
                  </p>
                )}
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="popup-state"
                    className="block text-xs font-semibold text-[#052E24] sm:text-sm"
                  >
                    State / Union Territory{" "}
                    <span className="text-[#B42318]">*</span>
                  </label>
                  <select
                    id="popup-state"
                    required
                    value={effectiveState}
                    onChange={(e) => setStateValue(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-[#D6DDD1] bg-[#F8F7F2]/60 px-3 py-2.5 text-sm text-[#1F2925] focus:border-[#14532D] focus:bg-white focus:outline-none"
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
                    htmlFor="popup-city"
                    className="block text-xs font-semibold text-[#052E24] sm:text-sm"
                  >
                    City <span className="text-[#B42318]">*</span>
                  </label>
                  <input
                    id="popup-city"
                    type="text"
                    required
                    value={effectiveCity}
                    onChange={(e) => setCityValue(e.target.value)}
                    placeholder="Your city or locality"
                    className="mt-1 w-full rounded-lg border border-[#D6DDD1] bg-[#F8F7F2]/60 px-3.5 py-2.5 text-sm text-[#1F2925] focus:border-[#14532D] focus:bg-white focus:outline-none"
                  />
                  {fieldErrors.cityValue && (
                    <p className="mt-1 text-xs text-[#B42318]" role="alert">
                      {fieldErrors.cityValue}
                    </p>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="popup-service"
                    className="block text-xs font-semibold text-[#052E24] sm:text-sm"
                  >
                    Interested Service <span className="text-[#B42318]">*</span>
                  </label>
                  <select
                    id="popup-service"
                    required
                    value={effectiveService}
                    onChange={(e) => setInterestedService(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-[#D6DDD1] bg-[#F8F7F2]/60 px-3 py-2.5 text-sm text-[#1F2925] focus:border-[#14532D] focus:bg-white focus:outline-none"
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
                    htmlFor="popup-package"
                    className="block text-xs font-semibold text-[#052E24] sm:text-sm"
                  >
                    Interested Package (Optional)
                  </label>
                  <select
                    id="popup-package"
                    value={effectivePackage}
                    onChange={(e) => setInterestedPackage(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-[#D6DDD1] bg-[#F8F7F2]/60 px-3 py-2.5 text-sm text-[#1F2925] focus:border-[#14532D] focus:bg-white focus:outline-none"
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

              {/* Consent Checkbox (Unchecked by default) */}
              <div className="rounded-lg border border-[#D6DDD1] bg-[#F8F7F2] p-3">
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
                      onClick={() => closeModal()}
                      className="font-semibold text-[#14532D] underline"
                    >
                      Privacy Policy
                    </Link>{" "}
                    and agree to be contacted regarding my enquiry. I understand
                    that submitting this form does not establish an advisory
                    relationship or guarantee investment outcomes.
                  </span>
                </label>
                {fieldErrors.consentAccepted && (
                  <p className="mt-1.5 text-xs text-[#B42318]" role="alert">
                    {fieldErrors.consentAccepted}
                  </p>
                )}
              </div>

              {/* Status Feedback */}
              <div aria-live="polite">
                {status === "success" && (
                  <div className="flex items-start gap-2 rounded-lg border border-[#14532D]/30 bg-[#14532D]/10 p-3 text-xs text-[#052E24]">
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#14532D]"
                      aria-hidden="true"
                    />
                    <span>{statusMessage}</span>
                  </div>
                )}
                {status === "preview" && (
                  <div className="flex items-start gap-2 rounded-lg border border-[#C6A15B] bg-[#F8F7F2] p-3 text-xs text-[#052E24]">
                    <ShieldAlert
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#92703C]"
                      aria-hidden="true"
                    />
                    <span>{statusMessage}</span>
                  </div>
                )}
                {status === "error" && (
                  <div className="flex items-start gap-2 rounded-lg border border-[#B42318]/30 bg-[#B42318]/10 p-3 text-xs text-[#B42318]">
                    <AlertCircle
                      className="mt-0.5 h-4 w-4 shrink-0"
                      aria-hidden="true"
                    />
                    <span>{statusMessage}</span>
                  </div>
                )}
              </div>

              <button
                type="submit"
                disabled={status === "submitting"}
                className="w-full rounded-lg bg-[#14532D] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#052E24] disabled:cursor-not-allowed disabled:opacity-60"
              >
                {status === "submitting" ? "Submitting Enquiry..." : "Submit Enquiry"}
              </button>

              <p className="text-center text-xs text-[#52675B]">
                Options trading involves significant market risk. Do not share
                brokerage passwords, OTPs, or trading credentials.
              </p>
            </form>
          </div>
        </div>
      )}
    </>
  );
}
