import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { createPageMetadata } from "@/lib/seo";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { RequestCallbackButton } from "@/components/home/HomeClientActions";

export const metadata = createPageMetadata({
  title: "How Options Advisory Services Work | Client Onboarding",
  description:
    "Understand the enquiry process, service scope, applicable onboarding requirements and subscription terms for options advisory.",
  path: "/how-it-works",
});

const STEPS = [
  {
    step: "Step 01",
    title: "Submit an Enquiry",
    desc: "Provide your name, contact information and the service category you wish to discuss.",
  },
  {
    step: "Step 02",
    title: "Review the Service Scope",
    desc: "Understand the approved research coverage, communication process, limitations and pricing.",
  },
  {
    step: "Step 03",
    title: "Complete Applicable Onboarding",
    desc: "Complete required identity verification, client assessment, agreements and disclosures as applicable.",
  },
  {
    step: "Step 04",
    title: "Confirm Subscription Terms",
    desc: "Review the duration, total payable fees, service inclusions and cancellation conditions.",
  },
  {
    step: "Step 05",
    title: "Receive Approved Services",
    desc: "Begin receiving services only after all applicable regulatory and contractual requirements have been completed.",
  },
];

export default function HowItWorksPage() {
  return (
    <div className="bg-[#F8F7F2]">
      <section className="border-b border-[#D6DDD1] bg-white py-12 lg:py-16">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6">
          <Breadcrumbs
            items={[
              { name: "Home", path: "/" },
              { name: "How It Works", path: "/how-it-works" },
            ]}
          />
          <p className="text-xs font-semibold uppercase tracking-wider text-[#92703C]">
            Client Onboarding
          </p>
          <h1 className="mt-2 font-heading text-3xl font-bold text-[#052E24] sm:text-5xl">
            How Our Advisory Enquiry and Onboarding Process Works
          </h1>
          <p className="mt-4 max-w-3xl text-base leading-relaxed text-[#52675B] sm:text-lg">
            Submitting an enquiry does not automatically create an advisory
            relationship or activate a subscription. Review each stage of the
            onboarding sequence below.
          </p>
        </div>
      </section>

      <section className="py-12 lg:py-16">
        <div className="mx-auto max-w-[1280px] space-y-4 px-4 sm:px-6">
          {STEPS.map((item) => (
            <div
              key={item.step}
              className="flex flex-col gap-2 rounded-2xl border border-[#D6DDD1] bg-white p-6 sm:flex-row sm:items-center sm:gap-8"
            >
              <span className="shrink-0 rounded-lg bg-[#052E24] px-3.5 py-1.5 text-xs font-bold uppercase tracking-wider text-[#C6A15B]">
                {item.step}
              </span>
              <div>
                <h2 className="font-heading text-xl font-bold text-[#052E24]">
                  {item.title}
                </h2>
                <p className="mt-1 text-sm text-[#52675B] sm:text-base">
                  {item.desc}
                </p>
              </div>
            </div>
          ))}

          <div className="pt-6 flex flex-wrap gap-3">
            <RequestCallbackButton
              label="Request a Callback"
              variant="primary"
              trigger="how_it_works_cta"
            />
            <Link
              href="/our-packages"
              className="inline-flex items-center gap-2 rounded-lg border border-[#14532D] bg-white px-6 py-3 text-sm font-semibold text-[#052E24] hover:bg-[#F8F7F2]"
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
