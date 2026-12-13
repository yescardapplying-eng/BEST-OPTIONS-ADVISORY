export interface AdvisoryPackage {
  id: "silver" | "gold" | "platinum";
  name: string;
  basePriceInr: number;
  formattedPrice: string;
  positioning: string;
  proposedDurationNote: string;
  featureCount: number;
  features: string[];
  ctaLabel: string;
  theme: "silver" | "gold" | "platinum";
}

export interface PackageComparisonRow {
  feature: string;
  silver: string;
  gold: string;
  platinum: string;
}

export const ADVISORY_PACKAGES: AdvisoryPackage[] = [
  {
    id: "silver",
    name: "Silver Plan",
    basePriceInr: 24000,
    formattedPrice: "₹24,000",
    positioning: "Focused Options Research Coverage",
    proposedDurationNote: "Proposed duration subject to final owner & tax confirmation",
    featureCount: 6,
    features: [
      "Approved core index-options research coverage.",
      "Defined research communication format.",
      "Market-context observations.",
      "Relevant scenario and risk information.",
      "Subscription-related support.",
      "Access to applicable service documentation.",
    ],
    ctaLabel: "Enquire About Silver",
    theme: "silver",
  },
  {
    id: "gold",
    name: "Gold Plan",
    basePriceInr: 54000,
    formattedPrice: "₹54,000",
    positioning: "Extended Options Research Coverage",
    proposedDurationNote: "Proposed duration subject to final owner & tax confirmation",
    featureCount: 8,
    features: [
      "Approved core index-options research coverage.",
      "Defined research communication format.",
      "Market-context observations.",
      "Relevant scenario and risk information.",
      "Subscription-related support.",
      "Access to applicable service documentation.",
      "Extended approved index coverage.",
      "Additional periodic market-context summaries.",
    ],
    ctaLabel: "Enquire About Gold",
    theme: "gold",
  },
  {
    id: "platinum",
    name: "Platinum Plan",
    basePriceInr: 98000,
    formattedPrice: "₹98,000",
    positioning: "Comprehensive Options Research Coverage",
    proposedDurationNote: "Proposed duration subject to final owner & tax confirmation",
    featureCount: 10,
    features: [
      "Approved core index-options research coverage.",
      "Defined research communication format.",
      "Market-context observations.",
      "Relevant scenario and risk information.",
      "Subscription-related support.",
      "Access to applicable service documentation.",
      "Extended approved index coverage.",
      "Additional periodic market-context summaries.",
      "Additional approved stock-options research coverage.",
      "Extended service-related communication support.",
    ],
    ctaLabel: "Enquire About Platinum",
    theme: "platinum",
  },
];

export const PACKAGE_COMPARISON_MATRIX: PackageComparisonRow[] = [
  {
    feature: "Base price (subject to tax confirmation)",
    silver: "₹24,000",
    gold: "₹54,000",
    platinum: "₹98,000",
  },
  {
    feature: "Proposed feature count",
    silver: "6",
    gold: "8",
    platinum: "10",
  },
  {
    feature: "Core research coverage",
    silver: "Included",
    gold: "Included",
    platinum: "Included",
  },
  {
    feature: "Research context",
    silver: "Included",
    gold: "Included",
    platinum: "Included",
  },
  {
    feature: "Risk information",
    silver: "Included",
    gold: "Included",
    platinum: "Included",
  },
  {
    feature: "Service documentation",
    silver: "Included",
    gold: "Included",
    platinum: "Included",
  },
  {
    feature: "Extended index coverage",
    silver: "—",
    gold: "Proposed",
    platinum: "Proposed",
  },
  {
    feature: "Periodic market summaries",
    silver: "—",
    gold: "Proposed",
    platinum: "Proposed",
  },
  {
    feature: "Additional stock-options coverage",
    silver: "—",
    gold: "—",
    platinum: "Proposed",
  },
  {
    feature: "Extended support scope",
    silver: "—",
    gold: "—",
    platinum: "Proposed",
  },
];

export const PACKAGE_DISCLOSURE_NOTE =
  "Listed figures are proposed base subscription charges (below ₹1,00,000) subject to owner confirmation, applicable taxes (GST), regulatory fee ceilings, and formal service agreement terms. No paid enrolment is active during private preview.";
