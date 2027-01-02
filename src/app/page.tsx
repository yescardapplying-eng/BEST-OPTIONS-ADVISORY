import Link from "next/link";
import {
  Activity,
  ArrowRight,
  BarChart3,
  CheckCircle2,
  Compass,
  FileCheck2,
  Globe2,
  Layers,
  Lock,
  MapPin,
  Scale,
  ShieldAlert,
  ShieldCheck,
  TrendingUp,
} from "lucide-react";
import { siteConfig } from "@/config/site";
import { ADVISORY_SERVICES } from "@/config/services";
import { BLOG_ARTICLES, estimateReadingMinutes } from "@/data/blogArticles";
import { HOMEPAGE_FAQS } from "@/data/faqsData";
import { createPageMetadata } from "@/lib/seo";
import { HeroResearchIllustration } from "@/components/home/HeroResearchIllustration";
import { RequestCallbackButton } from "@/components/home/HomeClientActions";
import { TransparencyCarousel } from "@/components/home/TransparencyCarousel";
import { PackageCardsSection } from "@/components/packages/PackageCardsSection";
import { AccordionFaq } from "@/components/ui/AccordionFaq";
import { ContactEnquiryForm } from "@/components/forms/ContactEnquiryForm";

export const metadata = createPageMetadata({
  title: "Options Advisory Services in India | Best Options Advisory",
  description:
    "Explore options advisory services, research coverage, subscription plans and market risk considerations. Mumbai-based service with intended PAN India coverage.",
  path: "/",
});

const FEATURED_SERVICE_SLUGS = [
  "nifty-options-advisory",
  "bank-nifty-options-advisory",
  "sensex-options-advisory",
  "stock-options-advisory",
  "intraday-options-advisory",
  "positional-options-advisory",
];

