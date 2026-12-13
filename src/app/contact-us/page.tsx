import { Lock, MapPin, ShieldCheck } from "lucide-react";
import { siteConfig } from "@/config/site";
import { createPageMetadata } from "@/lib/seo";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { ContactEnquiryForm } from "@/components/forms/ContactEnquiryForm";
import { AccordionFaq } from "@/components/ui/AccordionFaq";

export const metadata = createPageMetadata({
  title: "Contact Best Options Advisory | Dadar, Mumbai",
  description:
    "Submit an enquiry about options advisory services, subscription plans and onboarding requirements with Best Options Advisory in Mumbai.",
  path: "/contact-us",
});

const CONTACT_FAQS = [
  {
    question: "Can clients enquire from outside Mumbai?",
    answer:
      "The intended service coverage is PAN India, subject to approved service availability and applicable onboarding requirements.",
  },
  {
    question: "Does submitting an enquiry confirm a subscription?",
    answer:
      "No. Subscription activation requires completion of the applicable onboarding and service agreement.",
  },
  {
    question: "Should I share brokerage login details?",
    answer:
      "No. Do not share passwords, OTPs or account credentials through the enquiry form.",
  },
];

export default function ContactUsPage() {
  return (
    <div className="bg-[#F8F7F2]">
      <section className="border-b border-[#D6DDD1] bg-white py-12 lg:py-16">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6">
          <Breadcrumbs
            items={[
              { name: "Home", path: "/" },
              { name: "Contact Us", path: "/contact-us" },
            ]}
          />
          <p className="text-xs font-semibold uppercase tracking-wider text-[#92703C]">
            Advisory Enquiries
          </p>
          <h1 className="mt-2 font-heading text-3xl font-bold text-[#052E24] sm:text-5xl">
            Contact Best Options Advisory
          </h1>
          <p className="mt-4 max-w-3xl text-base leading-relaxed text-[#52675B] sm:text-lg">
            Contact us to understand the available options advisory services,
            subscription terms, service delivery process and applicable
            onboarding requirements.
          </p>
        </div>
      </section>

      <section className="py-12 lg:py-16">
        <div className="mx-auto grid max-w-[1280px] grid-cols-1 gap-10 px-4 sm:px-6 lg:grid-cols-12">
          <div className="space-y-6 lg:col-span-5">
            <div className="rounded-2xl border border-[#D6DDD1] bg-white p-6">
              <div className="flex items-start gap-3">
                <MapPin
                  className="mt-0.5 h-5 w-5 shrink-0 text-[#14532D]"
                  aria-hidden="true"
                />
                <div>
                  <h2 className="font-heading text-lg font-bold text-[#052E24]">
                    Mumbai Business Base
                  </h2>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#52675B]">
                    {siteConfig.address.locality}, near{" "}
                    {siteConfig.address.landmark.replace("Near ", "")},{" "}
                    {siteConfig.address.city}, {siteConfig.address.state},{" "}
                    {siteConfig.address.country}.
                  </p>
                  <p className="mt-2 text-xs text-[#92703C]">
                    Complete registered office address and PIN code are pending
                    owner verification before public launch.
                  </p>
                </div>
              </div>
            </div>

            <div className="space-y-3 rounded-2xl border border-[#D6DDD1] bg-white p-6 text-xs leading-relaxed text-[#52675B]">
              <p className="flex items-start gap-2">
                <Lock className="mt-0.5 h-4 w-4 shrink-0 text-[#14532D]" aria-hidden="true" />
                <span>
                  Never enter brokerage passwords, OTPs, PAN, Aadhaar, or bank
                  details into website forms.
                </span>
              </p>
              <p className="flex items-start gap-2">
                <ShieldCheck
                  className="mt-0.5 h-4 w-4 shrink-0 text-[#14532D]"
                  aria-hidden="true"
                />
                <span>
                  {siteConfig.generalRiskWarning}
                </span>
              </p>
            </div>

            <div>
              <h2 className="font-heading text-xl font-bold text-[#052E24]">
                Contact FAQs
              </h2>
              <div className="mt-4">
                <AccordionFaq items={CONTACT_FAQS} defaultOpenIndex={0} />
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <ContactEnquiryForm showEmailAndMessage={true} submitLabel="Send Enquiry" />
          </div>
        </div>
      </section>
    </div>
  );
}
