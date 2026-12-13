"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";
import { TRANSPARENCY_PRINCIPLES } from "@/data/transparencyCarousel";

export function TransparencyCarousel() {
  const total = TRANSPARENCY_PRINCIPLES.length;
  const [index, setIndex] = useState(0);
  const [visibleCount, setVisibleCount] = useState(3);
  const [isPaused, setIsPaused] = useState(false);
  const [isUserPaused, setIsUserPaused] = useState(false);
  const touchStartX = useRef<number | null>(null);

  useEffect(() => {
    const updateVisibleCount = () => {
      if (window.innerWidth < 768) {
        setVisibleCount(1);
      } else if (window.innerWidth < 1024) {
        setVisibleCount(2);
      } else {
        setVisibleCount(3);
      }
    };
    updateVisibleCount();
    window.addEventListener("resize", updateVisibleCount);
    return () => window.removeEventListener("resize", updateVisibleCount);
  }, []);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const onMqChange = () => setIsUserPaused(mq.matches);
    mq.addEventListener("change", onMqChange);

    const onVisibilityChange = () => {
      if (document.hidden) {
        setIsPaused(true);
      } else {
        setIsPaused(false);
      }
    };
    document.addEventListener("visibilitychange", onVisibilityChange);
    return () => {
      mq.removeEventListener("change", onMqChange);
      document.removeEventListener("visibilitychange", onVisibilityChange);
    };
  }, []);

  const maxIndex = Math.max(0, total - visibleCount);
  const safeIndex = Math.min(index, maxIndex);

  const next = useCallback(() => {
    setIndex((prev) => (prev >= maxIndex ? 0 : prev + 1));
  }, [maxIndex]);

  const prev = useCallback(() => {
    setIndex((prev) => (prev <= 0 ? maxIndex : prev - 1));
  }, [maxIndex]);

  useEffect(() => {
    if (isPaused || isUserPaused) return;
    const timer = window.setInterval(next, 2000);
    return () => window.clearInterval(timer);
  }, [isPaused, isUserPaused, next]);

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
    setIsPaused(true);
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current !== null) {
      const diff = touchStartX.current - e.changedTouches[0].clientX;
      if (diff > 40) next();
      else if (diff < -40) prev();
    }
    touchStartX.current = null;
    setIsPaused(false);
  };

  return (
    <div
      role="region"
      aria-roledescription="carousel"
      aria-label="Principles Behind a Transparent Advisory Experience"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onFocus={() => setIsPaused(true)}
      onBlur={() => setIsPaused(false)}
      onKeyDown={(e) => {
        if (e.key === "ArrowRight") next();
        if (e.key === "ArrowLeft") prev();
      }}
      className="relative"
    >
      {/* Controls Bar */}
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <p className="text-xs font-medium text-[#52675B]">
          Service transparency principles (not customer testimonials)
        </p>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setIsUserPaused((p) => !p)}
            aria-label={isUserPaused ? "Play carousel autoplay" : "Pause carousel autoplay"}
            className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-[#D6DDD1] bg-white px-3 text-xs font-semibold text-[#052E24] transition-colors hover:bg-[#F8F7F2]"
          >
            {isUserPaused ? (
              <>
                <Play className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Play</span>
              </>
            ) : (
              <>
                <Pause className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Pause</span>
              </>
            )}
          </button>
          <button
            type="button"
            onClick={prev}
            aria-label="Previous transparency principle"
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#D6DDD1] bg-white text-[#052E24] transition-colors hover:bg-[#F8F7F2]"
          >
            <ChevronLeft className="h-4 w-4" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={next}
            aria-label="Next transparency principle"
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#D6DDD1] bg-white text-[#052E24] transition-colors hover:bg-[#F8F7F2]"
          >
            <ChevronRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* Viewport */}
      <div
        className="overflow-hidden"
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
      >
        <div
          className="flex transition-transform duration-500 ease-out"
          style={{
            transform: `translateX(-${(safeIndex * 100) / visibleCount}%)`,
          }}
        >
          {TRANSPARENCY_PRINCIPLES.map((item) => (
            <div
              key={item.id}
              className="shrink-0 px-2.5"
              style={{ width: `${100 / visibleCount}%` }}
            >
              <article className="flex h-full min-h-[190px] flex-col justify-between rounded-2xl border border-[#D6DDD1] bg-white p-6">
                <div>
                  <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-[#052E24] text-xs font-bold text-[#C6A15B]">
                    {item.number}
                  </span>
                  <h3 className="mt-4 font-heading text-lg font-bold text-[#052E24]">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#52675B]">
                    {item.description}
                  </p>
                </div>
              </article>
            </div>
          ))}
        </div>
      </div>

      {/* Pagination Indicators */}
      <div
        className="mt-6 flex items-center justify-center gap-2"
        role="tablist"
        aria-label="Carousel slide indicators"
      >
        {Array.from({ length: maxIndex + 1 }).map((_, dotIdx) => (
          <button
            key={dotIdx}
            type="button"
            role="tab"
            aria-selected={dotIdx === safeIndex}
            aria-label={`Go to slide ${dotIdx + 1}`}
            onClick={() => setIndex(dotIdx)}
            className={`h-2.5 rounded-full transition-all ${
              dotIdx === safeIndex
                ? "w-7 bg-[#14532D]"
                : "w-2.5 bg-[#D6DDD1] hover:bg-[#92703C]"
            }`}
          />
        ))}
      </div>
    </div>
  );
}
