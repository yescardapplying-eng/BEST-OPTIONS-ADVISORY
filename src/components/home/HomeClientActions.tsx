"use client";

import { ArrowRight } from "lucide-react";
import { useEnquiryModal } from "@/components/popups/EnquiryModalContext";

export function RequestCallbackButton({
  label = "Request a Callback",
  variant = "secondary",
  trigger = "page_cta",
  defaultService,
  defaultPackage,
}: {
  label?: string;
  variant?: "primary" | "secondary" | "gold";
  trigger?: string;
  defaultService?: string;
  defaultPackage?: string;
}) {
  const { openModal } = useEnquiryModal();

  const styles =
    variant === "gold"
      ? "bg-[#C6A15B] text-[#052E24] hover:bg-[#d4b26f]"
      : variant === "primary"
        ? "bg-[#14532D] text-white hover:bg-[#052E24]"
        : "border border-[#14532D] bg-white text-[#052E24] hover:bg-[#F8F7F2]";

  return (
    <button
      type="button"
      onClick={() => openModal({ trigger, defaultService, defaultPackage })}
      className={`inline-flex items-center justify-center gap-2 rounded-lg px-6 py-3 text-sm font-semibold transition-colors ${styles}`}
    >
      <span>{label}</span>
      <ArrowRight className="h-4 w-4" aria-hidden="true" />
    </button>
  );
}
