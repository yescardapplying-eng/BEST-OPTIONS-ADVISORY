import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { FAQ_CATEGORIES } from "@/data/faqsData";
import { createPageMetadata } from "@/lib/seo";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { AccordionFaq } from "@/components/ui/AccordionFaq";
import { RequestCallbackButton } from "@/components/home/HomeClientActions";

export const metadata = createPageMetadata({
  title: "Options Advisory FAQs | Services, Pricing & Risks",
  description:
    "Find answers to common questions about options advisory services, subscription fees, research delivery, onboarding and market risks.",
  path: "/faqs",
});

export default function FaqsPage() {
  return (
    <div className="bg-[#F8F7F2]">
      <section className="border-b border-[#D6DDD1] bg-white py-12 lg:py-16">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6">
          <Breadcrumbs
            items={[
              { name: "Home", path: "/" },
              { name: "FAQs", path: "/faqs" },
            ]}
          />
          <p className="text-xs font-semibold uppercase tracking-wider text-[#92703C]">
            Frequently Asked Questions
          </p>
          <h1 className="mt-2 font-heading text-3xl font-bold text-[#052E24] sm:text-5xl">
            Frequently Asked Questions About Options Advisory
          </h1>
          <p className="mt-4 max-w-3xl text-base leading-relaxed text-[#52675B] sm:text-lg">
            Review clear, factual answers about our advisory positioning,
            subscription pricing, market risks, PAN India availability, and
            regulatory verification.
          </p>
        </div>
      </section>

      <section className="py-12 lg:py-16">
        <div className="mx-auto max-w-[1280px] space-y-12 px-4 sm:px-6">
          {FAQ_CATEGORIES.map((category) => (
            <div key={category.id} id={category.id}>
              <h2 className="font-heading text-2xl font-bold text-[#052E24]">
                {category.title}
              </h2>
              <div className="mt-4 max-w-4xl">
                <AccordionFaq items={category.items} defaultOpenIndex={null} />
              </div>
            </div>
          ))}

          <div className="rounded-2xl border border-[#D6DDD1] bg-white p-6 sm:p-8">
            <h2 className="font-heading text-xl font-bold text-[#052E24]">
              Have a Specific Question?
            </h2>
            <p className="mt-2 text-sm text-[#52675B]">
              Submit an enquiry or review our Regulatory Disclosures before
              proceeding.
            </p>
            <div className="mt-5 flex flex-wrap gap-3">
              <RequestCallbackButton
                label="Request a Callback"
                variant="primary"
                trigger="faqs_cta"
              />
              <Link
                href="/regulatory-disclosures"
                className="inline-flex items-center gap-1.5 rounded-lg border border-[#14532D] px-5 py-3 text-sm font-semibold text-[#052E24] hover:bg-[#F8F7F2]"
              >
                <span>Regulatory Disclosures</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
