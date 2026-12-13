export interface AdvisoryServiceSpec {
  id: string;
  slug: string;
  href: string;
  shortTitle: string;
  navDescription: string;
  category: "index-options" | "trading-segments" | "core";
  h1: string;
  seoTitle: string;
  seoDescription: string;
  cardSummary: string;
  introduction: string;
  segmentOverview: string;
  researchFocus: string[];
  inclusions: string[];
  limitations: string[];
  riskConsiderations: string[];
  howItWorksSteps: string[];
  faqs: Array<{ question: string; answer: string }>;
  relatedSlugs: string[];
}

export const ADVISORY_SERVICES: AdvisoryServiceSpec[] = [
  {
    id: "options-advisory",
    slug: "options-advisory",
    href: "/services/options-advisory",
    shortTitle: "Options Advisory",
    navDescription: "Comprehensive overview of options-market research scope and risk structure.",
    category: "core",
    h1: "Options Advisory Services in India",
    seoTitle: "Options Trading Advisory Services in India",
    seoDescription:
      "Understand the scope, research approach, service limitations and subscription considerations for options advisory services in India.",
    cardSummary:
      "Structured research coverage across approved index and stock options segments with transparent risk communication.",
    introduction:
      "Options advisory services involve research and communication concerning derivatives contracts. Their usefulness depends on the quality, scope and limitations of the information provided. Best Options Advisory intends to offer a specialised service model covering approved options-market segments.",
    segmentOverview:
      "Options contracts derive their value from underlying equities or indices while remaining sensitive to implied volatility, time remaining to expiry, interest-rate expectations, and contract liquidity. Evaluating options requires examining these interacting variables rather than relying on directional price views alone.",
    researchFocus: [
      "Underlying market context and broader price structure",
      "Contract characteristics including strike selection and expiry horizon",
      "Implied volatility and premium sensitivity",
      "Bid-ask spreads and contract liquidity",
      "Documented scenario evaluation and invalidation conditions",
    ],
    inclusions: [
      "Access to approved research categories defined by the selected subscription tier",
      "Structured research notes outlining context and key risk factors",
      "Clearly communicated service scope and delivery channels",
      "Access to standard regulatory disclosures and onboarding documentation",
    ],
    limitations: [
      "Recommendations do not guarantee profits or protect against capital loss",
      "Service scope is restricted to the verified regulatory registration and subscription agreement",
      "Execution outcomes depend on client broker systems, market liquidity, and order timing",
    ],
    riskConsiderations: [
      "Time decay (theta) can erode option premiums even when the underlying asset remains stable",
      "Leverage in derivatives can amplify both favourable and adverse price movements",
      "Execution differences, slippage, and price gaps may cause actual losses beyond intended levels",
      "Changing market conditions can invalidate prior research assumptions rapidly",
    ],
    howItWorksSteps: [
      "Review approved options segments and select a suitable subscription tier",
      "Complete applicable KYC, onboarding, and agreement acceptance",
      "Receive documented research communications through approved channels",
      "Evaluate each scenario alongside its stated assumptions and risk disclosures",
    ],
    faqs: [
      {
        question: "Are options recommendations risk-free?",
        answer:
          "No. Options involve significant market risk, and research cannot guarantee a profitable outcome.",
      },
      {
        question: "What segments are covered under Options Advisory?",
        answer:
          "Proposed coverage includes index options (Nifty, Bank Nifty, Sensex) and stock options across intraday and positional horizons, subject to final regulatory approval and subscription terms.",
      },
      {
        question: "Does Best Options Advisory provide educational courses?",
        answer:
          "No. Best Options Advisory is positioned strictly as an options research and advisory brand, not a stock market training institute or course provider.",
      },
      {
        question: "Can I lose my entire option premium?",
        answer:
          "Yes. Purchased option contracts may expire worthless, resulting in loss of the full premium paid, while certain written positions may carry larger obligations.",
      },
    ],
    relatedSlugs: [
      "index-options-advisory",
      "stock-options-advisory",
      "intraday-options-advisory",
      "positional-options-advisory",
    ],
  },
  {
    id: "index-options-advisory",
    slug: "index-options-advisory",
    href: "/services/index-options-advisory",
    shortTitle: "Index Options Advisory",
    navDescription: "Research coverage for Nifty, Bank Nifty, and Sensex index derivatives.",
    category: "index-options",
    h1: "Index Options Advisory Services",
    seoTitle: "Index Options Advisory Services | India",
    seoDescription:
      "Explore index options research coverage, contract characteristics, volatility considerations and relevant market risks.",
    cardSummary:
      "Broad-market and sector-index options research addressing index structure, volatility, and expiry dynamics.",
    introduction:
      "Index options derive their value from an underlying market index. Their premiums can respond to movements in the index, expected volatility, time remaining to expiry and available liquidity.",
    segmentOverview:
      "Indian index derivatives—spanning broad-market benchmarks and sector-focused indices—exhibit distinct liquidity profiles, macroeconomic sensitivities, and expiry-cycle behaviours. Index options research assesses macro context alongside contract-specific pricing.",
    researchFocus: [
      "Index market structure and constituent sector drivers",
      "Broad market conditions and macroeconomic event calendars",
      "Contract liquidity and open-interest context across strikes",
      "Event-related volatility shifts and premium expansion or contraction",
      "Expiry-horizon considerations and time-decay behaviour",
    ],
    inclusions: [
      "Coverage of approved benchmark index options as per selected plan",
      "Pre-defined research communication format with scenario context",
      "Risk-consideration notes highlighting volatility and expiry sensitivity",
    ],
    limitations: [
      "Index direction alone does not guarantee positive option-premium performance",
      "Coverage of specific indices depends on current exchange availability and approved plan scope",
    ],
    riskConsiderations: [
      "Rapid volatility crush following scheduled events can reduce option premiums despite favourable index movement",
      "Expiry-day gamma sensitivity can cause sharp premium swings",
      "Macroeconomic surprises outside market hours can trigger opening gaps",
    ],
    howItWorksSteps: [
      "Verify which index segments are included in your chosen plan",
      "Complete applicable client onboarding and regulatory disclosures",
      "Receive index-options research communications via approved channels",
    ],
    faqs: [
      {
        question: "Which indices may be covered?",
        answer:
          "Approved service coverage may include Nifty, Bank Nifty and Sensex options, subject to current market availability and the final service agreement.",
      },
      {
        question: "How do index options differ from stock options?",
        answer:
          "Index options reflect a basket of stocks and are generally cash-settled in India, whereas individual stock options carry company-specific event exposure and may involve physical settlement obligations.",
      },
      {
        question: "Does index options research guarantee returns?",
        answer:
          "No. Market volatility, time decay, and execution factors can result in losses even when an index view appears directionally sound.",
      },
      {
        question: "Are all index contracts equally liquid?",
        answer:
          "No. Liquidity varies across strikes, expiries, and underlying indices; wider bid-ask spreads can affect execution prices.",
      },
    ],
    relatedSlugs: [
      "nifty-options-advisory",
      "bank-nifty-options-advisory",
      "sensex-options-advisory",
      "options-advisory",
    ],
  },
  {
    id: "nifty-options-advisory",
    slug: "nifty-options-advisory",
    href: "/services/nifty-options-advisory",
    shortTitle: "Nifty Options Advisory",
    navDescription: "Benchmark Nifty 50 index options research and volatility context.",
    category: "index-options",
    h1: "Nifty Options Advisory Services",
    seoTitle: "Nifty Options Advisory Services | India",
    seoDescription:
      "Review Nifty options research coverage, index market context, volatility considerations and advisory subscription information.",
    cardSummary:
      "Research coverage focused on Nifty index options, including market structure, volatility context and relevant risk considerations.",
    introduction:
      "Nifty index options reflect a combination of broad equity-market movements, volatility expectations and contract-specific factors. Research coverage should consider these influences together rather than rely on index direction alone.",
    segmentOverview:
      "As India's benchmark equity index derivative, Nifty options are influenced by domestic institutional flows, global macro cues, sector rotation across heavyweight constituents, and evolving implied volatility regimes.",
    researchFocus: [
      "Broad market context and benchmark index structure",
      "Option-chain information interpreted alongside price action",
      "Implied volatility levels and premium valuation context",
      "Relevant strike selection and expiry characteristics",
      "Explicit documentation of research assumptions and invalidation triggers",
    ],
    inclusions: [
      "Nifty options research notes within approved subscription scope",
      "Context on volatility and key contract characteristics",
      "Documented risk and scenario invalidation notes",
    ],
    limitations: [
      "Option-chain metrics such as open interest are contextual inputs, not standalone directional predictors",
      "Does not include personalised portfolio management unless separately authorised and contracted",
    ],
    riskConsiderations: [
      "Sudden shifts in implied volatility can erode call or put premiums",
      "Intraday reversals and overnight global cues can invalidate short-term scenarios",
      "Time decay accelerates as contracts approach expiry",
    ],
    howItWorksSteps: [
      "Select an approved subscription plan covering Nifty options",
      "Complete required onboarding, suitability (where applicable), and agreement signing",
      "Receive structured Nifty research updates through approved channels",
    ],
    faqs: [
      {
        question: "Can Nifty options research guarantee returns?",
        answer:
          "No. Changes in premiums, volatility, liquidity and execution can produce outcomes different from research expectations.",
      },
      {
        question: "Does a rising Nifty always increase call-option premiums?",
        answer:
          "Not necessarily. If implied volatility drops sharply or time decay outweighs the index move, call-option premiums may stagnate or decline.",
      },
      {
        question: "Can option-chain data predict Nifty direction with certainty?",
        answer:
          "No. Option-chain figures reflect current positioning and hedging activity, which can change rapidly and do not guarantee future price direction.",
      },
      {
        question: "Is Nifty options advisory suitable for every market participant?",
        answer:
          "No. Derivatives carry substantial risk of capital loss and require an understanding of option mechanics and risk exposure.",
      },
    ],
    relatedSlugs: [
      "index-options-advisory",
      "bank-nifty-options-advisory",
      "intraday-options-advisory",
      "positional-options-advisory",
    ],
  },
  {
    id: "bank-nifty-options-advisory",
    slug: "bank-nifty-options-advisory",
    href: "/services/bank-nifty-options-advisory",
    shortTitle: "Bank Nifty Options Advisory",
    navDescription: "Banking-index options research, sector drivers, and volatility context.",
    category: "index-options",
    h1: "Bank Nifty Options Advisory Services",
    seoTitle: "Bank Nifty Options Advisory Services",
    seoDescription:
      "Explore banking-index options research, sector-related market conditions, volatility and contract risk considerations.",
    cardSummary:
      "Dedicated coverage of banking-index options and the market conditions influencing option premiums.",
    introduction:
      "Banking-index derivatives may respond to sector-specific developments, monetary policy expectations, interest-rate conditions and broader market sentiment. Their behaviour may differ from that of a diversified market index.",
    segmentOverview:
      "Because banking-index constituents are concentrated in financial services, policy decisions, credit-growth commentary, and quarterly bank earnings can trigger sharper intraday and multi-day swings than diversified benchmarks.",
    researchFocus: [
      "Banking-sector context and constituent weight dynamics",
      "Implied volatility changes around policy or earnings calendars",
      "Contract characteristics verified against current exchange specifications",
      "Liquidity conditions and spread behaviour during volatile sessions",
      "Relevant macroeconomic and monetary-policy events",
    ],
    inclusions: [
      "Dedicated banking-index options research within approved plan scope",
      "Sector-context observations and risk-awareness notes",
      "Clear communication of contract specifications and assumptions",
    ],
    limitations: [
      "Exchange contract specifications and expiry schedules are subject to change and must be verified against official exchange circulars",
      "High sector concentration can lead to rapid invalidation of market scenarios",
    ],
    riskConsiderations: [
      "Bank Nifty option premiums can move rapidly due to sector concentration and volatility spikes",
      "Stop-loss orders may experience significant slippage during fast-moving sessions",
      "Monetary policy announcements can cause simultaneous shifts in index level and implied volatility",
    ],
    howItWorksSteps: [
      "Review the Silver, Gold, or Platinum subscription coverage for banking-index options",
      "Complete applicable onboarding and regulatory disclosures",
      "Receive documented research communications via approved channels",
    ],
    faqs: [
      {
        question: "Why can banking-index option premiums change rapidly?",
        answer:
          "Premiums may respond to underlying index movements, changes in volatility expectations, time decay and market liquidity.",
      },
      {
        question: "Why does Bank Nifty behave differently from Nifty?",
        answer:
          "Bank Nifty is concentrated in banking and financial stocks, making it more sensitive to interest-rate expectations, credit trends, and sector-specific news than a broad multi-sector index.",
      },
      {
        question: "Where should current contract specifications be verified?",
        answer:
          "Contract specifications, lot sizes, and expiry schedules should always be verified directly on official exchange websites such as NSE India.",
      },
      {
        question: "Can event-related volatility create unexpected losses?",
        answer:
          "Yes. Post-event volatility contraction or sharp two-way price swings can result in losses even if a market move occurs.",
      },
    ],
    relatedSlugs: [
      "index-options-advisory",
      "nifty-options-advisory",
      "sensex-options-advisory",
      "intraday-options-advisory",
    ],
  },
  {
    id: "sensex-options-advisory",
    slug: "sensex-options-advisory",
    href: "/services/sensex-options-advisory",
    shortTitle: "Sensex Options Advisory",
    navDescription: "Sensex-linked index options research and contract risk assessment.",
    category: "index-options",
    h1: "Sensex Options Advisory Services",
    seoTitle: "Sensex Options Advisory Services in India",
    seoDescription:
      "Understand Sensex options research coverage, market context, contract characteristics and relevant risk factors.",
    cardSummary:
      "Research focused on Sensex-linked options, subject to applicable market availability and approved service scope.",
    introduction:
      "Sensex options provide derivatives exposure linked to the Sensex index. Research must account for the characteristics of available contracts, trading conditions and the risks arising from changing market expectations.",
    segmentOverview:
      "Sensex derivatives track thirty large-capitalisation companies listed on BSE. Evaluating Sensex options requires attention to contract-specific liquidity, strike spacing, exchange rules, and broad equity-market sentiment.",
    researchFocus: [
      "Underlying Sensex price context and large-cap constituent drivers",
      "Current exchange contract specifications, lot sizes, and expiry rules",
      "Contract liquidity and bid-ask spread evaluation",
      "Implied volatility behaviour across available strikes",
      "Expiry-related exposure and premium decay",
    ],
    inclusions: [
      "Sensex options research notes where included in the approved subscription tier",
      "Contract liquidity and risk-context commentary",
      "Structured delivery through approved communication channels",
    ],
    limitations: [
      "Service availability depends on active exchange contract liquidity and approved plan scope",
      "Coverage of one index does not imply identical behaviour or liquidity in another",
    ],
    riskConsiderations: [
      "Wider bid-ask spreads on less active strikes can increase effective transaction costs",
      "Rapid index swings near expiry can cause sharp premium fluctuations",
      "Order execution timing can materially affect realised outcomes",
    ],
    howItWorksSteps: [
      "Confirm Sensex options inclusion in your selected subscription tier",
      "Complete applicable onboarding and disclosure requirements",
      "Receive structured Sensex research communications",
    ],
    faqs: [
      {
        question: "Are Sensex options suitable for every investor?",
        answer:
          "No. Derivatives involve complex risks, and service eligibility or suitability must be assessed where applicable.",
      },
      {
        question: "Are all Sensex options contracts equally liquid?",
        answer:
          "No. Trading activity tends to concentrate in specific near-term expiries and strikes; illiquid contracts may carry wide spreads.",
      },
      {
        question: "Can Sensex contract specifications change?",
        answer:
          "Yes. Exchanges periodically update lot sizes, expiry schedules, and tick sizes; always verify current specifications with the exchange.",
      },
      {
        question: "Does Sensex options advisory guarantee profits?",
        answer:
          "No. All options positions carry market risk and the potential for capital loss.",
      },
    ],
    relatedSlugs: [
      "index-options-advisory",
      "nifty-options-advisory",
      "bank-nifty-options-advisory",
      "options-advisory",
    ],
  },
  {
    id: "stock-options-advisory",
    slug: "stock-options-advisory",
    href: "/services/stock-options-advisory",
    shortTitle: "Stock Options Advisory",
    navDescription: "Equity stock options research, liquidity, and corporate-event risk.",
    category: "trading-segments",
    h1: "Stock Options Advisory Services in India",
    seoTitle: "Stock Options Advisory Services | India",
    seoDescription:
      "Explore stock-specific options research, liquidity considerations, corporate event exposure and subscription requirements.",
    cardSummary:
      "Stock-specific derivatives research with attention to liquidity, company-related events and contract characteristics.",
    introduction:
      "Individual stock options may be influenced by company-specific developments as well as broader equity-market conditions. Earnings announcements, corporate actions, liquidity and volatility may affect the behaviour of these contracts.",
    segmentOverview:
      "Unlike cash-settled index options, individual stock derivatives in India can carry company-specific event risk, lower contract liquidity on non-benchmark strikes, and physical settlement obligations upon expiry.",
    researchFocus: [
      "Company-specific market developments and verified corporate disclosures",
      "Contract liquidity and bid-ask spread evaluation",
      "Option premium behaviour relative to underlying equity volatility",
      "Corporate event exposure (earnings, dividends, corporate actions)",
      "Physical settlement considerations and margin obligations",
    ],
    inclusions: [
      "Stock-options research coverage where included in the approved plan (e.g., proposed Platinum tier)",
      "Event and liquidity risk notes alongside research context",
      "Clear communication of contract limitations",
    ],
    limitations: [
      "Not all F&O-listed stocks have sufficient option-contract liquidity for practical research coverage",
      "Physical settlement rules and broker margin policies must be checked by the client",
    ],
    riskConsiderations: [
      "Illiquid stock option contracts can result in significant slippage on entry or exit",
      "Unexpected corporate announcements can trigger sharp price gaps",
      "In-the-money stock options held to expiry may involve physical delivery obligations",
    ],
    howItWorksSteps: [
      "Select an approved plan that includes stock-options research coverage",
      "Complete applicable onboarding, KYC, and risk disclosures",
      "Review stock-specific research notes along with liquidity and settlement reminders",
    ],
    faqs: [
      {
        question: "Can stock options involve additional settlement obligations?",
        answer:
          "Certain contracts may involve physical settlement and related obligations. Current exchange and broker requirements should be reviewed before taking exposure.",
      },
      {
        question: "How are stock options different from index options?",
        answer:
          "Stock options are linked to single companies, making them sensitive to company-specific news, earnings, lower liquidity on certain strikes, and physical settlement rules.",
      },
      {
        question: "Do all stock options have high liquidity?",
        answer:
          "No. Many individual stock option contracts have limited volume and wide bid-ask spreads, which can affect execution.",
      },
      {
        question: "Does research eliminate corporate-event risk?",
        answer:
          "No. Unexpected earnings surprises or corporate developments can cause abrupt price movements beyond research expectations.",
      },
    ],
    relatedSlugs: [
      "options-advisory",
      "positional-options-advisory",
      "intraday-options-advisory",
      "index-options-advisory",
    ],
  },
  {
    id: "intraday-options-advisory",
    slug: "intraday-options-advisory",
    href: "/services/intraday-options-advisory",
    shortTitle: "Intraday Options Advisory",
    navDescription: "Same-session options research with strict focus on execution and volatility.",
    category: "trading-segments",
    h1: "Intraday Options Advisory Services",
    seoTitle: "Intraday Options Advisory Services in India",
    seoDescription:
      "Explore intraday options research, short-duration market scenarios, volatility, liquidity and execution risk considerations.",
    cardSummary:
      "Short-duration options-market research where execution timing, volatility and rapidly changing conditions require particular attention.",
    introduction:
      "Intraday options research concerns market developments within a trading session. Rapid price changes, execution delays, bid-ask spreads and volatility can materially influence outcomes.",
    segmentOverview:
      "Because intraday options scenarios unfold within a single session, short-term order-flow shifts, sudden liquidity drops, and execution latency play a major role in whether a theoretical scenario aligns with real-world fills.",
    researchFocus: [
      "Intraday market context and session price structure",
      "Short-duration momentum and volatility shifts",
      "Contract liquidity and spread stability during active hours",
      "Rapidly evolving implied volatility conditions",
      "Clear scenario invalidation criteria",
    ],
    inclusions: [
      "Same-session options research notes within approved plan coverage",
      "Context on invalidation conditions and intraday risk factors",
      "Delivery via approved communication channels",
    ],
    limitations: [
      "Rapidly changing intraday conditions may invalidate a scenario before an order is placed",
      "Advisory services cannot control client internet connectivity, broker latency, or slippage",
    ],
    riskConsiderations: [
      "Stop-loss levels do not guarantee the actual exit price during fast-moving markets",
      "High intraday turnover increases cumulative brokerage, taxes, and spread costs",
      "Sudden volatility spikes can trigger rapid premium swings in minutes",
    ],
    howItWorksSteps: [
      "Confirm intraday research coverage under your approved subscription plan",
      "Complete onboarding and acknowledge intraday execution risks",
      "Receive timely session-based research updates through approved channels",
    ],
    faqs: [
      {
        question: "Can a stop-loss guarantee the maximum actual loss?",
        answer:
          "No. Slippage, price gaps, execution constraints and changing liquidity can result in losses different from the intended exit level.",
      },
      {
        question: "Is intraday options trading safer because positions are closed the same day?",
        answer:
          "No. While it avoids overnight gap risk, intraday options still carry substantial risk from rapid price swings, volatility shifts, and execution slippage.",
      },
      {
        question: "Why is execution timing critical in intraday options?",
        answer:
          "Option premiums can change significantly within seconds, meaning delayed order placement or wide spreads can materially alter the outcome.",
      },
      {
        question: "Are intraday call counts guaranteed?",
        answer:
          "No. Research is issued based on market conditions and approved methodology, never on arbitrary daily call quotas.",
      },
    ],
    relatedSlugs: [
      "positional-options-advisory",
      "nifty-options-advisory",
      "bank-nifty-options-advisory",
      "options-advisory",
    ],
  },
  {
    id: "positional-options-advisory",
    slug: "positional-options-advisory",
    href: "/services/positional-options-advisory",
    shortTitle: "Positional Options Advisory",
    navDescription: "Multi-session options research addressing overnight exposure and time decay.",
    category: "trading-segments",
    h1: "Positional Options Advisory Services",
    seoTitle: "Positional Options Advisory Services",
    seoDescription:
      "Review multi-session options research coverage, overnight market exposure, expiry considerations and associated financial risks.",
    cardSummary:
      "Multi-session options research with consideration of overnight exposure, changing volatility and expiry-related risks.",
    introduction:
      "Positional options research considers market scenarios extending across multiple trading sessions. Overnight developments, time decay, volatility changes and expiry-related conditions may substantially affect the position.",
    segmentOverview:
      "Holding options across multiple sessions exposes positions to global market movements, after-hours corporate or macroeconomic news, weekend time decay, and evolving implied volatility regimes.",
    researchFocus: [
      "Multi-session market context and broader trend structure",
      "Upcoming domestic and global event calendars",
      "Overnight gap exposure and position-level risk",
      "Time-to-expiry and theta decay considerations",
      "Ongoing scenario reassessment as new data emerges",
    ],
    inclusions: [
      "Multi-session options research coverage within approved plan scope",
      "Event and overnight risk context notes",
      "Periodic scenario updates where applicable",
    ],
    limitations: [
      "Overnight gaps cannot be hedged by intraday stop-loss orders once markets are closed",
      "Multi-session assumptions may become invalid due to after-hours news",
    ],
    riskConsiderations: [
      "Overnight and weekend market gaps can cause opening prices far below intended exit levels",
      "Time decay continues to erode option value across non-trading days",
      "Sustained volatility contraction can hurt multi-day option buyers",
    ],
    howItWorksSteps: [
      "Select an approved subscription tier that covers positional options research",
      "Complete applicable onboarding, risk acknowledgement, and agreements",
      "Receive multi-session research communications and reassessment notes",
    ],
    faqs: [
      {
        question: "What is a key risk of holding options overnight?",
        answer:
          "Market gaps and unexpected events may change prices before an opportunity to exit becomes available.",
      },
      {
        question: "How does time decay affect positional options?",
        answer:
          "As days pass—including weekends and market holidays—the time value component of an option premium declines, particularly as expiry approaches.",
      },
      {
        question: "Is positional options research suitable for all risk profiles?",
        answer:
          "No. Overnight exposure and multi-session volatility require careful risk tolerance and suitability evaluation where applicable.",
      },
      {
        question: "Can positional research eliminate overnight gap losses?",
        answer:
          "No. No research methodology can prevent or predict unexpected after-hours developments.",
      },
    ],
    relatedSlugs: [
      "intraday-options-advisory",
      "stock-options-advisory",
      "nifty-options-advisory",
      "options-advisory",
    ],
  },
];

export function getServiceBySlug(slug: string): AdvisoryServiceSpec | undefined {
  return ADVISORY_SERVICES.find((s) => s.slug === slug);
}

export function getRelatedServices(slugs: string[]): AdvisoryServiceSpec[] {
  return slugs
    .map((slug) => getServiceBySlug(slug))
    .filter((s): s is AdvisoryServiceSpec => Boolean(s));
}
