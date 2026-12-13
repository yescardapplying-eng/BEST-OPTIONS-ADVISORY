import Link from "next/link";
import { ArrowRight, CheckCircle2, MapPin, ShieldCheck } from "lucide-react";
import { createPageMetadata } from "@/lib/seo";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { RequestCallbackButton } from "@/components/home/HomeClientActions";

export const metadata = createPageMetadata({
  title: "About Best Options Advisory | Mumbai",
  description:
    "Discover the proposed research philosophy, service approach and business identity behind Best Options Advisory in Mumbai.",
  path: "/about-us",
});

export default function AboutUsPage() {
  return (
    <div className="bg-[#F8F7F2]">
      <section className="border-b border-[#D6DDD1] bg-white py-12 lg:py-16">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6">
          <Breadcrumbs
            items={[
              { name: "Home", path: "/" },
              { name: "About Us", path: "/about-us" },
            ]}
          />
          <p className="text-xs font-semibold uppercase tracking-wider text-[#92703C]">
            About Us
          </p>
          <h1 className="mt-2 font-heading text-3xl font-bold text-[#052E24] sm:text-5xl">
            About Best Options Advisory
          </h1>
          <p className="mt-4 max-w-3xl text-base leading-relaxed text-[#52675B] sm:text-lg">
            An options-focused financial advisory brand based in Mumbai, built
            around the proposed principles of research clarity, structured
            service communication and market-risk awareness.
          </p>
        </div>
      </section>

      <section className="py-12 lg:py-16">
        <div className="mx-auto grid max-w-[1280px] grid-cols-1 gap-8 px-4 sm:px-6 lg:grid-cols-2">
          <div className="rounded-2xl border border-[#D6DDD1] bg-white p-6 sm:p-8">
            <h2 className="font-heading text-2xl font-bold text-[#052E24]">
              Our Identity
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#52675B]">
              Best Options Advisory is intended to provide specialised
              options-market services to eligible clients in India. The proposed
              service scope covers index and stock options, with specific
              inclusions depending on the approved regulatory framework and
              subscription terms.
            </p>
          </div>

          <div className="rounded-2xl border border-[#D6DDD1] bg-white p-6 sm:p-8">
            <h2 className="font-heading text-2xl font-bold text-[#052E24]">
              Our Research Philosophy
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#52675B]">
              Market research involves uncertainty. A research conclusion
              reflects information and assumptions available at a particular
              time and may change as market conditions evolve.
            </p>
          </div>

          <div className="rounded-2xl border border-[#D6DDD1] bg-white p-6 sm:p-8">
            <h2 className="font-heading text-2xl font-bold text-[#052E24]">
              Our Mission
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#52675B]">
              To communicate options-market research clearly, define service
              expectations transparently and encourage informed decisions within
              the applicable regulatory framework.
            </p>
          </div>

          <div className="rounded-2xl border border-[#D6DDD1] bg-white p-6 sm:p-8">
            <h2 className="font-heading text-2xl font-bold text-[#052E24]">
              Our Vision
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#52675B]">
              To develop a professional and responsible options-focused advisory
              brand with transparent service practices and accessible
              communication across India.
            </p>
          </div>
        </div>
      </section>

      <section className="border-y border-[#D6DDD1] bg-white py-12 lg:py-16">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6">
          <h2 className="font-heading text-2xl font-bold text-[#052E24] sm:text-3xl">
            Our Proposed Core Principles
          </h2>
          <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {[
              "Research integrity",
              "Transparent information",
              "Market risk awareness",
              "Responsible communication",
              "Client data protection",
              "Regulatory accountability",
            ].map((principle) => (
              <div
                key={principle}
                className="flex items-center gap-3 rounded-xl border border-[#D6DDD1] bg-[#F8F7F2]/60 p-4"
              >
                <CheckCircle2
                  className="h-5 w-5 shrink-0 text-[#14532D]"
                  aria-hidden="true"
                />
                <span className="font-heading text-base font-semibold text-[#052E24]">
                  {principle}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-12 lg:py-16">
        <div className="mx-auto grid max-w-[1280px] grid-cols-1 gap-8 px-4 sm:px-6 lg:grid-cols-2">
          <div className="rounded-2xl border border-[#D6DDD1] bg-white p-6 sm:p-8">
            <div className="flex items-center gap-2.5 text-[#14532D]">
              <MapPin className="h-5 w-5" aria-hidden="true" />
              <h2 className="font-heading text-xl font-bold text-[#052E24]">
                Our Mumbai Base
              </h2>
            </div>
            <p className="mt-3 text-sm leading-relaxed text-[#52675B] sm:text-base">
              Best Options Advisory is based in Dadar West, Mumbai, Maharashtra,
              with intended online service coverage across India. Complete
              registered office details and PIN code are subject to owner
              verification prior to public launch.
            </p>
          </div>

          <div className="rounded-2xl border border-[#D6DDD1] bg-white p-6 sm:p-8">
            <div className="flex items-center gap-2.5 text-[#14532D]">
              <ShieldCheck className="h-5 w-5" aria-hidden="true" />
              <h2 className="font-heading text-xl font-bold text-[#052E24]">
                Team &amp; Regulatory Information
              </h2>
            </div>
            <p className="mt-3 text-sm leading-relaxed text-[#52675B] sm:text-base">
              Verified analyst/adviser names, professional qualifications,
              certifications, and applicable SEBI registration details will be
              published once regulatory approvals and owner verification are
              completed.
            </p>
            <Link
              href="/regulatory-disclosures"
              className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-[#14532D] hover:underline"
            >
              <span>View Regulatory Disclosures</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      <section className="bg-[#052E24] py-14 text-center text-white">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6">
          <h2 className="font-heading text-2xl font-bold text-white sm:text-3xl">
            Explore Our Advisory Services
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-sm text-[#D6DDD1] sm:text-base">
            Review our index and stock options research categories, risk
            framework, and subscription plans.
          </p>
          <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row">
            <Link
              href="/our-services"
              className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#C6A15B] px-6 py-3 text-sm font-semibold text-[#052E24] hover:bg-[#d4b26f]"
            >
              <span>Explore Advisory Services</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <RequestCallbackButton
              label="Request a Callback"
              variant="secondary"
              trigger="about_cta"
            />
          </div>
        </div>
      </section>
    </div>
  );
}
