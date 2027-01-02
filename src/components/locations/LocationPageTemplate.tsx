import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  Globe2,
  MapPin,
  ShieldAlert,
  ShieldCheck,
} from "lucide-react";
import type { AdvisoryLocation } from "@/lib/locations/locationData";
import { ADVISORY_SERVICES } from "@/config/services";
import { BLOG_ARTICLES, estimateReadingMinutes } from "@/data/blogArticles";
import { siteConfig } from "@/config/site";
import { getServiceJsonLd } from "@/lib/seo";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { HeroResearchIllustration } from "@/components/home/HeroResearchIllustration";
import { RequestCallbackButton } from "@/components/home/HomeClientActions";
import { PackageCardsSection } from "@/components/packages/PackageCardsSection";
import { AccordionFaq } from "@/components/ui/AccordionFaq";
import { ContactEnquiryForm } from "@/components/forms/ContactEnquiryForm";
import { LocationContextSetter } from "./LocationContextSetter";

export function LocationPageTemplate({
  location,
  relatedLocations,
}: {
  location: AdvisoryLocation;
  relatedLocations: AdvisoryLocation[];
}) {
  const territoryName =
    location.state || location.unionTerritory || "India";
  const isDadar = location.slug === "dadar";

  const featuredServices = ADVISORY_SERVICES.filter((s) =>
    [
      "nifty-options-advisory",
      "bank-nifty-options-advisory",
      "sensex-options-advisory",
      "stock-options-advisory",
      "intraday-options-advisory",
      "positional-options-advisory",
    ].includes(s.slug)
  );

  const relevantArticles = BLOG_ARTICLES.slice(0, 3);

  const locationFaqs = [
    {
      question: `Can I enquire about options advisory services from ${location.name}?`,
      answer: isDadar
        ? "Yes. Dadar West, Mumbai is the stated business base of Best Options Advisory. You can submit an enquiry online to understand service availability, fees, and onboarding requirements."
        : `Yes. Best Options Advisory is based in Mumbai and intends to serve eligible clients in ${location.name} (${territoryName}) remotely, subject to approved service availability and onboarding completion.`,
    },
    {
      question: `Does Best Options Advisory have an office in ${location.name}?`,
      answer: isDadar
        ? "Best Options Advisory has identified Dadar West, near Dadar Railway Station, Mumbai as its stated business base. Complete registered address and in-person appointment availability must be confirmed prior to public launch."
        : `No separate office in ${location.name} has been verified. The stated business base is Dadar West, Mumbai, Maharashtra, and inclusion in the service directory does not indicate a local branch.`,
    },
    {
      question: "Does Best Options Advisory provide stock market classes?",
      answer:
        "No. The intended business positioning is 100% options advisory and related market research, not a stock market training institute or course platform.",
    },
    {
      question: "What options advisory subscription plans are available?",
      answer:
        "The proposed plans are Silver (₹24,000), Gold (₹54,000), and Platinum (₹98,000), subject to applicable taxes, regulatory fee rules, and formal service agreement terms.",
    },
    {
      question: "Can options advisory services guarantee returns?",
      answer:
        "No. Options trading involves significant market risk, and advisory or research services cannot guarantee investment outcomes.",
    },
  ];

  const serviceJsonLd = getServiceJsonLd({
    name: location.seo.h1,
    description: location.seo.description,
    path: location.seo.canonicalPath,
    areaServed: `${location.name}, ${territoryName}, India`,
  });

  return (
    <div className="bg-[#F8F7F2]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceJsonLd) }}
      />

      <LocationContextSetter
        locationId={location.id}
        locationSlug={location.slug}
        sourceGroup={location.sourceGroup}
        administrativeState={location.state || location.unionTerritory}
        sourcePage={location.seo.canonicalPath}
      />

      {/* Breadcrumbs & Hero */}
      <section className="border-b border-[#D6DDD1] bg-white py-12 lg:py-16">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6">
          <Breadcrumbs
            items={[
              { name: "Home", path: "/" },
              { name: "Service Areas", path: "/service-areas" },
              {
                name: territoryName,
                path: `/service-areas/${location.stateSlug}`,
              },
              { name: location.name, path: location.seo.canonicalPath },
            ]}
          />

          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <p className="inline-flex items-center gap-2 rounded-full border border-[#C6A15B]/60 bg-[#F8F7F2] px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-[#92703C]">
                {territoryName} ·{" "}
                {isDadar ? "Mumbai Business Base" : "Remote Service Coverage"}
              </p>
              <h1 className="mt-3 font-heading text-3xl font-bold leading-tight text-[#052E24] sm:text-5xl">
                {location.seo.h1}
              </h1>
              <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#52675B] sm:text-lg">
                {location.seo.description}
              </p>

              <div className="mt-7 flex flex-col gap-3 sm:flex-row">
                <RequestCallbackButton
                  label="Request an Advisory Callback"
                  variant="primary"
                  trigger={`location_hero_${location.slug}`}
                />
                <Link
                  href="/our-packages"
                  className="inline-flex items-center justify-center gap-2 rounded-lg border border-[#14532D] bg-white px-6 py-3 text-sm font-semibold text-[#052E24] hover:bg-[#F8F7F2]"
                >
                  <span>Explore Advisory Plans</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5">
              <HeroResearchIllustration />
            </div>
          </div>
        </div>
      </section>

      {/* Availability Strip */}
      <section className="border-b border-[#D6DDD1] bg-[#F8F7F2] py-6">
        <div className="mx-auto grid max-w-[1280px] grid-cols-1 gap-3 px-4 sm:grid-cols-2 sm:px-6 lg:grid-cols-4">
          {[
            "100% Options-Focused Service",
            "Mumbai-Based (Dadar West)",
            isDadar ? "Base Location (Verify Office)" : "Approved Remote Availability",
            "Transparent Subscription Plans",
          ].map((pt) => (
            <div
              key={pt}
              className="flex items-center gap-2.5 rounded-xl border border-[#D6DDD1] bg-white px-4 py-3 text-xs font-semibold text-[#052E24] sm:text-sm"
            >
              <CheckCircle2
                className="h-4 w-4 shrink-0 text-[#14532D]"
                aria-hidden="true"
              />
              <span>{pt}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Location Service Context */}
      <section className="py-12 lg:py-16">
        <div className="mx-auto grid max-w-[1280px] grid-cols-1 gap-8 px-4 sm:px-6 lg:grid-cols-12">
          <div className="rounded-2xl border border-[#D6DDD1] bg-white p-6 sm:p-8 lg:col-span-7">
            <h2 className="font-heading text-2xl font-bold text-[#052E24] sm:text-3xl">
              Accessing Our Services from {location.name}
            </h2>
            <div className="mt-4 space-y-3 text-sm leading-relaxed text-[#52675B] sm:text-base">
              {isDadar ? (
                <>
                  <p>
                    Best Options Advisory has identified Dadar West, near Dadar
                    Railway Station, Mumbai as its stated business base. The
                    complete registered office address and applicable service
                    arrangements must be verified before public commercial
                    launch.
                  </p>
                  <p>
                    Do not assume that walk-in appointments are available. Submit
                    an enquiry to confirm service availability, fees, and
                    onboarding steps.
                  </p>
                </>
              ) : (
                <>
                  <p>
                    Best Options Advisory is based in Dadar West, Mumbai,
                    Maharashtra. Inclusion of {location.name} ({territoryName})
                    in our geographic directory indicates intended remote service
                    accessibility through approved communication channels—it does
                    not represent a physical branch office in {location.name}.
                  </p>
                  <p>
                    Eligible market participants in {location.name} can submit
                    an enquiry online to review approved index and stock options
                    research coverage, subscription terms, and onboarding
                    requirements.
                  </p>
                </>
              )}
            </div>
          </div>

          <div className="rounded-2xl border border-[#D6DDD1] bg-[#052E24] p-6 text-white sm:p-8 lg:col-span-5">
            <div className="flex items-center gap-2.5 text-[#C6A15B]">
              <Globe2 className="h-5 w-5" aria-hidden="true" />
              <h2 className="font-heading text-lg font-bold text-white">
                Mumbai Base &amp; National Coverage
              </h2>
            </div>
            <p className="mt-3 text-sm leading-relaxed text-[#D6DDD1]">
              All research and client communication are coordinated from our
              Mumbai base, subject to applicable SEBI registration and formal
              client onboarding.
            </p>
            <div className="mt-5 flex items-start gap-2.5 text-xs text-[#D6DDD1]">
              <MapPin
                className="mt-0.5 h-4 w-4 shrink-0 text-[#C6A15B]"
                aria-hidden="true"
              />
              <span>
                {siteConfig.address.shortDisplay}
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Approved Advisory Services Overview */}
      <section className="border-y border-[#D6DDD1] bg-white py-12 lg:py-16">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6">
          <h2 className="font-heading text-2xl font-bold text-[#052E24] sm:text-3xl">
            Explore Options Advisory Services
          </h2>
          <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {featuredServices.map((s) => (
              <Link
                key={s.slug}
                href={s.href}
                className="boa-card-hover rounded-2xl border border-[#D6DDD1] bg-[#F8F7F2]/60 p-6"
              >
                <h3 className="font-heading text-lg font-bold text-[#052E24]">
                  {s.shortTitle}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-[#52675B] sm:text-sm">
                  {s.cardSummary}
                </p>
                <span className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-[#14532D]">
                  Learn More <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Packages */}
      <section className="py-12 lg:py-16">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6">
          <h2 className="font-heading text-2xl font-bold text-[#052E24] sm:text-3xl">
            Options Advisory Subscription Plans
          </h2>
          <p className="mt-2 text-sm text-[#52675B] sm:text-base">
            Uniform national subscription tiers apply across all service areas.
          </p>
          <div className="mt-8">
            <PackageCardsSection
              showComparison={true}
              locationSlug={location.slug}
            />
          </div>
        </div>
      </section>

      {/* Risk Notice */}
      <section className="border-y border-[#D6DDD1] bg-white py-10">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6">
          <div className="flex items-start gap-3 rounded-xl border-2 border-[#B42318]/40 bg-[#F8F7F2] p-5 text-sm text-[#1F2925]">
            <ShieldAlert
              className="mt-0.5 h-5 w-5 shrink-0 text-[#B42318]"
              aria-hidden="true"
            />
            <div>
              <p className="font-heading font-bold text-[#052E24]">
                Understanding Options Market Risk
              </p>
              <p className="mt-1 text-xs leading-relaxed text-[#52675B] sm:text-sm">
                {siteConfig.derivativesRiskNotice}{" "}
                <Link
                  href="/risk-disclosure"
                  className="font-semibold text-[#14532D] underline"
                >
                  Read Risk Disclosure
                </Link>
                .
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Related Service Areas & Relevant Market Insights */}
      <section className="py-12 lg:py-16">
        <div className="mx-auto max-w-[1280px] space-y-12 px-4 sm:px-6">
          {relatedLocations.length > 0 && (
            <div>
              <h2 className="font-heading text-2xl font-bold text-[#052E24]">
                Explore Related Service Areas
              </h2>
              <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {relatedLocations.map((rel) => (
                  <Link
                    key={rel.id}
                    href={rel.seo.canonicalPath}
                    className="boa-card-hover flex items-center justify-between rounded-xl border border-[#D6DDD1] bg-white px-5 py-4"
                  >
                    <div>
                      <p className="font-heading text-sm font-bold text-[#052E24]">
                        {rel.name}
                      </p>
                      <p className="text-xs text-[#52675B]">
                        {rel.state || rel.unionTerritory}
                      </p>
                    </div>
                    <ArrowRight
                      className="h-4 w-4 text-[#14532D]"
                      aria-hidden="true"
                    />
                  </Link>
                ))}
              </div>
            </div>
          )}

          <div>
            <h2 className="font-heading text-2xl font-bold text-[#052E24]">
              Market Insights &amp; Research Perspectives
            </h2>
            <div className="mt-5 grid grid-cols-1 gap-5 md:grid-cols-3">
              {relevantArticles.map((art) => (
                <Link
                  key={art.slug}
                  href={`/blog/${art.slug}`}
                  className="group boa-card-hover overflow-hidden rounded-2xl border border-[#D6DDD1] bg-white"
                >
                  <div className="boa-img-wrap aspect-[16/9] w-full bg-[#052E24]">
                    <img
                      src={art.featuredImage}
                      alt={art.featuredImageAlt}
                      width={1280}
                      height={720}
                      loading="lazy"
                      className="boa-img-zoom h-full w-full object-cover"
                    />
                  </div>
                  <div className="p-5">
                    <span className="text-[11px] font-semibold uppercase tracking-wider text-[#92703C]">
                      {art.category}
                    </span>
                    <h3 className="mt-1.5 font-heading text-base font-bold text-[#052E24]">
                      {art.title}
                    </h3>
                    <p className="mt-2 text-xs text-[#52675B]">
                      {art.publishedAt} · {estimateReadingMinutes(art)} min read
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section className="border-y border-[#D6DDD1] bg-white py-12 lg:py-16">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6">
          <h2 className="font-heading text-2xl font-bold text-[#052E24] sm:text-3xl">
            Frequently Asked Questions About Options Advisory in {location.name}
          </h2>
          <div className="mt-6 max-w-4xl">
            <AccordionFaq items={locationFaqs} defaultOpenIndex={0} />
          </div>
        </div>
      </section>

      {/* Location-Aware Enquiry Form */}
      <section className="py-12 lg:py-16">
        <div className="mx-auto grid max-w-[1280px] grid-cols-1 gap-10 px-4 sm:px-6 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <h2 className="font-heading text-2xl font-bold text-[#052E24] sm:text-3xl">
              Discuss Your Advisory Requirements
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#52675B] sm:text-base">
              Submit an enquiry from {location.name} to understand our service
              scope, subscription plans, and onboarding steps.
            </p>
            <div className="mt-5 flex items-start gap-2 rounded-xl border border-[#D6DDD1] bg-white p-4 text-xs text-[#52675B]">
              <ShieldCheck
                className="mt-0.5 h-4 w-4 shrink-0 text-[#14532D]"
                aria-hidden="true"
              />
              <span>
                Regulatory transparency:{" "}
                <Link
                  href="/regulatory-disclosures"
                  className="font-semibold text-[#14532D] underline"
                >
                  View Regulatory Disclosures
                </Link>
                .
              </span>
            </div>
          </div>
          <div className="lg:col-span-7">
            <ContactEnquiryForm
              defaultState={location.state || location.unionTerritory || ""}
              defaultCity={location.name}
              locationContext={{
                locationId: location.id,
                locationSlug: location.slug,
                sourceGroup: location.sourceGroup,
                administrativeState:
                  location.state || location.unionTerritory,
                sourcePage: location.seo.canonicalPath,
              }}
            />
          </div>
        </div>
      </section>
    </div>
  );
}
