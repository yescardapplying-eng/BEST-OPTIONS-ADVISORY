import Link from "next/link";
import { ArrowRight, ShieldAlert } from "lucide-react";
import { createPageMetadata } from "@/lib/seo";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";

export const metadata = createPageMetadata({
  title: "Options Trading Risk Management & Considerations",
  description:
    "Understand market, leverage, liquidity, expiry, volatility and execution risks associated with options trading.",
  path: "/risk-management",
});

const RISK_ITEMS = [
  {
    title: "Capital Risk",
    desc: "Options can lose substantial value. A purchased option may expire worthless, while certain written options positions may involve substantially larger obligations.",
  },
  {
    title: "Market Risk",
    desc: "Unexpected price movements can change the value of derivatives positions rapidly.",
  },
  {
    title: "Liquidity Risk",
    desc: "Available volume and bid-ask spreads may affect entry and exit execution.",
  },
  {
    title: "Volatility Risk",
    desc: "Premiums may change even when the underlying asset moves broadly as expected.",
  },
  {
    title: "Expiry and Time Decay",
    desc: "The remaining life of a contract influences its premium and potential outcome.",
  },
  {
    title: "Overnight Risk",
    desc: "Developments outside market hours may cause price gaps.",
  },
  {
    title: "Execution Risk",
    desc: "Broker systems, order types, delays and slippage can affect actual execution.",
  },
  {
    title: "Research Limitations",
    desc: "A recommendation reflects information available at a particular time. It does not eliminate market uncertainty.",
  },
];

export default function RiskManagementPage() {
  return (
    <div className="bg-[#F8F7F2]">
      <section className="border-b border-[#D6DDD1] bg-white py-12 lg:py-16">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6">
          <Breadcrumbs
            items={[
              { name: "Home", path: "/" },
              { name: "Risk Management", path: "/risk-management" },
            ]}
          />
          <p className="text-xs font-semibold uppercase tracking-wider text-[#B42318]">
            Derivatives Risk Awareness
          </p>
          <h1 className="mt-2 font-heading text-3xl font-bold text-[#052E24] sm:text-5xl">
            Risk Considerations in Options Trading
          </h1>
          <p className="mt-4 max-w-3xl text-base leading-relaxed text-[#52675B] sm:text-lg">
            Understanding derivatives risk is essential before considering any
            options position or advisory subscription. Risk awareness processes
            do not guarantee capital protection.
          </p>
        </div>
      </section>

      <section className="py-12 lg:py-16">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
            {RISK_ITEMS.map((item) => (
              <article
                key={item.title}
                className="rounded-2xl border border-[#D6DDD1] bg-white p-6"
              >
                <ShieldAlert
                  className="h-6 w-6 text-[#B42318]"
                  aria-hidden="true"
                />
                <h2 className="mt-3 font-heading text-lg font-bold text-[#052E24]">
                  {item.title}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-[#52675B]">
                  {item.desc}
                </p>
              </article>
            ))}
          </div>

          <div className="mt-10 flex flex-wrap gap-4">
            <Link
              href="/risk-disclosure"
              className="inline-flex items-center gap-2 rounded-lg bg-[#14532D] px-5 py-3 text-sm font-semibold text-white hover:bg-[#052E24]"
            >
              <span>Read Full Risk Disclosure</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link
              href="/regulatory-disclosures"
              className="inline-flex items-center gap-2 rounded-lg border border-[#14532D] bg-white px-5 py-3 text-sm font-semibold text-[#052E24] hover:bg-[#F8F7F2]"
            >
              <span>View Regulatory Disclosures</span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
