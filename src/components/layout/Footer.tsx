"use client";

import Link from "next/link";
import { MapPin, Phone } from "lucide-react";
import { siteConfig } from "@/config/site";
import { trackEvent } from "@/lib/analytics";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#052E24] text-[#F8F7F2]">
      <div className="mx-auto max-w-[1280px] px-4 py-14 sm:px-6 lg:py-16">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-6">
          {/* Column 01 — Brand Identity */}
          <div className="lg:col-span-1">
            <Link
              href="/"
              className="inline-flex items-center rounded-xl bg-white px-3 py-2 shadow-sm focus-visible:rounded-xl"
              aria-label="Best Options Advisory Homepage"
            >
              <img
                src={siteConfig.assets.logoDarkBg}
                alt="Best Options Advisory"
                width={176}
                height={58}
                className="h-10 w-auto object-contain"
              />
            </Link>
            <p className="mt-4 text-sm leading-relaxed text-[#D6DDD1]">
              Options-focused market research and advisory services, based in
              Mumbai with intended PAN India coverage.
            </p>
            <p className="mt-3 rounded-lg border border-[#C6A15B]/35 bg-[#14532D]/40 px-3 py-2 text-xs text-[#D6DDD1]">
              {siteConfig.isPrivatePreview
                ? "Private Preview Build — Regulatory registration, legal entity & brand approval pending verification."
                : `Legal Entity: ${siteConfig.legalEntityName}`}
            </p>
          </div>

          {/* Column 02 — Quick Links */}
          <div>
            <h2 className="font-heading text-sm font-semibold uppercase tracking-wider text-[#C6A15B]">
              Quick Links
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm text-[#D6DDD1]">
              <li>
                <Link href="/" className="hover:text-white hover:underline">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/about-us" className="hover:text-white hover:underline">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/our-services" className="hover:text-white hover:underline">
                  Our Services
                </Link>
              </li>
              <li>
                <Link href="/our-packages" className="hover:text-white hover:underline">
                  Advisory Plans
                </Link>
              </li>
              <li>
                <Link href="/how-it-works" className="hover:text-white hover:underline">
                  How It Works
                </Link>
              </li>
              <li>
                <Link href="/blog" className="hover:text-white hover:underline">
                  Market Insights
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 03 — Our Services */}
          <div>
            <h2 className="font-heading text-sm font-semibold uppercase tracking-wider text-[#C6A15B]">
              Our Services
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm text-[#D6DDD1]">
              <li>
                <Link
                  href="/services/nifty-options-advisory"
                  className="hover:text-white hover:underline"
                >
                  Nifty Options Advisory
                </Link>
              </li>
              <li>
                <Link
                  href="/services/bank-nifty-options-advisory"
                  className="hover:text-white hover:underline"
                >
                  Bank Nifty Options Advisory
                </Link>
              </li>
              <li>
                <Link
                  href="/services/sensex-options-advisory"
                  className="hover:text-white hover:underline"
                >
                  Sensex Options Advisory
                </Link>
              </li>
              <li>
                <Link
                  href="/services/stock-options-advisory"
                  className="hover:text-white hover:underline"
                >
                  Stock Options Advisory
                </Link>
              </li>
              <li>
                <Link
                  href="/services/intraday-options-advisory"
                  className="hover:text-white hover:underline"
                >
                  Intraday Options Advisory
                </Link>
              </li>
              <li>
                <Link
                  href="/services/positional-options-advisory"
                  className="hover:text-white hover:underline"
                >
                  Positional Options Advisory
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 04 — Client Resources */}
          <div>
            <h2 className="font-heading text-sm font-semibold uppercase tracking-wider text-[#C6A15B]">
              Client Resources
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm text-[#D6DDD1]">
              <li>
                <Link
                  href="/research-methodology"
                  className="hover:text-white hover:underline"
                >
                  Research Methodology
                </Link>
              </li>
              <li>
                <Link
                  href="/risk-management"
                  className="hover:text-white hover:underline"
                >
                  Risk Management
                </Link>
              </li>
              <li>
                <Link href="/faqs" className="hover:text-white hover:underline">
                  FAQs
                </Link>
              </li>
              <li>
                <Link
                  href="/service-areas"
                  className="hover:text-white hover:underline"
                >
                  Service Areas
                </Link>
              </li>
              <li>
                <Link href="/contact-us" className="hover:text-white hover:underline">
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 05 — Legal and Compliance */}
          <div>
            <h2 className="font-heading text-sm font-semibold uppercase tracking-wider text-[#C6A15B]">
              Legal &amp; Compliance
            </h2>
            <ul className="mt-4 space-y-2 text-sm text-[#D6DDD1]">
              <li>
                <Link
                  href="/regulatory-disclosures"
                  className="hover:text-white hover:underline"
                >
                  Regulatory Disclosures
                </Link>
              </li>
              <li>
                <Link
                  href="/investor-charter"
                  className="hover:text-white hover:underline"
                >
                  Investor Charter
                </Link>
              </li>
              <li>
                <Link
                  href="/investor-complaints"
                  className="hover:text-white hover:underline"
                >
                  Investor Complaints
                </Link>
              </li>
              <li>
                <Link
                  href="/grievance-redressal"
                  className="hover:text-white hover:underline"
                >
                  Grievance Redressal
                </Link>
              </li>
              <li>
                <Link
                  href="/risk-disclosure"
                  className="hover:text-white hover:underline"
                >
                  Risk Disclosure
                </Link>
              </li>
              <li>
                <Link
                  href="/privacy-policy"
                  className="hover:text-white hover:underline"
                >
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link
                  href="/terms-and-conditions"
                  className="hover:text-white hover:underline"
                >
                  Terms and Conditions
                </Link>
              </li>
              <li>
                <Link
                  href="/refund-and-cancellation"
                  className="hover:text-white hover:underline"
                >
                  Refund and Cancellation
                </Link>
              </li>
              <li>
                <Link href="/disclaimer" className="hover:text-white hover:underline">
                  Disclaimer
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 06 — Business Contact (Phone number exclusively here) */}
          <div>
            <h2 className="font-heading text-sm font-semibold uppercase tracking-wider text-[#C6A15B]">
              Business Contact
            </h2>
            <div className="mt-4 space-y-3 text-sm text-[#D6DDD1]">
              <p className="font-semibold text-white">{siteConfig.brandName}</p>
              <div className="flex items-start gap-2.5">
                <MapPin
                  className="mt-0.5 h-4 w-4 shrink-0 text-[#C6A15B]"
                  aria-hidden="true"
                />
                <address className="not-italic leading-relaxed">
                  {siteConfig.address.landmark},
                  <br />
                  {siteConfig.address.locality}, {siteConfig.address.city},
                  <br />
                  {siteConfig.address.state}, {siteConfig.address.country}.
                </address>
              </div>
              <div className="flex items-center gap-2.5 pt-1">
                <Phone
                  className="h-4 w-4 shrink-0 text-[#C6A15B]"
                  aria-hidden="true"
                />
                <a
                  href={siteConfig.footerPhoneHref}
                  onClick={() =>
                    trackEvent("footer_phone_click", { page_type: "footer" })
                  }
                  className="font-medium text-white hover:text-[#C6A15B] hover:underline"
                >
                  {siteConfig.footerPhoneDisplay}
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Statutory Risk Warning & Bottom Bar */}
        <div className="mt-12 border-t border-[#14532D] pt-8">
          <p className="text-xs leading-relaxed text-[#D6DDD1]">
            <strong className="text-[#C6A15B]">Risk Warning:</strong>{" "}
            {siteConfig.generalRiskWarning}
          </p>

          <div className="mt-6 flex flex-col items-start justify-between gap-4 border-t border-[#14532D]/70 pt-6 text-xs text-[#D6DDD1] sm:flex-row sm:items-center">
            <p>
              &copy; {currentYear} {siteConfig.brandName}. All rights reserved.
            </p>
            <div className="flex flex-wrap items-center gap-4">
              <Link
                href="/privacy-policy"
                className="hover:text-white hover:underline"
              >
                Privacy Policy
              </Link>
              <Link
                href="/cookie-policy"
                className="hover:text-white hover:underline"
              >
                Cookie Policy
              </Link>
              <Link
                href="/copyright-policy"
                className="hover:text-white hover:underline"
              >
                Copyright Policy
              </Link>
              <Link
                href="/conflict-of-interest"
                className="hover:text-white hover:underline"
              >
                Conflict of Interest
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
