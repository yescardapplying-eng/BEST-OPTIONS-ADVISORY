export interface TransparencyPrinciple {
  id: string;
  number: string;
  title: string;
  description: string;
}

export const TRANSPARENCY_PRINCIPLES: TransparencyPrinciple[] = [
  {
    id: "defined-research-scope",
    number: "01",
    title: "Defined Research Scope",
    description:
      "Understand which instruments and market segments are covered before selecting any plan.",
  },
  {
    id: "clear-communication",
    number: "02",
    title: "Clear Communication",
    description:
      "Review the proposed delivery channels, communication format, and service terms upfront.",
  },
  {
    id: "market-risk-awareness",
    number: "03",
    title: "Market Risk Awareness",
    description:
      "Understand that adverse market outcomes and capital losses are possible in derivatives.",
  },
  {
    id: "transparent-pricing",
    number: "04",
    title: "Transparent Pricing",
    description:
      "Review the complete payable subscription amount, applicable taxes, and duration clearly.",
  },
  {
    id: "informed-onboarding",
    number: "05",
    title: "Informed Onboarding",
    description:
      "Complete the applicable documentation, verification, and disclosures before activation.",
  },
  {
    id: "responsible-data-handling",
    number: "06",
    title: "Responsible Data Handling",
    description:
      "Share only information necessary for the service; never share brokerage passwords or OTPs.",
  },
  {
    id: "defined-support-channels",
    number: "07",
    title: "Defined Support Channels",
    description:
      "Know how service enquiries, feedback, and formal grievances are escalated and handled.",
  },
  {
    id: "regulatory-transparency",
    number: "08",
    title: "Regulatory Transparency",
    description:
      "Verify the applicable registration details, legal entity identity, and service permissions.",
  },
];
