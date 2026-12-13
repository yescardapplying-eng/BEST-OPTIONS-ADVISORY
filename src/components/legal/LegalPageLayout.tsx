import Link from "next/link";
import { ShieldAlert } from "lucide-react";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { siteConfig } from "@/config/site";

export interface LegalSection {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
}

interface LegalPageLayoutProps {
  title: string;
  path: string;
  eyebrow?: string;
  opening: string;
  sections: LegalSection[];
  complianceNotice?: string;
}

export function LegalPageLayout({
  title,
  path,
  eyebrow = "Legal & Compliance",
  opening,
  sections,
  complianceNotice = "Drafting foundation for private preview only. Final legal and regulatory text must be reviewed and approved by qualified compliance counsel prior to commercial publication.",
}: LegalPageLayoutProps) {
  return (
    <div className="bg-[#F8F7F2]">
      <section className="border-b border-[#D6DDD1] bg-white py-10 lg:py-14">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6">
          <Breadcrumbs
            items={[
              { name: "Home", path: "/" },
              { name: title, path },
            ]}
          />
          <p className="text-xs font-semibold uppercase tracking-wider text-[#92703C]">
            {eyebrow}
          </p>
          <h1 className="mt-2 font-heading text-3xl font-bold text-[#052E24] sm:text-4xl">
            {title}
          </h1>
          <p className="mt-4 max-w-3xl text-base leading-relaxed text-[#52675B]">
            {opening}
          </p>
        </div>
      </section>

      <section className="py-10 lg:py-14">
        <div className="mx-auto max-w-4xl space-y-6 px-4 sm:px-6">
          <div className="flex items-start gap-3 rounded-xl border border-[#C6A15B] bg-white p-4 text-xs leading-relaxed text-[#052E24]">
            <ShieldAlert
              className="mt-0.5 h-4 w-4 shrink-0 text-[#92703C]"
              aria-hidden="true"
            />
            <span>{complianceNotice}</span>
          </div>

          <div className="space-y-8 rounded-2xl border border-[#D6DDD1] bg-white p-6 sm:p-8">
            {sections.map((sec) => (
              <section key={sec.heading}>
                <h2 className="font-heading text-xl font-bold text-[#052E24]">
                  {sec.heading}
                </h2>
                <div className="mt-2.5 space-y-2.5 text-sm leading-relaxed text-[#52675B] sm:text-base">
                  {sec.paragraphs.map((p) => (
                    <p key={p}>{p}</p>
                  ))}
                </div>
                {sec.bullets && (
                  <ul className="mt-3 list-disc space-y-1.5 pl-5 text-sm text-[#1F2925]">
                    {sec.bullets.map((b) => (
                      <li key={b}>{b}</li>
                    ))}
                  </ul>
                )}
              </section>
            ))}

            <div className="border-t border-[#D6DDD1] pt-5 text-xs text-[#52675B]">
              <p>{siteConfig.generalRiskWarning}</p>
              <div className="mt-3 flex flex-wrap gap-4 font-semibold text-[#14532D]">
                <Link href="/regulatory-disclosures" className="hover:underline">
                  Regulatory Disclosures
                </Link>
                <Link href="/risk-disclosure" className="hover:underline">
                  Risk Disclosure
                </Link>
                <Link href="/grievance-redressal" className="hover:underline">
                  Grievance Redressal
                </Link>
                <Link href="/contact-us" className="hover:underline">
                  Contact Us
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
