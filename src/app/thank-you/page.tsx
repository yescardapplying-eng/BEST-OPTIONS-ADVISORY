import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "Thank You for Your Enquiry | Best Options Advisory",
  description:
    "Your enquiry request has been received. Review our advisory services, subscription plans, and risk disclosures.",
  path: "/thank-you",
  noIndex: true,
});

export default function ThankYouPage() {
  return (
    <div className="bg-[#F8F7F2] py-16 lg:py-24">
      <div className="mx-auto max-w-2xl px-4 text-center sm:px-6">
        <div className="rounded-2xl border border-[#D6DDD1] bg-white p-8 shadow-xs sm:p-12">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#14532D]/10 text-[#14532D]">
            <CheckCircle2 className="h-8 w-8" aria-hidden="true" />
          </div>
          <h1 className="mt-5 font-heading text-3xl font-bold text-[#052E24] sm:text-4xl">
            Thank You for Your Enquiry
          </h1>
          <p className="mt-3 text-base leading-relaxed text-[#52675B]">
            Your request has been received. Please refer to the applicable
            service information and onboarding requirements.
          </p>

          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <Link
              href="/our-services"
              className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#14532D] px-5 py-3 text-sm font-semibold text-white hover:bg-[#052E24]"
            >
              <span>Explore Advisory Services</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link
              href="/our-packages"
              className="inline-flex items-center justify-center rounded-lg border border-[#14532D] px-5 py-3 text-sm font-semibold text-[#052E24] hover:bg-[#F8F7F2]"
            >
              Review Advisory Plans
            </Link>
            <Link
              href="/risk-disclosure"
              className="inline-flex items-center justify-center rounded-lg border border-[#D6DDD1] px-5 py-3 text-sm font-semibold text-[#52675B] hover:bg-[#F8F7F2]"
            >
              Read Risk Disclosure
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
