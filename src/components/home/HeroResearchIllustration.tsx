export function HeroResearchIllustration() {
  return (
    <div className="group relative rounded-2xl border border-[#D6DDD1] bg-white p-3.5 shadow-sm transition-shadow duration-300 hover:shadow-xl sm:p-4">
      <div className="boa-img-wrap aspect-[16/9] w-full overflow-hidden rounded-xl bg-[#052E24]">
        <img
          src="/images/brand/og-default.webp"
          alt="Best Options Advisory market research workspace featuring options chart analysis, gold bull emblem, volatility curve, and Mumbai financial skyline"
          width={1280}
          height={720}
          className="boa-img-zoom h-full w-full object-cover"
        />
      </div>

      <div className="mt-3.5 grid grid-cols-3 gap-2.5 text-center">
        <div className="rounded-lg border border-[#D6DDD1] bg-[#F8F7F2]/70 p-2.5 transition-colors group-hover:border-[#14532D]/40">
          <p className="text-[11px] font-medium text-[#52675B]">Coverage</p>
          <p className="mt-0.5 text-xs font-bold text-[#052E24]">
            Index &amp; Stock
          </p>
        </div>
        <div className="rounded-lg border border-[#D6DDD1] bg-[#F8F7F2]/70 p-2.5 transition-colors group-hover:border-[#14532D]/40">
          <p className="text-[11px] font-medium text-[#52675B]">Horizons</p>
          <p className="mt-0.5 text-xs font-bold text-[#052E24]">
            Intraday &amp; Positional
          </p>
        </div>
        <div className="rounded-lg border border-[#D6DDD1] bg-[#F8F7F2]/70 p-2.5 transition-colors group-hover:border-[#14532D]/40">
          <p className="text-[11px] font-medium text-[#52675B]">Focus</p>
          <p className="mt-0.5 text-xs font-bold text-[#052E24]">Risk-Aware</p>
        </div>
      </div>
    </div>
  );
}
