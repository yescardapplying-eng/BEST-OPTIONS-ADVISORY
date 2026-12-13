import Link from "next/link";
import { ShieldAlert } from "lucide-react";
import { createPageMetadata } from "@/lib/seo";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { PackageCardsSection } from "@/components/packages/PackageCardsSection";

export const metadata = createPageMetadata({
  title: "Options Advisory Plans & Subscription Pricing",
  description:
    "Compare Silver, Gold and Platinum advisory plans priced at ₹24,000, ₹54,000 and ₹98,000. Review service scope and applicable terms.",
  path: "/our-packages",
});

export default function OurPackagesPage() {
  return (
    <div className="bg-[#F8F7F2]">
      <section className="border-b border-[#D6DDD1] bg-white py-12 lg:py-16">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6">
          <Breadcrumbs
            items={[
              { name: "Home", path: "/" },
              { name: "Advisory Plans", path: "/our-packages" },
            ]}
          />
          <p className="text-xs font-semibold uppercase tracking-wider text-[#92703C]">
            Subscription Tiers
          </p>
          <h1 className="mt-2 font-heading text-3xl font-bold text-[#052E24] sm:text-5xl">
            Options Advisory Subscription Plans
          </h1>
          <p className="mt-4 max-w-3xl text-base leading-relaxed text-[#52675B] sm:text-lg">
            Compare the proposed research coverage and service inclusions of our
            three subscription tiers. Understand the complete payable amount,
            duration, delivery method, risk disclosures and applicable terms
            before enrolling.
          </p>
        </div>
      </section>

      <section className="py-12 lg:py-16">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6">
          <PackageCardsSection showComparison={true} />
        </div>
      </section>

      <section className="border-t border-[#D6DDD1] bg-white py-10">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6">
          <div className="flex items-start gap-3 rounded-xl border border-[#D6DDD1] bg-[#F8F7F2] p-5 text-xs leading-relaxed text-[#52675B] sm:text-sm">
            <ShieldAlert
              className="mt-0.5 h-5 w-5 shrink-0 text-[#92703C]"
              aria-hidden="true"
            />
            <div>
              <p className="font-semibold text-[#052E24]">
                Regulatory &amp; Pricing Verification Notice
              </p>
              <p className="mt-1">
                Listed base prices (Silver ₹24,000, Gold ₹54,000, Platinum
                ₹98,000) are owner-specified proposed figures below ₹1,00,000
                and remain subject to applicable taxes, SEBI fee-limit
                verification, and formal client onboarding. Review{" "}
                <Link
                  href="/terms-and-conditions"
                  className="font-semibold text-[#14532D] underline"
                >
                  Terms and Conditions
                </Link>{" "}
                and{" "}
                <Link
                  href="/refund-and-cancellation"
                  className="font-semibold text-[#14532D] underline"
                >
                  Refund and Cancellation Policy
                </Link>
                .
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
