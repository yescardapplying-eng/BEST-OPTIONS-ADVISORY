import type { LegalSection } from "@/components/legal/LegalPageLayout";

export interface LegalPageSpec {
  slug: string;
  title: string;
  seoTitle: string;
  seoDescription: string;
  eyebrow: string;
  opening: string;
  sections: LegalSection[];
}

export const LEGAL_PAGES: Record<string, LegalPageSpec> = {
  "regulatory-disclosures": {
    slug: "regulatory-disclosures",
    title: "Regulatory Disclosures",
    seoTitle: "Regulatory Disclosures | Best Options Advisory",
    seoDescription:
      "Verified regulatory registration category, legal entity details, supervisory body information and statutory disclosures.",
    eyebrow: "Regulatory Transparency",
    opening:
      "This page is designated for verified legal entity identity, applicable SEBI registration category and number, registered office address, and mandatory regulatory warnings.",
    sections: [
      {
        heading: "Registration & Entity Status",
        paragraphs: [
          "Legal Entity Name: Pending Owner Verification.",
          "Regulatory Category (Research Analyst / Investment Adviser): Pending Regulatory Verification.",
          "SEBI Registration Number: Not yet supplied. No public commercial solicitation or paid advisory enrolment is active in this private preview.",
        ],
      },
      {
        heading: "Registered Base",
        paragraphs: [
          "Stated business base: Near Dadar Railway Station, Dadar West, Mumbai, Maharashtra, India. Complete registered office address and PIN code must be verified prior to publication.",
        ],
      },
      {
        heading: "Supervisory & Regulatory Resources",
        paragraphs: [
          "Market participants can independently verify registered intermediaries on www.sebi.gov.in and lodge regulatory grievances via SEBI SCORES (www.scores.gov.in).",
        ],
      },
      {
        heading: "Mandatory Statutory Warning",
        paragraphs: [
          "Investments in securities and derivatives involve market risk, including possible loss of capital. Registration granted by SEBI and certification from NISM in no way guarantee performance of the intermediary or provide any assurance of returns to investors.",
        ],
      },
    ],
  },
  "investor-charter": {
    slug: "investor-charter",
    title: "Investor Charter",
    seoTitle: "Investor Charter | Best Options Advisory",
    seoDescription:
      "Applicable investor rights, service obligations, and grievance redressal principles under the applicable regulatory framework.",
    eyebrow: "Investor Protection",
    opening:
      "The final Investor Charter will reflect the exact latest prescribed SEBI charter corresponding to the verified regulatory category (Research Analyst or Investment Adviser).",
    sections: [
      {
        heading: "Purpose of the Investor Charter",
        paragraphs: [
          "To inform market participants of their rights, expected service standards, disclosure obligations, and grievance escalation mechanisms when engaging a regulated intermediary.",
        ],
      },
      {
        heading: "Prescribed Charter Adoption",
        paragraphs: [
          "Mandatory regulatory charter text must not be replaced by an improvised summary. Once the applicable SEBI registration category is confirmed, the verbatim prescribed Investor Charter will be published here.",
        ],
      },
    ],
  },
  "investor-complaints": {
    slug: "investor-complaints",
    title: "Investor Complaints",
    seoTitle: "Investor Complaints | Best Options Advisory",
    seoDescription:
      "Verified investor complaint reporting table and disclosure format.",
    eyebrow: "Complaint Reporting",
    opening:
      "This page will display actual, verified investor complaint statistics in the exact format and frequency prescribed by SEBI for the confirmed regulatory category.",
    sections: [
      {
        heading: "Complaint Disclosure Policy",
        paragraphs: [
          "Zero-complaint statistics or historical complaint counts are never fabricated. Monthly and annual complaint tables will be published only from verified operational records once commercial operations commence.",
        ],
      },
    ],
  },
  "grievance-redressal": {
    slug: "grievance-redressal",
    title: "Grievance Redressal",
    seoTitle: "Grievance Redressal | Best Options Advisory",
    seoDescription:
      "Approved grievance escalation process, compliance officer details, and SEBI SCORES escalation channels.",
    eyebrow: "Grievance Escalation",
    opening:
      "This page outlines the escalation structure for client service concerns and formal grievances.",
    sections: [
      {
        heading: "Internal Escalation",
        paragraphs: [
          "Verified Grievance Officer name, official email address, and direct escalation contact details will be published here upon owner and compliance confirmation.",
        ],
      },
      {
        heading: "External Regulatory Escalation",
        paragraphs: [
          "If a complaint is not resolved satisfactorily within prescribed regulatory timelines, investors may escalate through SEBI SCORES (https://www.scores.gov.in/) or the Online Dispute Resolution (SMART ODR) portal as applicable.",
        ],
      },
    ],
  },
  "conflict-of-interest": {
    slug: "conflict-of-interest",
    title: "Conflict of Interest",
    seoTitle: "Conflict of Interest Disclosure | Best Options Advisory",
    seoDescription:
      "Applicable disclosures regarding potential conflicts of interest, analyst holdings, and research independence.",
    eyebrow: "Research Governance",
    opening:
      "Transparency regarding actual or potential conflicts of interest is essential to responsible research and advisory communication.",
    sections: [
      {
        heading: "Scope of Disclosures",
        paragraphs: [
          "Actual disclosures regarding entity or analyst financial interests, compensation structures, and third-party relationships will be published here in accordance with the verified SEBI registration category.",
        ],
      },
    ],
  },
  "risk-disclosure": {
    slug: "risk-disclosure",
    title: "Risk Disclosure",
    seoTitle: "Risk Disclosure | Best Options Advisory",
    seoDescription:
      "Material risks associated with options and derivatives trading, including capital loss, leverage, volatility, and execution uncertainty.",
    eyebrow: "Material Risk Disclosure",
    opening:
      "Options and other derivatives involve significant market risk. Market participants may experience substantial financial losses, including loss of the entire premium and, for certain positions, additional obligations.",
    sections: [
      {
        heading: "Key Derivatives Risks",
        bullets: [
          "Capital Loss: Purchased options can expire worthless, resulting in 100% loss of premium paid.",
          "Leverage & Margin Risk: Written or short option positions can incur losses far exceeding initial margin deposits.",
          "Time Decay (Theta): Remaining contract life steadily erodes option time value.",
          "Implied Volatility Risk: Changes in volatility expectations can reduce premiums even when underlying direction appears favourable.",
          "Liquidity & Slippage: Wide bid-ask spreads and rapid market swings can cause actual execution prices to differ from intended levels.",
          "Overnight & Gap Risk: Developments outside market hours can trigger sharp opening gaps.",
        ],
        paragraphs: [
          "Research and advisory services do not eliminate market uncertainty or guarantee profitable outcomes.",
        ],
      },
    ],
  },
  "privacy-policy": {
    slug: "privacy-policy",
    title: "Privacy Policy",
    seoTitle: "Privacy Policy | Best Options Advisory",
    seoDescription:
      "How personal information submitted through Best Options Advisory enquiry channels is collected, used, and protected.",
    eyebrow: "Data Protection",
    opening:
      "This Privacy Policy explains the handling of personal information submitted through the Best Options Advisory website and related enquiry channels.",
    sections: [
      {
        heading: "Information Collected",
        paragraphs: [
          "Website enquiry forms collect only the details you voluntarily provide: full name, Indian mobile number, optional email address, state/union territory, city/locality, interested service, optional package preference, and optional message.",
          "We do not request PAN, Aadhaar, OTPs, brokerage passwords, or bank account credentials through website enquiry forms.",
        ],
      },
      {
        heading: "Purpose of Collection & Consent",
        paragraphs: [
          "Submitted information is used solely to respond to your advisory enquiry, explain service scope and onboarding requirements, and maintain consent records.",
        ],
      },
      {
        heading: "Data Security, Retention & Rights",
        paragraphs: [
          "Details regarding third-party hosting/database providers (such as Render), retention schedules, and data correction/deletion requests will be finalised with the verified legal entity prior to public launch.",
        ],
      },
    ],
  },
  "terms-and-conditions": {
    slug: "terms-and-conditions",
    title: "Terms and Conditions",
    seoTitle: "Terms and Conditions | Best Options Advisory",
    seoDescription:
      "Website usage terms and overview of contractual subscription conditions for Best Options Advisory.",
    eyebrow: "Website & Service Terms",
    opening:
      "These terms govern the use of the website and, where applicable, must be read together with the approved advisory or research service agreement.",
    sections: [
      {
        heading: "Eligibility & Regulatory Scope",
        paragraphs: [
          "Access to paid advisory or research services is subject to completion of applicable KYC, client onboarding, suitability assessment (where required), and formal agreement acceptance.",
          "Submitting an enquiry on this website does not create an advisory relationship.",
        ],
      },
      {
        heading: "Fees, Taxes & Limitations",
        paragraphs: [
          "Proposed subscription fees (Silver ₹24,000, Gold ₹54,000, Platinum ₹98,000) are subject to applicable taxes, regulatory fee ceilings, and final owner confirmation. Research does not guarantee financial outcomes.",
        ],
      },
    ],
  },
  "refund-and-cancellation": {
    slug: "refund-and-cancellation",
    title: "Refund and Cancellation Policy",
    seoTitle: "Refund and Cancellation Policy | Best Options Advisory",
    seoDescription:
      "Verified cancellation and refund rules governing advisory subscriptions.",
    eyebrow: "Subscription Policy",
    opening:
      "Subscription cancellation and refund requests are governed by the approved service agreement and applicable regulatory requirements.",
    sections: [
      {
        heading: "Cancellation & Refund Framework",
        paragraphs: [
          "Exact cancellation procedures, pro-rata calculation rules (where applicable under SEBI regulations), processing timelines, and escalation channels will be finalised after regulatory and legal review prior to commercial launch.",
        ],
      },
    ],
  },
  "service-delivery-policy": {
    slug: "service-delivery-policy",
    title: "Service Delivery Policy",
    seoTitle: "Service Delivery Policy | Best Options Advisory",
    seoDescription:
      "Approved service delivery channels, activation conditions, and support scope.",
    eyebrow: "Service Operations",
    opening:
      "Service delivery is subject to the approved subscription terms, research coverage and applicable regulatory requirements.",
    sections: [
      {
        heading: "Activation & Delivery Channels",
        paragraphs: [
          "Services are activated only after mandatory onboarding, KYC, and agreement execution are complete. Approved delivery channels and support hours will be confirmed in the final client agreement.",
        ],
      },
    ],
  },
  "cookie-policy": {
    slug: "cookie-policy",
    title: "Cookie Policy",
    seoTitle: "Cookie Policy | Best Options Advisory",
    seoDescription:
      "Information on browser storage, cookies, and consent-aware analytics on Best Options Advisory.",
    eyebrow: "Website Technologies",
    opening:
      "This Cookie Policy explains how Best Options Advisory uses essential browser storage and consent-aware analytics.",
    sections: [
      {
        heading: "Essential Storage & Preferences",
        paragraphs: [
          "The website uses local browser storage (localStorage / sessionStorage) to remember popup dismissal preferences so that enquiry prompts do not repeatedly interrupt your browsing.",
        ],
      },
      {
        heading: "Analytics",
        paragraphs: [
          "Where consent-aware analytics (such as Google Analytics 4) is enabled in production, only non-personally-identifiable interaction events are recorded.",
        ],
      },
    ],
  },
  disclaimer: {
    slug: "disclaimer",
    title: "Disclaimer",
    seoTitle: "Disclaimer | Best Options Advisory",
    seoDescription:
      "Website information limitations, research disclaimers, and derivatives risk notice.",
    eyebrow: "General Disclaimer",
    opening:
      "Information on this website must be understood within the scope of the applicable regulatory permissions and service terms. Research does not guarantee financial outcomes.",
    sections: [
      {
        heading: "No Guarantee of Returns",
        paragraphs: [
          "Options and derivatives trading involve substantial risk of loss. Nothing on this website constitutes a promise or guarantee of assured returns, fixed profits, or capital protection.",
        ],
      },
    ],
  },
  "copyright-policy": {
    slug: "copyright-policy",
    title: "Copyright Policy",
    seoTitle: "Copyright Policy | Best Options Advisory",
    seoDescription:
      "Content ownership and permitted usage terms for Best Options Advisory.",
    eyebrow: "Intellectual Property",
    opening:
      "Original editorial content, Market Insights articles, visual illustrations, and brand assets on this website are proprietary to Best Options Advisory (pending verified legal entity confirmation).",
    sections: [
      {
        heading: "Permitted Use",
        paragraphs: [
          "Visitors may view and reference website pages for personal, non-commercial evaluation. Unauthorised reproduction, redistribution, or commercial scraping is prohibited.",
        ],
      },
    ],
  },
};
