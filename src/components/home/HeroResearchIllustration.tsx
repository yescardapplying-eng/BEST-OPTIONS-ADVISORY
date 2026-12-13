export function HeroResearchIllustration() {
  return (
    <div className="relative rounded-2xl border border-[#D6DDD1] bg-white p-5 shadow-sm sm:p-6">
      <div className="flex items-center justify-between border-b border-[#D6DDD1] pb-3">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-wider text-[#92703C]">
            Conceptual Research Framework
          </p>
          <p className="text-sm font-bold text-[#052E24]">
            Options Market Structure &amp; Risk Context
          </p>
        </div>
        <span className="rounded-full bg-[#F8F7F2] px-2.5 py-1 text-[11px] font-medium text-[#52675B]">
          Illustrative Only
        </span>
      </div>

      {/* Abstract Price & Volatility Structure SVG */}
      <div className="mt-4 rounded-xl border border-[#D6DDD1]/80 bg-[#F8F7F2] p-4">
        <svg
          viewBox="0 0 420 180"
          className="h-auto w-full"
          role="img"
          aria-label="Conceptual illustration of options price structure, volatility bands, and research documentation"
        >
          {/* Grid lines */}
          <line x1="24" y1="36" x2="396" y2="36" stroke="#D6DDD1" strokeWidth="1" strokeDasharray="4 4" />
          <line x1="24" y1="84" x2="396" y2="84" stroke="#D6DDD1" strokeWidth="1" strokeDasharray="4 4" />
          <line x1="24" y1="132" x2="396" y2="132" stroke="#D6DDD1" strokeWidth="1" strokeDasharray="4 4" />

          {/* Volatility Envelope */}
          <path
            d="M24 118 Q110 88, 200 94 T396 52 L396 106 Q300 128, 200 124 T24 146 Z"
            fill="#14532D"
            fillOpacity="0.08"
          />

          {/* Primary Structure Line */}
          <path
            d="M24 132 Q110 100, 200 108 T396 72"
            fill="none"
            stroke="#052E24"
            strokeWidth="2.5"
            strokeLinecap="round"
          />

          {/* Secondary Reference Line */}
          <path
            d="M24 140 Q130 122, 220 116 T396 92"
            fill="none"
            stroke="#C6A15B"
            strokeWidth="2"
            strokeDasharray="5 4"
            strokeLinecap="round"
          />

          {/* Key Evaluation Nodes */}
          <circle cx="116" cy="109" r="5" fill="#14532D" />
          <circle cx="236" cy="102" r="5" fill="#14532D" />
          <circle cx="344" cy="79" r="5.5" fill="#C6A15B" stroke="#052E24" strokeWidth="2" />

          {/* Axis Labels */}
          <text x="24" y="166" fontSize="10" fill="#52675B" fontFamily="Inter, sans-serif">
            Market Context
          </text>
          <text x="155" y="166" fontSize="10" fill="#52675B" fontFamily="Inter, sans-serif">
            Volatility &amp; Liquidity
          </text>
          <text x="302" y="166" fontSize="10" fill="#52675B" fontFamily="Inter, sans-serif">
            Scenario Review
          </text>
        </svg>
      </div>

      {/* Key Context Panels */}
      <div className="mt-4 grid grid-cols-3 gap-2.5 text-center">
        <div className="rounded-lg border border-[#D6DDD1] bg-white p-2.5">
          <p className="text-[11px] font-medium text-[#52675B]">Coverage</p>
          <p className="mt-0.5 text-xs font-bold text-[#052E24]">Index &amp; Stock</p>
        </div>
        <div className="rounded-lg border border-[#D6DDD1] bg-white p-2.5">
          <p className="text-[11px] font-medium text-[#52675B]">Horizons</p>
          <p className="mt-0.5 text-xs font-bold text-[#052E24]">Intraday &amp; Positional</p>
        </div>
        <div className="rounded-lg border border-[#D6DDD1] bg-white p-2.5">
          <p className="text-[11px] font-medium text-[#52675B]">Focus</p>
          <p className="mt-0.5 text-xs font-bold text-[#052E24]">Risk-Aware</p>
        </div>
      </div>

      <p className="mt-3 text-[11px] leading-snug text-[#52675B]">
        Conceptual diagram only. Does not represent live market prices, actual
        trades, or expected investment returns.
      </p>
    </div>
  );
}
