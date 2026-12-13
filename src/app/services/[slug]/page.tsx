import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, CheckCircle2, ShieldAlert } from "lucide-react";
import {
  ADVISORY_SERVICES,
  getRelatedServices,
  getServiceBySlug,
} from "@/config/services";
import { siteConfig } from "@/config/site";
import { createPageMetadata, getServiceJsonLd } from "@/lib/seo";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { AccordionFaq } from "@/components/ui/AccordionFaq";
import { RequestCallbackButton } from "@/components/home/HomeClientActions";

export function generateStaticParams() {
  return ADVISORY_SERVICES.map((service) => ({
    slug: service.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) {
    return createPageMetadata({
      title: "Service Not Found",
      description: "The requested advisory service page could not be found.",
      path: `/services/${slug}`,
      noIndex: true,
    });
  }

  return createPageMetadata({
    title: service.seoTitle,
    description: service.seoDescription,
    path: service.href,
  });
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) {
    notFound();
  }

  const related = getRelatedServices(service.relatedSlugs);
  const serviceJsonLd = getServiceJsonLd({
    name: service.h1,
    description: service.seoDescription,
    path: service.href,
  });

  return (
    <div className="bg-[#F8F7F2]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceJsonLd) }}
      />

      {/* Hero */}
      <section className="border-b border-[#D6DDD1] bg-white py-12 lg:py-16">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6">
          <Breadcrumbs
            items={[
              { name: "Home", path: "/" },
              { name: "Our Services", path: "/our-services" },
              { name: service.shortTitle, path: service.href },
            ]}
          />
          <p className="text-xs font-semibold uppercase tracking-wider text-[#92703C]">
            {service.category === "index-options"
              ? "Index Options Advisory"
              : service.category === "trading-segments"
                ? "Trading Segment Advisory"
                : "Options Advisory"}
          </p>
          <h1 className="mt-2 font-heading text-3xl font-bold text-[#052E24] sm:text-5xl">
            {service.h1}
          </h1>
          <p className="mt-4 max-w-3xl text-base leading-relaxed text-[#52675B] sm:text-lg">
            {service.introduction}
          </p>

          <div className="mt-7 flex flex-col gap-3 sm:flex-row">
            <RequestCallbackButton
              label={`Enquire About ${service.shortTitle}`}
              variant="primary"
              trigger={`service_${service.slug}`}
              defaultService={service.shortTitle.replace(" Advisory", "")}
            />
            <Link
              href="/our-packages"
              className="inline-flex items-center justify-center gap-2 rounded-lg border border-[#14532D] bg-white px-6 py-3 text-sm font-semibold text-[#052E24] hover:bg-[#F8F7F2]"
            >
              <span>Review Subscription Plans</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* Segment Overview & Research Focus */}
      <section className="py-12 lg:py-16">
        <div className="mx-auto grid max-w-[1280px] grid-cols-1 gap-8 px-4 sm:px-6 lg:grid-cols-12">
          <div className="space-y-8 lg:col-span-7">
            <div className="rounded-2xl border border-[#D6DDD1] bg-white p-6 sm:p-8">
              <h2 className="font-heading text-2xl font-bold text-[#052E24]">
                Market Segment Overview
              </h2>
              <p className="mt-3 text-base leading-relaxed text-[#52675B]">
                {service.segmentOverview}
              </p>
            </div>

            <div className="rounded-2xl border border-[#D6DDD1] bg-white p-6 sm:p-8">
              <h2 className="font-heading text-2xl font-bold text-[#052E24]">
                Proposed Research Focus
              </h2>
              <ul className="mt-4 space-y-3">
                {service.researchFocus.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-sm text-[#1F2925] sm:text-base"
                  >
                    <CheckCircle2
                      className="mt-0.5 h-5 w-5 shrink-0 text-[#14532D]"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl border border-[#D6DDD1] bg-white p-6 sm:p-8">
              <h2 className="font-heading text-2xl font-bold text-[#052E24]">
                How This Service Works
              </h2>
              <ol className="mt-4 space-y-3">
                {service.howItWorksSteps.map((step, i) => (
                  <li key={step} className="flex items-start gap-3 text-sm sm:text-base">
                    <span className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#052E24] text-xs font-bold text-[#C6A15B]">
                      {i + 1}
                    </span>
                    <span className="text-[#1F2925]">{step}</span>
                  </li>
                ))}
              </ol>
            </div>
          </div>

          <div className="space-y-6 lg:col-span-5">
            <div className="rounded-2xl border border-[#D6DDD1] bg-white p-6">
              <h2 className="font-heading text-xl font-bold text-[#052E24]">
                Service Inclusions
              </h2>
              <ul className="mt-3 space-y-2.5 text-sm text-[#52675B]">
                {service.inclusions.map((inc) => (
                  <li key={inc} className="flex items-start gap-2">
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#14532D]"
                      aria-hidden="true"
                    />
                    <span>{inc}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl border border-[#D6DDD1] bg-white p-6">
              <h2 className="font-heading text-xl font-bold text-[#052E24]">
                Relevant Limitations
              </h2>
              <ul className="mt-3 list-disc space-y-2 pl-5 text-sm text-[#52675B]">
                {service.limitations.map((lim) => (
                  <li key={lim}>{lim}</li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl border-2 border-[#B42318]/40 bg-white p-6">
              <div className="flex items-center gap-2 text-[#B42318]">
                <ShieldAlert className="h-5 w-5" aria-hidden="true" />
                <h2 className="font-heading text-xl font-bold text-[#052E24]">
                  Risk Considerations
                </h2>
              </div>
              <ul className="mt-3 list-disc space-y-2 pl-5 text-sm text-[#1F2925]">
                {service.riskConsiderations.map((risk) => (
                  <li key={risk}>{risk}</li>
                ))}
              </ul>
              <Link
                href="/risk-management"
                className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-[#14532D] hover:underline"
              >
                <span>Read Full Risk Management Framework</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section className="border-y border-[#D6DDD1] bg-white py-12 lg:py-16">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6">
          <h2 className="font-heading text-2xl font-bold text-[#052E24] sm:text-3xl">
            Frequently Asked Questions: {service.shortTitle}
          </h2>
          <div className="mt-6 max-w-4xl">
            <AccordionFaq items={service.faqs} defaultOpenIndex={0} />
          </div>
        </div>
      </section>

      {/* Related Services & Regulatory Disclosure */}
      <section className="py-12 lg:py-16">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6">
          <h2 className="font-heading text-2xl font-bold text-[#052E24]">
            Related Advisory Services
          </h2>
          <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {related.map((rel) => (
              <Link
                key={rel.slug}
                href={rel.href}
                className="boa-card-hover rounded-xl border border-[#D6DDD1] bg-white p-5"
              >
                <p className="font-heading text-base font-bold text-[#052E24]">
                  {rel.shortTitle}
                </p>
                <p className="mt-1.5 text-xs text-[#52675B]">
                  {rel.navDescription}
                </p>
              </Link>
            ))}
          </div>

          <div className="mt-10 rounded-xl border border-[#D6DDD1] bg-white p-5 text-xs leading-relaxed text-[#52675B]">
            <strong className="text-[#052E24]">Regulatory Disclosure:</strong>{" "}
            {siteConfig.generalRiskWarning} Publish and subscribe only after
            verifying the applicable regulatory registration on{" "}
            <Link
              href="/regulatory-disclosures"
              className="font-semibold text-[#14532D] underline"
            >
              Regulatory Disclosures
            </Link>
            .
          </div>
        </div>
      </section>
    </div>
  );
}
