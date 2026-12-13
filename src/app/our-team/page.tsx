import Link from "next/link";
import { ShieldAlert } from "lucide-react";
import { createPageMetadata } from "@/lib/seo";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";

export const metadata = createPageMetadata({
  title: "Our Team | Best Options Advisory",
  description:
    "Discover the verified research, advisory and client communication professionals associated with Best Options Advisory.",
  path: "/our-team",
  noIndex: true,
});

export default function OurTeamPage() {
  return (
    <div className="bg-[#F8F7F2] py-12 lg:py-20">
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6">
        <Breadcrumbs
          items={[
            { name: "Home", path: "/" },
            { name: "Our Team", path: "/our-team" },
          ]}
        />
        <h1 className="font-heading text-3xl font-bold text-[#052E24] sm:text-5xl">
          The People Behind Our Research and Client Communication
        </h1>

        <div className="mt-8 rounded-2xl border border-[#C6A15B] bg-white p-6 sm:p-8">
          <div className="flex items-start gap-3">
            <ShieldAlert
              className="mt-0.5 h-6 w-6 shrink-0 text-[#92703C]"
              aria-hidden="true"
            />
            <div>
              <h2 className="font-heading text-xl font-bold text-[#052E24]">
                Private Preview — Pending Verified Team &amp; Registration Details
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-[#52675B] sm:text-base">
                To maintain strict regulatory accuracy, verified analyst or
                adviser names, registered legal entity details, professional
                qualifications, applicable certifications (such as NISM), and
                approved photographs will be published here only after owner
                confirmation and compliance review.
              </p>
              <div className="mt-5 flex flex-wrap gap-3">
                <Link
                  href="/regulatory-disclosures"
                  className="rounded-lg bg-[#14532D] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#052E24]"
                >
                  View Regulatory Disclosures
                </Link>
                <Link
                  href="/about-us"
                  className="rounded-lg border border-[#D6DDD1] px-4 py-2.5 text-sm font-semibold text-[#052E24] hover:bg-[#F8F7F2]"
                >
                  About Best Options Advisory
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
