import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { ADVISORY_SERVICES } from "@/config/services";
import { createPageMetadata } from "@/lib/seo";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { RequestCallbackButton } from "@/components/home/HomeClientActions";

export const metadata = createPageMetadata({
  title: "Options Advisory & Market Research Services",
  description:
    "Explore index and stock options research services, including Nifty, Bank Nifty, Sensex, intraday and positional market coverage.",
  path: "/our-services",
});

export default function OurServicesPage() {
  return (
    <div className="bg-[#F8F7F2]">
      <section className="border-b border-[#D6DDD1] bg-white py-12 lg:py-16">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6">
          <Breadcrumbs
            items={[
              { name: "Home", path: "/" },
              { name: "Our Services", path: "/our-services" },
            ]}
          />
          <p className="text-xs font-semibold uppercase tracking-wider text-[#92703C]">
            Advisory Categories
          </p>
          <h1 className="mt-2 font-heading text-3xl font-bold text-[#052E24] sm:text-5xl">
            Options Advisory &amp; Market Research Services
          </h1>
          <p className="mt-4 max-w-3xl text-base leading-relaxed text-[#52675B] sm:text-lg">
            Review the proposed options-market research categories across index
            derivatives, single-stock options, and intraday or positional
            horizons. Service availability is subject to regulatory registration
            and approved subscription terms.
          </p>
        </div>
      </section>

      <section className="py-12 lg:py-16">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {ADVISORY_SERVICES.map((service) => (
              <article
                key={service.slug}
                className="boa-card-hover flex flex-col justify-between rounded-2xl border border-[#D6DDD1] bg-white p-6"
              >
                <div>
                  <span className="text-[11px] font-semibold uppercase tracking-wider text-[#92703C]">
                    {service.category === "index-options"
                      ? "Index Options"
                      : service.category === "trading-segments"
                        ? "Trading Segment"
                        : "Core Advisory"}
                  </span>
                  <h2 className="mt-1.5 font-heading text-xl font-bold text-[#052E24]">
                    {service.shortTitle}
                  </h2>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#52675B]">
                    {service.cardSummary}
                  </p>
                </div>
                <div className="mt-6 flex items-center justify-between border-t border-[#D6DDD1] pt-4">
                  <Link
                    href={service.href}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#14532D] hover:underline"
                  >
                    <span>Explore Service</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-[#D6DDD1] bg-white py-12 text-center">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6">
          <h2 className="font-heading text-2xl font-bold text-[#052E24]">
            Need Help Understanding Service Scope?
          </h2>
          <p className="mx-auto mt-2 max-w-xl text-sm text-[#52675B]">
            Request a callback to discuss approved coverage, onboarding
            requirements, and subscription plans.
          </p>
          <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row">
            <RequestCallbackButton
              label="Request a Callback"
              variant="primary"
              trigger="our_services_cta"
            />
            <Link
              href="/our-packages"
              className="inline-flex items-center justify-center gap-2 rounded-lg border border-[#14532D] px-6 py-3 text-sm font-semibold text-[#052E24] hover:bg-[#F8F7F2]"
            >
              <span>Compare Subscription Plans</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