export default function HomePage() {
  const featuredServices = ADVISORY_SERVICES.filter((s) =>
    FEATURED_SERVICE_SLUGS.includes(s.slug)
  );
  const featuredArticles = BLOG_ARTICLES.slice(0, 4);

  return (
    <>
      {/* SECTION 01 — Hero */}
      <section className="border-b border-[#D6DDD1] bg-[#F8F7F2] py-12 sm:py-16 lg:py-24">
        <div className="mx-auto grid max-w-[1280px] grid-cols-1 items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-7">
            <p className="inline-flex items-center gap-2 rounded-full border border-[#C6A15B]/60 bg-white px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-[#92703C]">
              OPTIONS-FOCUSED MARKET RESEARCH
            </p>
            <h1 className="mt-4 font-heading text-[clamp(2rem,4vw,3.75rem)] font-bold leading-[1.1] text-[#052E24]">
              Options Advisory Services Across India
            </h1>
            <p className="mt-3 font-heading text-lg font-semibold text-[#14532D] sm:text-xl">
              Research. Strategy. Discipline.
            </p>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#52675B] sm:text-lg">
              Best Options Advisory is being developed as an options-focused
              advisory brand for Indian market participants. Explore a
              research-oriented approach to index and stock options, transparent
              subscription choices and clearly communicated market risks.
            </p>

            <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center">
              <Link
                href="/our-services"
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#14532D] px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[#052E24]"
              >
                <span>Explore Advisory Services</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <RequestCallbackButton
                label="Request a Callback"
                variant="secondary"
                trigger="hero_cta"
              />
            </div>

            <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs font-medium text-[#52675B] sm:text-sm">
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-[#14532D]" aria-hidden="true" />
                Options-focused service scope
              </span>
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="h-4 w-4 text-[#14532D]" aria-hidden="true" />
                Based in Mumbai
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Globe2 className="h-4 w-4 text-[#14532D]" aria-hidden="true" />
                Intended PAN India availability
              </span>
            </div>
          </div>

          <div className="lg:col-span-5">
            <HeroResearchIllustration />
          </div>
        </div>
      </section>

      {/* SECTION 02 — Service Identity Strip */}
      <section className="border-b border-[#D6DDD1] bg-white py-8">
        <div className="mx-auto grid max-w-[1280px] grid-cols-1 gap-4 px-4 sm:grid-cols-2 sm:px-6 lg:grid-cols-4">
          {[
            {
              icon: TrendingUp,
              title: "Options-Focused Services",
              sub: "Dedicated index and stock options coverage",
            },
            {
              icon: BarChart3,
              title: "Research-Oriented Approach",
              sub: "Structured market context and contract review",
            },
            {
              icon: Layers,
              title: "Transparent Subscription Plans",
              sub: "Clearly defined tiers and fee structure",
            },
            {
              icon: ShieldAlert,
              title: "Risk-Aware Communication",
              sub: "Explicit scenario limitations and risk context",
            },
          ].map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="flex items-start gap-3.5 rounded-xl border border-[#D6DDD1] bg-[#F8F7F2]/70 p-4"
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#052E24] text-[#C6A15B]">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <h2 className="font-heading text-sm font-bold text-[#052E24]">
                    {item.title}
                  </h2>
                  <p className="mt-0.5 text-xs text-[#52675B]">{item.sub}</p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* SECTION 03 — About Best Options Advisory */}
      <section className="boa-reveal py-16 lg:py-24">
        <div className="mx-auto grid max-w-[1280px] grid-cols-1 items-center gap-10 px-4 sm:px-6 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#92703C]">
              About Best Options Advisory
            </p>
            <h2 className="mt-2 font-heading text-3xl font-bold text-[#052E24] sm:text-4xl">
              A Focused Approach to Options Advisory
            </h2>
            <div className="mt-5 space-y-4 text-base leading-relaxed text-[#52675B]">
              <p>
                The options market is influenced by price movement, volatility,
                liquidity, time decay and changing market conditions.
                Understanding these factors requires more than following
                isolated trading tips.
              </p>
              <p>
                Best Options Advisory is designed around a specialised
                options-market service model, with an emphasis on clear research
                communication, defined service coverage and informed client
                decisions.
              </p>
              <p>
                Based in Dadar West, Mumbai, the proposed advisory business is
                intended to serve eligible clients across India through approved
                communication channels.
              </p>
            </div>
            <div className="mt-7">
              <Link
                href="/about-us"
                className="inline-flex items-center gap-2 rounded-lg bg-[#14532D] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#052E24]"
              >
                <span>Discover Our Approach</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="rounded-2xl border border-[#D6DDD1] bg-white p-6 sm:p-8">
              <h3 className="font-heading text-lg font-bold text-[#052E24]">
                Core Positioning Pillars
              </h3>
              <ul className="mt-4 space-y-3 text-sm text-[#1F2925]">
                {[
                  "100% Advisory & Market Research focus — not an educational institute",
                  "Structured coverage across Index and Stock Options",
                  "Explicit communication of assumptions and risk limitations",
                  "Mumbai base (Dadar West) with intended PAN India remote access",
                ].map((pt) => (
                  <li key={pt} className="flex items-start gap-2.5">
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#14532D]"
                      aria-hidden="true"
                    />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 04 — Advisory Services */}
      <section className="boa-reveal border-y border-[#D6DDD1] bg-white py-16 lg:py-24">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#92703C]">
              Service Categories
            </p>
            <h2 className="mt-2 font-heading text-3xl font-bold text-[#052E24] sm:text-4xl">
              Explore Our Options Advisory Services
            </h2>
            <p className="mt-3 text-base text-[#52675B]">
              Different options segments involve different market conditions and
              risk characteristics. Explore the service categories relevant to
              your requirements and review the scope before selecting a
              subscription.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {featuredServices.map((service) => (
              <article
                key={service.slug}
                className="boa-card-hover flex flex-col justify-between rounded-2xl border border-[#D6DDD1] bg-[#F8F7F2]/60 p-6"
              >
                <div>
                  <h3 className="font-heading text-xl font-bold text-[#052E24]">
                    {service.shortTitle}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#52675B]">
                    {service.cardSummary}
                  </p>
                </div>
                <div className="mt-6">
                  <Link
                    href={service.href}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#14532D] hover:text-[#052E24] hover:underline"
                  >
                    <span>Learn More</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 05 — Market Segments */}
      <section className="boa-reveal py-16 lg:py-24">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#92703C]">
              Market Segments
            </p>
            <h2 className="mt-2 font-heading text-3xl font-bold text-[#052E24] sm:text-4xl">
              Specialised Coverage of Indian Options Markets
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {[
              {
                title: "Index Derivatives",
                desc: "Benchmark and sector-index options influenced by macro cues, constituent breadth, and liquidity.",
              },
              {
                title: "Equity Stock Derivatives",
                desc: "Company-specific option contracts sensitive to corporate disclosures, spreads, and settlement rules.",
              },
              {
                title: "Call and Put Options",
                desc: "Directional and volatility-sensitive option contracts evaluated with strike and premium context.",
              },
              {
                title: "Intraday Research",
                desc: "Same-session market scenarios where execution timing, spreads, and rapid swings are critical.",
              },
              {
                title: "Multi-Session Research",
                desc: "Positional research addressing overnight developments, time decay, and event calendars.",
              },
              {
                title: "Volatility and Expiry Context",
                desc: "Assessment of implied volatility shifts and time-value erosion approaching contract expiry.",
              },
            ].map((seg) => (
              <div
                key={seg.title}
                className="rounded-xl border border-[#D6DDD1] bg-white p-6"
              >
                <h3 className="font-heading text-lg font-bold text-[#052E24]">
                  {seg.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#52675B]">
                  {seg.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 06 — Research Framework */}
      <section className="boa-reveal border-y border-[#D6DDD1] bg-[#052E24] py-16 text-[#F8F7F2] lg:py-24">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6">
          <div className="max-w-3xl">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#C6A15B]">
              Proposed Research Framework
            </p>
            <h2 className="mt-2 font-heading text-3xl font-bold text-white sm:text-4xl">
              Research Before Recommendations
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#D6DDD1]">
              Options-related research should consider the underlying market,
              contract characteristics and the risks associated with a
              particular market scenario. A research conclusion must be
              understood in its original context and may become invalid when
              conditions change.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {[
              { step: "01", title: "Market Context", desc: "Broad equity & macro environment" },
              { step: "02", title: "Instrument & Contract", desc: "Strike, expiry & specifications" },
              { step: "03", title: "Volatility & Liquidity", desc: "Implied volatility & spread depth" },
              { step: "04", title: "Scenario & Risk", desc: "Assumptions & invalidation review" },
              { step: "05", title: "Documented Delivery", desc: "Structured communication & records" },
            ].map((stage) => (
              <div
                key={stage.step}
                className="rounded-xl border border-[#C6A15B]/35 bg-[#14532D]/50 p-5"
              >
                <span className="text-xs font-bold text-[#C6A15B]">
                  STAGE {stage.step}
                </span>
                <h3 className="mt-2 font-heading text-base font-bold text-white">
                  {stage.title}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-[#D6DDD1]">
                  {stage.desc}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-8">
            <Link
              href="/research-methodology"
              className="inline-flex items-center gap-2 rounded-lg bg-[#C6A15B] px-5 py-3 text-sm font-semibold text-[#052E24] transition-colors hover:bg-[#d4b26f]"
            >
              <span>Explore Research Methodology</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* SECTION 07 — Risk Management */}
      <section className="boa-reveal py-16 lg:py-24">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6">
          <div className="max-w-3xl">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#92703C]">
              Risk Management
            </p>
            <h2 className="mt-2 font-heading text-3xl font-bold text-[#052E24] sm:text-4xl">
              Understand the Risks Behind Every Market Decision
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#52675B]">
              Options are complex financial instruments. Price movements, time
              decay, volatility changes and market liquidity can significantly
              affect outcomes. A favourable movement in the underlying asset
              does not necessarily result in a profitable options position.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {[
              {
                title: "Volatility Exposure",
                desc: "Implied volatility shifts can change option premiums independently of underlying price direction.",
              },
              {
                title: "Capital and Leverage Risk",
                desc: "Purchased premiums may expire worthless; written positions can carry obligations exceeding initial margin.",
              },
              {
                title: "Liquidity and Execution Risk",
                desc: "Bid-ask spreads, slippage, and fast-moving sessions can alter actual fill prices.",
              },
              {
                title: "Expiry and Time Decay",
                desc: "Option time value erodes as expiry nears, accelerating losses on static or adverse moves.",
              },
            ].map((card) => (
              <div
                key={card.title}
                className="rounded-xl border border-[#D6DDD1] bg-white p-6"
              >
                <ShieldAlert
                  className="h-6 w-6 text-[#92703C]"
                  aria-hidden="true"
                />
                <h3 className="mt-3 font-heading text-lg font-bold text-[#052E24]">
                  {card.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#52675B]">
                  {card.desc}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-8">
            <Link
              href="/risk-management"
              className="inline-flex items-center gap-2 rounded-lg border border-[#14532D] bg-white px-5 py-3 text-sm font-semibold text-[#052E24] transition-colors hover:bg-[#F8F7F2]"
            >
              <span>Read Our Risk Framework</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* SECTION 08 — Why Consider Our Services? */}
      <section className="boa-reveal border-y border-[#D6DDD1] bg-white py-16 lg:py-24">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#92703C]">
              Service Evaluation Criteria
            </p>
            <h2 className="mt-2 font-heading text-3xl font-bold text-[#052E24] sm:text-4xl">
              What to Evaluate When Choosing an Options Advisory Service
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {[
              "Defined options-market coverage across specific index and stock segments",
              "Clearly explained research scope, assumptions, and invalidation context",
              "Transparent subscription information with no hidden return promises",
              "Documented risk considerations highlighted alongside every category",
              "Accessible enquiry process without credential or password requests",
              "Clearly communicated service terms, cancellation, and grievance channels",
            ].map((point) => (
              <div
                key={point}
                className="flex items-start gap-3 rounded-xl border border-[#D6DDD1] bg-[#F8F7F2]/60 p-5"
              >
                <CheckCircle2
                  className="mt-0.5 h-5 w-5 shrink-0 text-[#14532D]"
                  aria-hidden="true"
                />
                <p className="text-sm font-medium text-[#1F2925]">{point}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 09 — Advisory Communication Workflow */}
      <section className="boa-reveal py-16 lg:py-24">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6">
          <div className="max-w-3xl">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#92703C]">
              Delivery Workflow
            </p>
            <h2 className="mt-2 font-heading text-3xl font-bold text-[#052E24] sm:text-4xl">
              How Advisory Services Are Delivered
            </h2>
            <p className="mt-3 text-base text-[#52675B]">
              The precise service process depends on the regulatory category,
              approved communication channels and subscription agreement.
              Understand the service scope and risks before proceeding.
            </p>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {[
              "Service Selection",
              "Eligibility & Onboarding",
              "Agreement & Disclosures",
              "Approved Research Delivery",
              "Service Communication",
            ].map((step, i) => (
              <div
                key={step}
                className="rounded-xl border border-[#D6DDD1] bg-white p-5"
              >
                <span className="text-xs font-bold text-[#92703C]">
                  0{i + 1}
                </span>
                <h3 className="mt-1.5 font-heading text-base font-bold text-[#052E24]">
                  {step}
                </h3>
              </div>
            ))}
          </div>

          <div className="mt-8">
            <Link
              href="/how-it-works"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#14532D] hover:underline"
            >
              <span>Understand How It Works</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* SECTION 10 — Client Onboarding Journey */}
      <section className="boa-reveal border-y border-[#D6DDD1] bg-white py-16 lg:py-24">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6">
          <h2 className="font-heading text-3xl font-bold text-[#052E24] sm:text-4xl">
            Getting Started with Best Options Advisory
          </h2>
          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {[
              {
                num: "Step 01",
                title: "Submit Your Enquiry",
                desc: "Share your contact details and the options segment you want to explore.",
              },
              {
                num: "Step 02",
                title: "Understand the Service Scope",
                desc: "Review covered instruments, communication format, and pricing terms.",
              },
              {
                num: "Step 03",
                title: "Complete Applicable Onboarding",
                desc: "Complete mandatory KYC, suitability assessment (if applicable), and disclosures.",
              },
              {
                num: "Step 04",
                title: "Begin the Approved Subscription",
                desc: "Service access starts only after all regulatory and contractual steps finish.",
              },
            ].map((s) => (
              <div
                key={s.num}
                className="rounded-2xl border border-[#D6DDD1] bg-[#F8F7F2]/60 p-6"
              >
                <span className="text-xs font-bold uppercase tracking-wider text-[#92703C]">
                  {s.num}
                </span>
                <h3 className="mt-2 font-heading text-lg font-bold text-[#052E24]">
                  {s.title}
                </h3>
                <p className="mt-2 text-sm text-[#52675B]">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 11 — Research Visual */}
      <section className="boa-reveal py-16 lg:py-24">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#92703C]">
              Conceptual Illustration
            </p>
            <h2 className="mt-2 font-heading text-3xl font-bold text-[#052E24] sm:text-4xl">
              An Organised Approach to Market Research
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-4 rounded-2xl border border-[#D6DDD1] bg-white p-6 sm:grid-cols-2 lg:grid-cols-5">
            {[
              {
                icon: Compass,
                title: "Market Context Panel",
                desc: "Broader index direction, sector cues, and event calendar.",
              },
              {
                icon: FileCheck2,
                title: "Research Notes",
                desc: "Structured rationale and key scenario assumptions.",
              },
              {
                icon: BarChart3,
                title: "Contract Information",
                desc: "Strike, expiry horizon, lot specification, and liquidity.",
              },
              {
                icon: ShieldAlert,
                title: "Risk Considerations",
                desc: "Volatility sensitivity, time decay, and invalidation levels.",
              },
              {
                icon: Activity,
                title: "Communication Timeline",
                desc: "Documented timestamps and approved delivery records.",
              },
            ].map((panel) => {
              const Icon = panel.icon;
              return (
                <div
                  key={panel.title}
                  className="rounded-xl border border-[#D6DDD1] bg-[#F8F7F2]/70 p-4"
                >
                  <Icon className="h-5 w-5 text-[#14532D]" aria-hidden="true" />
                  <h3 className="mt-3 font-heading text-sm font-bold text-[#052E24]">
                    {panel.title}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#52675B]">
                    {panel.desc}
                  </p>
                </div>
              );
            })}
          </div>
          <p className="mt-3 text-xs text-[#52675B]">
            Conceptual overview of research structure only — not a live client
            dashboard, trade history, or profit display.
          </p>
        </div>
      </section>

      {/* SECTION 12 & 13 — Advisory Packages & Comparison */}
      <section className="boa-reveal border-y border-[#D6DDD1] bg-white py-16 lg:py-24">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6">
          <div className="max-w-3xl">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#92703C]">
              Subscription Plans
            </p>
            <h2 className="mt-2 font-heading text-3xl font-bold text-[#052E24] sm:text-4xl">
              Compare Our Advisory Subscription Plans
            </h2>
            <p className="mt-3 text-base text-[#52675B]">
              Review the proposed subscription options and understand the
              research coverage, service inclusions and applicable terms before
              selecting a plan.
            </p>
          </div>

          <div className="mt-10">
            <PackageCardsSection showComparison={true} />
          </div>
        </div>
      </section>

      {/* SECTION 14 — Intended Client Profile */}
      <section className="boa-reveal py-16 lg:py-24">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6">
          <div className="max-w-3xl">
            <h2 className="font-heading text-3xl font-bold text-[#052E24] sm:text-4xl">
              Who Should Consider an Options Advisory Service?
            </h2>
            <p className="mt-3 text-base text-[#52675B]">
              Options advisory services may be relevant to eligible market
              participants who understand derivatives risks and want to evaluate
              documented research. Subscription suitability depends on the
              nature of the service, individual circumstances and applicable
              regulatory requirements.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {[
              "Experienced options market participants familiar with contract mechanics",
              "Investors evaluating structured research services over ad-hoc tips",
              "Participants seeking clearly defined index or stock options coverage",
              "Individuals who understand and accept market-risk exposure",
            ].map((profile) => (
              <div
                key={profile}
                className="rounded-xl border border-[#D6DDD1] bg-white p-5"
              >
                <p className="text-sm font-medium leading-relaxed text-[#052E24]">
                  {profile}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 15 — PAN India Coverage */}
      <section className="boa-reveal border-y border-[#D6DDD1] bg-white py-16 lg:py-24">
        <div className="mx-auto grid max-w-[1280px] grid-cols-1 items-center gap-10 px-4 sm:px-6 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#92703C]">
              Service Coverage
            </p>
            <h2 className="mt-2 font-heading text-3xl font-bold text-[#052E24] sm:text-4xl">
              Based in Mumbai. Intended to Serve Clients Across India.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#52675B]">
              Our business is based in Dadar West, Mumbai, Maharashtra. The
              service model is intended to support eligible clients across India
              through approved communication channels, without representing a
              physical office in every city.
            </p>
            <div className="mt-7">
              <Link
                href="/service-areas"
                className="inline-flex items-center gap-2 rounded-lg bg-[#14532D] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#052E24]"
              >
                <span>Explore Service Areas</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="rounded-2xl border border-[#D6DDD1] bg-[#F8F7F2] p-6">
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#052E24] text-[#C6A15B]">
                  <Globe2 className="h-6 w-6" aria-hidden="true" />
                </div>
                <div>
                  <p className="font-heading text-base font-bold text-[#052E24]">
                    PAN India Remote Delivery
                  </p>
                  <p className="text-xs text-[#52675B]">
                    Headquartered in Dadar West, Mumbai
                  </p>
                </div>
              </div>
              <p className="mt-4 text-sm leading-relaxed text-[#52675B]">
                Eligible market participants across Maharashtra, Gujarat, Delhi
                NCR, Karnataka, Telangana, Tamil Nadu, Rajasthan, and other
                regions can submit enquiries online.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 16 — Eight-Card Transparency Carousel */}
      <section className="boa-reveal py-16 lg:py-24">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#92703C]">
              Client Transparency
            </p>
            <h2 className="mt-2 font-heading text-3xl font-bold text-[#052E24] sm:text-4xl">
              Principles Behind a Transparent Advisory Experience
            </h2>
          </div>

          <div className="mt-8">
            <TransparencyCarousel />
          </div>
        </div>
      </section>

      {/* SECTION 17 — Regulatory Transparency */}
      <section className="boa-reveal border-y border-[#D6DDD1] bg-white py-14 lg:py-20">
        <div className="mx-auto flex max-w-[1280px] flex-col items-start justify-between gap-6 px-4 sm:px-6 lg:flex-row lg:items-center">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#92703C]">
              <Scale className="h-4 w-4" aria-hidden="true" />
              <span>Regulatory Transparency</span>
            </div>
            <h2 className="mt-2 font-heading text-2xl font-bold text-[#052E24] sm:text-3xl">
              Transparency Before Subscription
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[#52675B] sm:text-base">
              Verified legal entity details, applicable SEBI registration
              category and number, grievance officer contacts, and statutory
              disclosures will be published here upon completion of regulatory
              verification. This build operates strictly as a private preview.
            </p>
          </div>
          <Link
            href="/regulatory-disclosures"
            className="inline-flex shrink-0 items-center gap-2 rounded-lg bg-[#052E24] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#14532D]"
          >
            <span>View Regulatory Disclosures</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </section>

      {/* SECTION 18 — Market Risk Warning */}
      <section className="boa-reveal py-12 lg:py-16">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6">
          <div className="rounded-2xl border-2 border-[#14532D] bg-[#F8F7F2] p-6 sm:p-10">
            <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
              <div className="max-w-3xl">
                <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#B42318]">
                  <ShieldAlert className="h-4 w-4" aria-hidden="true" />
                  <span>Important Risk Notice</span>
                </div>
                <h2 className="mt-2 font-heading text-2xl font-bold text-[#052E24] sm:text-3xl">
                  Options Trading Involves Significant Market Risk
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-[#1F2925] sm:text-base">
                  {siteConfig.derivativesRiskNotice}
                </p>
              </div>
              <Link
                href="/risk-disclosure"
                className="inline-flex shrink-0 items-center gap-2 rounded-lg bg-[#14532D] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#052E24]"
              >
                <span>Read Full Risk Disclosure</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 19 — Market Insights */}
      <section className="boa-reveal border-y border-[#D6DDD1] bg-white py-16 lg:py-24">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#92703C]">
                Market Insights
              </p>
              <h2 className="mt-2 font-heading text-3xl font-bold text-[#052E24] sm:text-4xl">
                Options Market Insights &amp; Research Perspectives
              </h2>
              <p className="mt-2 text-base text-[#52675B]">
                Explore original articles about Indian options-market research,
                volatility, subscription evaluation, risk considerations and
                regulatory transparency.
              </p>
            </div>
            <Link
              href="/blog"
              className="inline-flex shrink-0 items-center gap-1.5 text-sm font-semibold text-[#14532D] hover:underline"
            >
              <span>View All Market Insights</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
            {featuredArticles.map((article) => {
              const minutes = estimateReadingMinutes(article);
              return (
                <article
                  key={article.slug}
                  className="group boa-card-hover flex flex-col overflow-hidden rounded-2xl border border-[#D6DDD1] bg-[#F8F7F2]/50"
                >
                  <Link
                    href={`/blog/${article.slug}`}
                    className="boa-img-wrap block aspect-[16/9] w-full bg-[#052E24]"
                  >
                    <img
                      src={article.featuredImage}
                      alt={article.featuredImageAlt}
                      width={1280}
                      height={720}
                      loading="lazy"
                      className="boa-img-zoom h-full w-full object-cover"
                    />
                  </Link>
                  <div className="flex flex-1 flex-col justify-between p-5">
                    <div>
                      <span className="text-[11px] font-semibold uppercase tracking-wider text-[#92703C]">
                        {article.category}
                      </span>
                      <h3 className="mt-1.5 font-heading text-base font-bold leading-snug text-[#052E24]">
                        <Link
                          href={`/blog/${article.slug}`}
                          className="hover:text-[#14532D]"
                        >
                          {article.title}
                        </Link>
                      </h3>
                      <p className="mt-2 line-clamp-3 text-xs leading-relaxed text-[#52675B]">
                        {article.summary}
                      </p>
                    </div>
                    <div className="mt-4 flex items-center justify-between border-t border-[#D6DDD1] pt-3 text-[11px] text-[#52675B]">
                      <span>{article.publishedAt}</span>
                      <span>{minutes} min read</span>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION 20 — Homepage FAQs */}
      <section className="boa-reveal py-16 lg:py-24">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#92703C]">
                Common Questions
              </p>
              <h2 className="mt-2 font-heading text-3xl font-bold text-[#052E24]">
                Frequently Asked Questions About Options Advisory
              </h2>
              <p className="mt-3 text-sm text-[#52675B]">
                Review key answers on service scope, subscription pricing,
                market risk, and regulatory verification.
              </p>
              <Link
                href="/faqs"
                className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-[#14532D] hover:underline"
              >
                <span>View All FAQs</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
            <div className="lg:col-span-8">
              <AccordionFaq items={HOMEPAGE_FAQS} defaultOpenIndex={0} />
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 21 — Contact and Enquiry Form */}
      <section className="boa-reveal border-t border-[#D6DDD1] bg-white py-16 lg:py-24">
        <div className="mx-auto grid max-w-[1280px] grid-cols-1 gap-10 px-4 sm:px-6 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#92703C]">
              Advisory Enquiry
            </p>
            <h2 className="mt-2 font-heading text-3xl font-bold text-[#052E24]">
              Discuss Your Advisory Requirements
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#52675B]">
              Tell us which options-market services you are interested in. Our
              enquiry process is designed to help you understand the available
              service scope, subscription terms and applicable requirements.
            </p>
            <div className="mt-6 space-y-3 rounded-xl border border-[#D6DDD1] bg-[#F8F7F2] p-5 text-xs text-[#52675B]">
              <p className="flex items-start gap-2">
                <Lock className="mt-0.5 h-4 w-4 shrink-0 text-[#14532D]" aria-hidden="true" />
                <span>
                  Never share brokerage passwords, OTPs, PAN, Aadhaar, or
                  trading credentials through website enquiry forms.
                </span>
              </p>
              <p className="flex items-start gap-2">
                <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-[#14532D]" aria-hidden="true" />
                <span>
                  Submitting an enquiry does not create an advisory relationship
                  or activate any paid subscription.
                </span>
              </p>
            </div>
          </div>
          <div className="lg:col-span-7">
            <ContactEnquiryForm />
          </div>
        </div>
      </section>

      {/* SECTION 22 — Final CTA */}
      <section className="bg-[#052E24] py-16 text-white lg:py-20">
        <div className="mx-auto max-w-[1280px] px-4 text-center sm:px-6">
          <h2 className="font-heading text-3xl font-bold text-white sm:text-4xl">
            Explore a More Structured Advisory Experience
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-base text-[#D6DDD1]">
            Review the proposed service categories, understand the subscription
            terms and make an informed decision before proceeding.
          </p>
          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <RequestCallbackButton
              label="Request a Callback"
              variant="gold"
              trigger="final_cta"
            />
            <Link
              href="/our-packages"
              className="inline-flex items-center justify-center gap-2 rounded-lg border border-[#D6DDD1]/50 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#14532D]"
            >
              <span>Compare Advisory Plans</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* SECTION 23 — Important Disclosures */}
      <section className="border-t border-[#14532D] bg-[#F8F7F2] py-8">
        <div className="mx-auto max-w-[1280px] px-4 text-xs leading-relaxed text-[#52675B] sm:px-6">
          <p>
            <strong className="text-[#052E24]">Important Disclosures:</strong>{" "}
            {siteConfig.generalRiskWarning} Review our{" "}
            <Link
              href="/regulatory-disclosures"
              className="font-semibold text-[#14532D] underline"
            >
              Regulatory Disclosures
            </Link>
            ,{" "}
            <Link
              href="/risk-disclosure"
              className="font-semibold text-[#14532D] underline"
            >
              Risk Disclosure
            </Link>
            ,{" "}
            <Link
              href="/investor-charter"
              className="font-semibold text-[#14532D] underline"
            >
              Investor Charter
            </Link>
            , and{" "}
            <Link
              href="/terms-and-conditions"
              className="font-semibold text-[#14532D] underline"
            >
              Terms and Conditions
            </Link>{" "}
            before making any subscription decision.
          </p>
        </div>
      </section>
    </>
  );
}
