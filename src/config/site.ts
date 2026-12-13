export const siteConfig = {
  brandName: "Best Options Advisory",
  shortName: "BOA",
  industry: "Financial Services",
  category: "Stock Market Options Advisory",
  positioning: "100% Advisory",
  language: "en-IN",
  market: "India",
  serviceCoverage: "PAN India (subject to approved service availability)",

  // Confirmed production domain should be set via NEXT_PUBLIC_SITE_URL
  siteUrl: (
    process.env.NEXT_PUBLIC_SITE_URL || "https://bestoptionsadvisory.in"
  ).replace(/\/$/, ""),

  // Regulatory & Publication Gate
  // Keep isPrivatePreview = true until SEBI registration, brand approval, and compliance review are complete.
  isPrivatePreview: process.env.NEXT_PUBLIC_PREVIEW_MODE !== "false",
  isPublicCommercialEnabled: false,
  legalEntityName: "Pending Owner Verification",
  sebiCategory: "Pending Regulatory Verification (RA / IA)",
  sebiRegistrationNumber: null as string | null,
  complianceOfficerName: null as string | null,
  grievanceEmail: null as string | null,

  // Business Location (Dadar West, Mumbai)
  address: {
    landmark: "Near Dadar Railway Station",
    locality: "Dadar West",
    city: "Mumbai",
    state: "Maharashtra",
    country: "India",
    pinCode: "400028", // Provisional — verify before publication
    pinCodeVerified: false,
    shortDisplay: "Near Dadar Railway Station, Dadar West, Mumbai, Maharashtra, India",
  },

  // IMPORTANT: Display ONLY in the global footer unless regulatory rules mandate otherwise.
  footerPhoneDisplay: "+91 86553 64474",
  footerPhoneHref: "tel:+918655364474",

  // Top Microbar Copy
  microbarText: "Options Market Research & Advisory | Mumbai Based | PAN India Coverage",

  // Brand Assets
  assets: {
    logoLightBg: "/images/brand/best-options-advisory-logo.svg",
    logoDarkBg: "/images/brand/best-options-advisory-logo-light.svg",
    icon: "/images/brand/best-options-advisory-icon.svg",
    ogImage: "/images/brand/og-default.svg",
  },

  // Statutory & General Risk Copy
  generalRiskWarning:
    "Investments in securities and derivatives involve market risk, including possible loss of capital. Options trading may result in substantial financial losses. No recommendation can guarantee a particular outcome.",

  derivativesRiskNotice:
    "Derivatives can expose market participants to substantial financial losses. Options premiums may decline rapidly, and certain positions may involve losses beyond the initial premium. Research and advisory services do not remove these risks or guarantee financial outcomes.",

  // Form & Popup Behaviour
  popup: {
    autoOpenDelayMs: 25000,
    dismissSuppressionHours: 24,
    excludedRoutes: [
      "/privacy-policy",
      "/terms-and-conditions",
      "/refund-and-cancellation",
      "/service-delivery-policy",
      "/cookie-policy",
      "/disclaimer",
      "/copyright-policy",
      "/regulatory-disclosures",
      "/investor-charter",
      "/investor-complaints",
      "/grievance-redressal",
      "/conflict-of-interest",
      "/risk-disclosure",
      "/thank-you",
    ],
  },
} as const;

export type SiteConfig = typeof siteConfig;
