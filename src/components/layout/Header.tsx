"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  ArrowRight,
  BarChart3,
  ChevronDown,
  Menu,
  ShieldCheck,
  TrendingUp,
  X,
} from "lucide-react";
import { siteConfig } from "@/config/site";
import { ADVISORY_SERVICES } from "@/config/services";
import { useEnquiryModal } from "@/components/popups/EnquiryModalContext";

const INDEX_SERVICES = ADVISORY_SERVICES.filter(
  (s) => s.category === "index-options"
);
const SEGMENT_SERVICES = ADVISORY_SERVICES.filter(
  (s) => s.category === "trading-segments"
);

export function Header() {
  const pathname = usePathname();
  const { openModal } = useEnquiryModal();
  const [scrolled, setScrolled] = useState(false);
  const [megaOpenPath, setMegaOpenPath] = useState<string | null>(null);
  const [mobileOpenPath, setMobileOpenPath] = useState<string | null>(null);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const megaContainerRef = useRef<HTMLDivElement | null>(null);
  const mobileCloseBtnRef = useRef<HTMLButtonElement | null>(null);

  const megaOpen = megaOpenPath === pathname;
  const mobileOpen = mobileOpenPath === pathname;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Escape key & outside click handling
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMegaOpenPath(null);
        setMobileOpenPath(null);
      }
    };
    const handleClickOutside = (e: MouseEvent) => {
      if (
        megaContainerRef.current &&
        !megaContainerRef.current.contains(e.target as Node)
      ) {
        setMegaOpenPath(null);
      }
    };
    document.addEventListener("keydown", handleKeyDown);
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = "hidden";
      mobileCloseBtnRef.current?.focus();
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  const navLinkClass = (href: string) => {
    const active = pathname === href;
    return `rounded-md px-2.5 py-2 text-sm font-medium transition-colors ${
      active
        ? "text-[#14532D] bg-[#D6DDD1]/45"
        : "text-[#1F2925] hover:text-[#14532D] hover:bg-[#F8F7F2]"
    }`;
  };

  return (
    <header className="sticky top-0 z-40 w-full">
      {/* Top Microbar — No phone number permitted here */}
      <div className="bg-[#052E24] text-[#F8F7F2]">
        <div className="mx-auto flex max-w-[1280px] items-center justify-between px-4 py-2 text-xs sm:px-6">
          <p className="font-medium tracking-wide text-[#D6DDD1]">
            {siteConfig.microbarText}
          </p>
          <div className="hidden items-center gap-3 sm:flex">
            {siteConfig.isPrivatePreview && (
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[#C6A15B]/45 bg-[#14532D]/60 px-2.5 py-0.5 text-[11px] font-medium text-[#C6A15B]">
                <ShieldCheck className="h-3 w-3" aria-hidden="true" />
                Private Development Preview
              </span>
            )}
            <Link
              href="/regulatory-disclosures"
              className="text-[#D6DDD1] underline-offset-4 hover:text-[#C6A15B] hover:underline"
            >
              Regulatory Disclosures
            </Link>
          </div>
        </div>
      </div>

      {/* Main Sticky Navigation */}
      <div
        className={`border-b border-[#D6DDD1] bg-white/95 backdrop-blur-md transition-shadow duration-200 ${
          scrolled ? "shadow-[0_6px_24px_-12px_rgba(5,46,36,0.18)]" : ""
        }`}
      >
        <div className="mx-auto flex max-w-[1280px] items-center justify-between gap-4 px-4 py-2.5 sm:px-6">
          {/* Brand Logo (uploaded 3:1 PNG preserved cleanly) */}
          <Link
            href="/"
            className="flex shrink-0 items-center focus-visible:rounded-md"
            aria-label="Best Options Advisory Homepage"
          >
            <img
              src={siteConfig.assets.logoLightBg}
              alt="Best Options Advisory"
              width={186}
              height={62}
              className="h-10 w-auto object-contain sm:h-12"
            />
          </Link>

          {/* Desktop Navigation */}
          <nav
            aria-label="Main navigation"
            className="hidden items-center gap-1 lg:flex"
          >
            <Link href="/" className={navLinkClass("/")}>
              Home
            </Link>
            <Link href="/about-us" className={navLinkClass("/about-us")}>
              About Us
            </Link>

            {/* Services Mega Menu */}
            <div
              ref={megaContainerRef}
              className="relative"
              onMouseEnter={() => setMegaOpenPath(pathname)}
              onMouseLeave={() => setMegaOpenPath(null)}
            >
              <button
                type="button"
                aria-expanded={megaOpen}
                aria-haspopup="true"
                onClick={() =>
                  setMegaOpenPath((prev) => (prev === pathname ? null : pathname))
                }
                className={`inline-flex items-center gap-1 rounded-md px-2.5 py-2 text-sm font-medium transition-colors ${
                  pathname.startsWith("/services") ||
                  pathname === "/our-services"
                    ? "bg-[#D6DDD1]/45 text-[#14532D]"
                    : "text-[#1F2925] hover:bg-[#F8F7F2] hover:text-[#14532D]"
                }`}
              >
                <span>Our Services</span>
                <ChevronDown
                  className={`h-4 w-4 transition-transform duration-200 ${
                    megaOpen ? "rotate-180" : ""
                  }`}
                  aria-hidden="true"
                />
              </button>

              {megaOpen && (
                <div className="absolute left-1/2 top-full z-50 w-[640px] -translate-x-1/2 pt-2">
                  <div className="rounded-2xl border border-[#D6DDD1] bg-white p-6 shadow-xl">
                    <div className="grid grid-cols-2 gap-6">
                      <div>
                        <p className="mb-3 flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#92703C]">
                          <BarChart3 className="h-3.5 w-3.5" aria-hidden="true" />
                          Index Options
                        </p>
                        <ul className="space-y-1.5">
                          {INDEX_SERVICES.map((service) => (
                            <li key={service.slug}>
                              <Link
                                href={service.href}
                                className="block rounded-lg p-2 transition-colors hover:bg-[#F8F7F2]"
                              >
                                <div className="text-sm font-semibold text-[#052E24]">
                                  {service.shortTitle}
                                </div>
                                <div className="text-xs text-[#52675B]">
                                  {service.navDescription}
                                </div>
                              </Link>
                            </li>
                          ))}
                        </ul>
                      </div>
                      <div>
                        <p className="mb-3 flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#92703C]">
                          <TrendingUp className="h-3.5 w-3.5" aria-hidden="true" />
                          Trading Segments
                        </p>
                        <ul className="space-y-1.5">
                          {SEGMENT_SERVICES.map((service) => (
                            <li key={service.slug}>
                              <Link
                                href={service.href}
                                className="block rounded-lg p-2 transition-colors hover:bg-[#F8F7F2]"
                              >
                                <div className="text-sm font-semibold text-[#052E24]">
                                  {service.shortTitle}
                                </div>
                                <div className="text-xs text-[#52675B]">
                                  {service.navDescription}
                                </div>
                              </Link>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    <div className="mt-4 flex items-center justify-between border-t border-[#D6DDD1] pt-4">
                      <Link
                        href="/services/options-advisory"
                        className="text-xs font-semibold text-[#14532D] hover:underline"
                      >
                        Options Advisory Overview →
                      </Link>
                      <Link
                        href="/our-services"
                        className="inline-flex items-center gap-1.5 rounded-lg bg-[#F8F7F2] px-3 py-1.5 text-xs font-semibold text-[#052E24] transition-colors hover:bg-[#D6DDD1]/60"
                      >
                        View All Approved Services
                        <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </Link>
                    </div>
                  </div>
                </div>
              )}
            </div>

            <Link href="/our-packages" className={navLinkClass("/our-packages")}>
              Advisory Plans
            </Link>
            <Link href="/blog" className={navLinkClass("/blog")}>
              Market Insights
            </Link>
            <Link href="/service-areas" className={navLinkClass("/service-areas")}>
              Service Areas
            </Link>
            <Link href="/contact-us" className={navLinkClass("/contact-us")}>
              Contact Us
            </Link>
          </nav>

          {/* Desktop CTA + Mobile Hamburger */}
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => openModal({ trigger: "header_cta" })}
              className="hidden items-center gap-2 rounded-lg bg-[#14532D] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#052E24] sm:inline-flex"
            >
              <span>Request a Callback</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>

            <button
              type="button"
              aria-label="Open navigation menu"
              aria-expanded={mobileOpen}
              aria-controls="mobile-nav-drawer"
              onClick={() => setMobileOpenPath(pathname)}
              className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#D6DDD1] text-[#052E24] hover:bg-[#F8F7F2] lg:hidden"
            >
              <Menu className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div
          id="mobile-nav-drawer"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation"
          className="fixed inset-0 z-50 flex lg:hidden"
        >
          <div
            className="fixed inset-0 bg-[#052E24]/50 backdrop-blur-xs"
            onClick={() => setMobileOpenPath(null)}
            aria-hidden="true"
          />
          <div className="relative ml-auto flex h-full w-full max-w-sm flex-col overflow-y-auto bg-white shadow-2xl">
            <div className="flex items-center justify-between border-b border-[#D6DDD1] px-5 py-4">
              <Link
                href="/"
                onClick={() => setMobileOpenPath(null)}
                className="flex items-center"
              >
                <img
                  src={siteConfig.assets.logoLightBg}
                  alt="Best Options Advisory"
                  width={168}
                  height={56}
                  className="h-10 w-auto object-contain"
                />
              </Link>
              <button
                ref={mobileCloseBtnRef}
                type="button"
                aria-label="Close navigation menu"
                onClick={() => setMobileOpenPath(null)}
                className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#D6DDD1] text-[#052E24] hover:bg-[#F8F7F2]"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <nav
              aria-label="Mobile links"
              className="flex flex-1 flex-col gap-1 p-5"
            >
              <Link
                href="/"
                className="rounded-lg px-3 py-2.5 text-base font-medium text-[#052E24] hover:bg-[#F8F7F2]"
              >
                Home
              </Link>
              <Link
                href="/about-us"
                className="rounded-lg px-3 py-2.5 text-base font-medium text-[#052E24] hover:bg-[#F8F7F2]"
              >
                About Us
              </Link>

              {/* Expandable Services */}
              <div>
                <button
                  type="button"
                  aria-expanded={mobileServicesOpen}
                  onClick={() => setMobileServicesOpen((prev) => !prev)}
                  className="flex w-full items-center justify-between rounded-lg px-3 py-2.5 text-base font-medium text-[#052E24] hover:bg-[#F8F7F2]"
                >
                  <span>Our Services</span>
                  <ChevronDown
                    className={`h-4 w-4 transition-transform ${
                      mobileServicesOpen ? "rotate-180" : ""
                    }`}
                    aria-hidden="true"
                  />
                </button>
                {mobileServicesOpen && (
                  <div className="mt-1 space-y-1 border-l-2 border-[#D6DDD1] pl-4 ml-3">
                    <Link
                      href="/our-services"
                      className="block rounded-md px-2.5 py-2 text-sm font-semibold text-[#14532D] hover:bg-[#F8F7F2]"
                    >
                      All Advisory Services
                    </Link>
                    {ADVISORY_SERVICES.map((service) => (
                      <Link
                        key={service.slug}
                        href={service.href}
                        className="block rounded-md px-2.5 py-2 text-sm text-[#1F2925] hover:bg-[#F8F7F2]"
                      >
                        {service.shortTitle}
                      </Link>
                    ))}
                  </div>
                )}
              </div>

              <Link
                href="/our-packages"
                className="rounded-lg px-3 py-2.5 text-base font-medium text-[#052E24] hover:bg-[#F8F7F2]"
              >
                Advisory Plans
              </Link>
              <Link
                href="/blog"
                className="rounded-lg px-3 py-2.5 text-base font-medium text-[#052E24] hover:bg-[#F8F7F2]"
              >
                Market Insights
              </Link>
              <Link
                href="/service-areas"
                className="rounded-lg px-3 py-2.5 text-base font-medium text-[#052E24] hover:bg-[#F8F7F2]"
              >
                Service Areas
              </Link>
              <Link
                href="/contact-us"
                className="rounded-lg px-3 py-2.5 text-base font-medium text-[#052E24] hover:bg-[#F8F7F2]"
              >
                Contact Us
              </Link>

              <div className="mt-6 border-t border-[#D6DDD1] pt-5">
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpenPath(null);
                    openModal({ trigger: "mobile_drawer_cta" });
                  }}
                  className="flex w-full items-center justify-center gap-2 rounded-lg bg-[#14532D] px-4 py-3 text-base font-semibold text-white hover:bg-[#052E24]"
                >
                  <span>Request a Callback</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
                <p className="mt-3 text-center text-xs text-[#52675B]">
                  Options trading involves significant market risk.
                </p>
              </div>
            </nav>
          </div>
        </div>
      )}
    </header>
  );
}
