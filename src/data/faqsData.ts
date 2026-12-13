export interface FaqItem {
  question: string;
  answer: string;
}

export interface FaqCategory {
  id: string;
  title: string;
  items: FaqItem[];
}

export const FAQ_CATEGORIES: FaqCategory[] = [
  {
    id: "advisory-services",
    title: "Advisory Services",
    items: [
      {
        question: "What is an options advisory service?",
        answer:
          "An options advisory or research service provides information concerning options-market instruments within its approved regulatory and service scope.",
      },
      {
        question: "Which options segments may be covered?",
        answer:
          "Proposed service categories include Nifty, Bank Nifty, Sensex, stock options, intraday and positional options research. The final coverage depends on the approved service terms.",
      },
      {
        question: "Is Best Options Advisory an educational institute?",
        answer:
          "No. The intended business positioning is options advisory and related market research, not a stock market training or course platform.",
      },
      {
        question: "Are research recommendations personalised?",
        answer:
          "This depends on the verified registration category and service agreement. General research and personalised investment advice are not interchangeable.",
      },
    ],
  },
  {
    id: "pricing",
    title: "Pricing & Subscription Plans",
    items: [
      {
        question: "What are the proposed subscription prices?",
        answer:
          "The specified base prices are ₹24,000 for Silver, ₹54,000 for Gold and ₹98,000 for Platinum, subject to approved tax treatment and subscription terms.",
      },
      {
        question: "Does a higher subscription fee guarantee higher returns?",
        answer:
          "No. Subscription prices relate to service scope and do not guarantee investment performance.",
      },
      {
        question: "Are subscription charges refundable?",
        answer:
          "Refund eligibility depends on the approved service agreement, applicable regulatory requirements and published cancellation policy.",
      },
      {
        question: "Is trading capital included in the subscription fee?",
        answer:
          "No. Subscription charges should be clearly distinguished from any funds used for market transactions.",
      },
    ],
  },
  {
    id: "market-risk",
    title: "Market Risk",
    items: [
      {
        question: "Are options trading recommendations risk-free?",
        answer: "No. Options trading involves significant financial risk.",
      },
      {
        question: "Can I lose my entire options premium?",
        answer: "Yes. A purchased option may expire worthless.",
      },
      {
        question: "Does a stop-loss guarantee the actual exit price?",
        answer:
          "No. Execution may differ due to price gaps, slippage and liquidity conditions.",
      },
      {
        question: "Does advisory eliminate investment risk?",
        answer:
          "No. Research and advisory services cannot eliminate market uncertainty.",
      },
    ],
  },
  {
    id: "availability-onboarding",
    title: "Availability & Onboarding",
    items: [
      {
        question: "Can clients outside Mumbai submit enquiries?",
        answer:
          "The intended service coverage is PAN India, subject to approved availability and applicable onboarding requirements.",
      },
      {
        question: "Where is the business based?",
        answer:
          "Dadar West, Mumbai, Maharashtra. Complete registered office information must be verified before publication.",
      },
      {
        question: "How can I enquire about a subscription?",
        answer: "Use the enquiry popup or Contact Us form.",
      },
      {
        question: "Does submitting an enquiry activate a subscription?",
        answer:
          "No. Subscription activation requires completion of applicable onboarding and contractual requirements.",
      },
    ],
  },
  {
    id: "privacy-regulation",
    title: "Privacy & Regulation",
    items: [
      {
        question: "Should I share my brokerage password or OTP?",
        answer:
          "No. Do not share passwords, OTPs or trading-account credentials through website forms.",
      },
      {
        question: "How can I verify regulatory registration?",
        answer:
          "Review the verified legal name and registration information and independently check the appropriate official regulatory resources.",
      },
      {
        question: "Where can I find risk disclosures?",
        answer:
          "The Risk Disclosure and Regulatory Disclosures pages contain the applicable information.",
      },
    ],
  },
];

export const HOMEPAGE_FAQS: FaqItem[] = [
  FAQ_CATEGORIES[0].items[0],
  FAQ_CATEGORIES[0].items[1],
  FAQ_CATEGORIES[0].items[2],
  FAQ_CATEGORIES[1].items[0],
  FAQ_CATEGORIES[1].items[1],
  FAQ_CATEGORIES[2].items[0],
  FAQ_CATEGORIES[3].items[0],
  FAQ_CATEGORIES[4].items[0],
];
