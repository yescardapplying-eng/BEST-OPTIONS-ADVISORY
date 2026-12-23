"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

export function ScrollAnimationObserver() {
  const pathname = usePathname();

  useEffect(() => {
    const prefersReducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReducedMotion || typeof IntersectionObserver === "undefined") {
      document.documentElement.classList.remove("js-anim-ready");
      return;
    }

    document.documentElement.classList.add("js-anim-ready");

    const main = document.getElementById("main-content");
    if (!main) return;

    // 1. Hero section stagger on every page load / refresh / route change
    const allSections = Array.from(main.querySelectorAll<HTMLElement>("section"));
    const heroSection = allSections[0];
    const heroTargets: HTMLElement[] = [];

    if (heroSection) {
      const heroCandidates = Array.from(
        heroSection.querySelectorAll<HTMLElement>(
          "h1, h2, p, .mt-7, .mt-8, .grid > div"
        )
      ).filter((el) => {
        // Avoid double-animating nested children inside already chosen elements
        return !el.closest("aside") && !el.closest("nav") && el.offsetHeight > 0;
      });

      const seen = new Set<HTMLElement>();
      for (const el of heroCandidates) {
        if (heroTargets.some((parent) => parent.contains(el))) continue;
        if (!seen.has(el)) {
          seen.add(el);
          heroTargets.push(el);
        }
      }

      heroTargets.slice(0, 8).forEach((el, idx) => {
        el.classList.remove("is-visible");
        el.classList.add("boa-hero-item");
        el.style.setProperty("--boa-delay", `${100 + idx * 130}ms`);
      });

      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          heroTargets.forEach((el) => el.classList.add("is-visible"));
        });
      });
    }

    // 2. Scroll reveal for every subsequent section + cards/articles/headings/CTAs
    const scrollTargets = new Set<HTMLElement>();

    // Explicitly marked sections
    for (const el of Array.from(
      main.querySelectorAll<HTMLElement>(".boa-reveal")
    )) {
      el.classList.remove("is-visible");
      el.style.setProperty("--boa-delay", "0ms");
      scrollTargets.add(el);
    }

    // All sections after the hero across every page (services, blog, legal, contact, locations, etc.)
    allSections.slice(1).forEach((section) => {
      if (section.closest("aside")) return;
      section.classList.remove("is-visible");
      section.classList.add("boa-scroll-item");
      section.style.setProperty("--boa-delay", "0ms");
      scrollTargets.add(section);

      // Stagger cards, articles, and content blocks inside each section
      const innerCards = Array.from(
        section.querySelectorAll<HTMLElement>(
          "article, .grid > div, .grid > a, li.flex, .boa-card-hover"
        )
      ).filter((el) => {
        if (el.closest("aside") || el.closest("[role='dialog']")) return false;
        if (el.closest("[role='region'][aria-roledescription='carousel']")) {
          return false;
        }
        return true;
      });

      innerCards.slice(0, 16).forEach((card, idx) => {
        card.classList.remove("is-visible");
        card.classList.add("boa-scroll-item");
        const delayMs = Math.min(idx % 6, 5) * 115 + 90;
        card.style.setProperty("--boa-delay", `${delayMs}ms`);
        scrollTargets.add(card);
      });
    });

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        }
      },
      {
        threshold: 0.06,
        rootMargin: "0px 0px -36px 0px",
      }
    );

    const targetsList = Array.from(scrollTargets);
    for (const el of targetsList) {
      const rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight * 0.92 && rect.bottom > 0) {
        requestAnimationFrame(() => {
          el.classList.add("is-visible");
        });
      } else {
        observer.observe(el);
      }
    }

    // Safety fallback so content in viewport is never stuck invisible
    const safetyTimer = window.setTimeout(() => {
      for (const el of targetsList) {
        const rect = el.getBoundingClientRect();
        if (rect.top < window.innerHeight + 120) {
          el.classList.add("is-visible");
        }
      }
    }, 1800);

    return () => {
      observer.disconnect();
      window.clearTimeout(safetyTimer);
    };
  }, [pathname]);

  return null;
}
