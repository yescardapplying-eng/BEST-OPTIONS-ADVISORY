import type { Metadata } from "next";
import { Inter, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { siteConfig } from "@/config/site";
import { getOrganizationJsonLd, getWebSiteJsonLd } from "@/lib/seo";
import { EnquiryModalProvider } from "@/components/popups/EnquiryModalContext";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { LeadEnquiryModal } from "@/components/popups/LeadEnquiryModal";
import { ScrollAnimationObserver } from "@/components/ui/ScrollAnimationObserver";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-plus-jakarta",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.siteUrl),
  title: {
    default: "Options Advisory Services in India | Best Options Advisory",
    template: "%s | Best Options Advisory",
  },
  description:
    "Explore options advisory services, research coverage, subscription plans and market risk considerations. Mumbai-based service with intended PAN India coverage.",
  icons: {
    icon: [
      { url: "/images/brand/best-options-advisory-icon.png", type: "image/png" },
    ],
    shortcut: "/images/brand/best-options-advisory-icon.png",
    apple: "/apple-touch-icon.png",
  },
  robots: siteConfig.isPrivatePreview
    ? { index: false, follow: false }
    : { index: true, follow: true },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const orgJsonLd = getOrganizationJsonLd();
  const webSiteJsonLd = getWebSiteJsonLd();

  return (
    <html
      lang="en-IN"
      className={`${inter.variable} ${plusJakartaSans.variable} h-full antialiased`}
    >
      <body
        suppressHydrationWarning
        className="flex min-h-full flex-col bg-[#F8F7F2] text-[#1F2925]"
      >
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(orgJsonLd) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(webSiteJsonLd) }}
        />
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-[#052E24] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
        >
          Skip to main content
        </a>
        <EnquiryModalProvider>
          <ScrollAnimationObserver />
          <Header />
          <main id="main-content" className="flex-1">
            {children}
          </main>
          <Footer />
          <LeadEnquiryModal />
        </EnquiryModalProvider>
      </body>
    </html>
  );
}
