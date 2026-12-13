"use client";

import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import {
  ADVISORY_PACKAGES,
  PACKAGE_COMPARISON_MATRIX,
  PACKAGE_DISCLOSURE_NOTE,
} from "@/config/packages";
import { useEnquiryModal } from "@/components/popups/EnquiryModalContext";
import { trackEvent } from "@/lib/analytics";

export function PackageCardsSection({
  showComparison = true,
  locationSlug,
}: {
  showComparison?: boolean;
  locationSlug?: string;
}) {
  const { openModal } = useEnquiryModal();

  return (
    <div className="space-y-12">
      {/* Three Tier Cards */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        {ADVISORY_PACKAGES.map((pkg) => {
          const isPlatinum = pkg.theme === "platinum";
          const isGold = pkg.theme === "gold";

          return (
            <article
              key={pkg.id}
              className={`boa-card-hover flex flex-col justify-between rounded-2xl border p-6 sm:p-8 ${
                isPlatinum
                  ? "border-[#052E24] bg-[#052E24] text-[#F8F7F2]"
                  : isGold
                    ? "border-[#C6A15B]/70 bg-[#F8F7F2] text-[#1F2925]"
                    : "border-[#D6DDD1] bg-white text-[#1F2925]"
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <h3
                    className={`font-heading text-xl font-bold ${
                      isPlatinum ? "text-white" : "text-[#052E24]"
                    }`}
                  >
                    {pkg.name}
                  </h3>
                  <span
                    className={`rounded-full px-3 py-1 text-xs font-semibold ${
                      isPlatinum
                        ? "bg-[#C6A15B]/20 text-[#C6A15B]"
                        : isGold
                          ? "bg-[#C6A15B]/20 text-[#92703C]"
                          : "bg-[#F8F7F2] text-[#14532D]"
                    }`}
                  >
                    {pkg.featureCount} Inclusions
                  </span>
                </div>

                <p
                  className={`mt-2 text-sm font-medium ${
                    isPlatinum ? "text-[#D6DDD1]" : "text-[#52675B]"
                  }`}
                >
                  {pkg.positioning}
                </p>

                <div className="mt-5 border-y border-current/15 py-4">
                  <p
                    className={`font-heading text-3xl font-bold sm:text-4xl ${
                      isPlatinum ? "text-[#C6A15B]" : "text-[#052E24]"
                    }`}
                  >
                    {pkg.formattedPrice}
                  </p>
                  <p
                    className={`mt-1 text-xs ${
                      isPlatinum ? "text-[#D6DDD1]" : "text-[#52675B]"
                    }`}
                  >
                    {pkg.proposedDurationNote}
                  </p>
                </div>

                <ul className="mt-6 space-y-2.5 text-sm">
                  {pkg.features.map((feat) => (
                    <li key={feat} className="flex items-start gap-2.5">
                      <Check
                        className={`mt-0.5 h-4 w-4 shrink-0 ${
                          isPlatinum ? "text-[#C6A15B]" : "text-[#14532D]"
                        }`}
                        aria-hidden="true"
                      />
                      <span
                        className={
                          isPlatinum ? "text-[#F8F7F2]" : "text-[#1F2925]"
                        }
                      >
                        {feat}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-8">
                <button
                  type="button"
                  onClick={() => {
                    trackEvent(
                      locationSlug
                        ? "location_package_enquiry"
                        : "package_enquiry_click",
                      {
                        package_id: pkg.id,
                        location_slug: locationSlug,
                      }
                    );
                    openModal({
                      defaultPackage: `${pkg.name.replace(" Plan", "")} — ${pkg.formattedPrice}`,
                      trigger: `package_${pkg.id}`,
                    });
                  }}
                  className={`inline-flex w-full items-center justify-center gap-2 rounded-lg px-5 py-3 text-sm font-semibold transition-colors ${
                    isPlatinum
                      ? "bg-[#C6A15B] text-[#052E24] hover:bg-[#d4b26f]"
                      : "bg-[#14532D] text-white hover:bg-[#052E24]"
                  }`}
                >
                  <span>{pkg.ctaLabel}</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </article>
          );
        })}
      </div>

      {/* Disclosure Note */}
      <p className="rounded-xl border border-[#D6DDD1] bg-white px-4 py-3 text-xs leading-relaxed text-[#52675B]">
        {PACKAGE_DISCLOSURE_NOTE}
      </p>

      {/* Comparison Matrix */}
      {showComparison && (
        <div className="overflow-hidden rounded-2xl border border-[#D6DDD1] bg-white">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[580px] border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-[#D6DDD1] bg-[#052E24] text-white">
                  <th scope="col" className="px-5 py-4 font-semibold">
                    Service Feature
                  </th>
                  <th scope="col" className="px-5 py-4 font-semibold">
                    Silver
                  </th>
                  <th scope="col" className="px-5 py-4 font-semibold">
                    Gold
                  </th>
                  <th scope="col" className="px-5 py-4 font-semibold text-[#C6A15B]">
                    Platinum
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#D6DDD1]">
                {PACKAGE_COMPARISON_MATRIX.map((row) => (
                  <tr key={row.feature} className="hover:bg-[#F8F7F2]/60">
                    <th
                      scope="row"
                      className="px-5 py-3.5 font-medium text-[#052E24]"
                    >
                      {row.feature}
                    </th>
                    <td className="px-5 py-3.5 text-[#1F2925]">{row.silver}</td>
                    <td className="px-5 py-3.5 text-[#1F2925]">{row.gold}</td>
                    <td className="px-5 py-3.5 font-medium text-[#052E24]">
                      {row.platinum}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[#D6DDD1] bg-[#F8F7F2] px-5 py-4 text-xs font-medium text-[#14532D]">
            <div className="flex flex-wrap gap-4">
              <Link href="/terms-and-conditions" className="hover:underline">
                Subscription Terms
              </Link>
              <Link href="/refund-and-cancellation" className="hover:underline">
                Refund and Cancellation Policy
              </Link>
              <Link href="/risk-disclosure" className="hover:underline">
                Risk Disclosure
              </Link>
            </div>
            <Link
              href="/our-packages"
              className="inline-flex items-center gap-1 font-semibold text-[#052E24] hover:underline"
            >
              View Detailed Advisory Plans
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}
