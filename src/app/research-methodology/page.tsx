import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { createPageMetadata } from "@/lib/seo";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";

export const metadata = createPageMetadata({
  title: "Options Research Methodology | Best Options Advisory",
  description:
    "Explore the proposed approach to options-market research, market context, contract review, volatility and risk communication.",
  path: "/research-methodology",
});

const STAGES = [
  {
    title: "Market Context",
    desc: "Assess the broader market environment, relevant economic developments and underlying instrument behaviour.",
  },
  {
    title: "Contract Characteristics",
    desc: "Review the applicable strike, expiry, contract specifications and market availability.",
  },
  {
    title: "Liquidity and Volatility",
    desc: "Consider trading activity, spreads and volatility expectations that may influence execution and premium behaviour.",
  },
  {
    title: "Scenario Evaluation",
    desc: "Document the assumptions behind a research conclusion and consider circumstances that could invalidate it.",
  },
  {
    title: "Risk Communication",
    desc: "Communicate material limitations, uncertainty and relevant financial risks.",
  },
  {
    title: "Research Documentation",
    desc: "Maintain the applicable records, review procedures and disclosures required for the approved research service.",
  },
];

export default function ResearchMethodologyPage() {
  return (
    <div className="bg-[#F8F7F2]">
      <section className="border-b border-[#D6DDD1] bg-white py-12 lg:py-16">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6">
          <Breadcrumbs
            items={[
              { name: "Home", path: "/" },
              { name: "Research Methodology", path: "/research-methodology" },
            ]}
          />
          <p className="text-xs font-semibold uppercase tracking-wider text-[#92703C]">
            Proposed Framework
          </p>
          <h1 className="mt-2 font-heading text-3xl font-bold text-[#052E24] sm:text-5xl">
            Our Options Research Methodology
          </h1>
          <p className="mt-4 max-w-3xl text-base leading-relaxed text-[#52675B] sm:text-lg">
            Options-market research requires consideration of the underlying
            asset, available contracts, volatility, liquidity and risk. Research
            assumptions must be documented and reassessed when relevant
            information changes.
          </p>
        </div>
      </section>

      <section className="py-12 lg:py-16">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {STAGES.map((stage, i) => (
              <article
                key={stage.title}
                className="rounded-2xl border border-[#D6DDD1] bg-white p-6 sm:p-7"
              >
                <span className="text-xs font-bold uppercase tracking-wider text-[#92703C]">
                  Stage 0{i + 1}
                </span>
                <h2 className="mt-2 font-heading text-xl font-bold text-[#052E24]">
                  {stage.title}
                </h2>
                <p className="mt-2.5 text-sm leading-relaxed text-[#52675B]">
                  {stage.desc}
                </p>
              </article>
            ))}
          </div>

          <p className="mt-8 rounded-xl border border-[#D6DDD1] bg-white p-4 text-xs text-[#52675B]">
            This methodology is presented as a proposed framework until formally
            verified by authorised research personnel under the applicable
            regulatory registration.
          </p>

          <div className="mt-8 flex flex-wrap gap-4">
            <Link
              href="/risk-management"
              className="inline-flex items-center gap-2 rounded-lg bg-[#14532D] px-5 py-3 text-sm font-semibold text-white hover:bg-[#052E24]"
            >
              <span>Read Risk Management</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link
              href="/our-services"
              className="inline-flex items-center gap-2 rounded-lg border border-[#14532D] bg-white px-5 py-3 text-sm font-semibold text-[#052E24] hover:bg-[#F8F7F2]"
            >
              <span>Explore Advisory Services</span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
