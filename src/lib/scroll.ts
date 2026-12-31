"use client";

import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

let lenisInstance: Lenis | null = null;
let tickerCallback: ((time: number) => void) | null = null;

export function prefersReducedMotion(): boolean {
  if (typeof window === "undefined") return false;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export function isTouchDevice(): boolean {
  if (typeof window === "undefined") return false;
  return window.matchMedia("(hover: none) and (pointer: coarse)").matches;
}

export function initSmoothScroll(): () => void {
  if (typeof window === "undefined") return () => {};

  const reduced = prefersReducedMotion();
  const touch = isTouchDevice();

  // Do not override native scrolling on touch devices or when reduced motion is preferred
  if (reduced || touch) {
    ScrollTrigger.refresh();
    return () => {};
  }

  if (!lenisInstance) {
    lenisInstance = new Lenis({
      lerp: 0.11,
      smoothWheel: true,
    });

    lenisInstance.on("scroll", ScrollTrigger.update);

    tickerCallback = (time: number) => {
      lenisInstance?.raf(time * 1000);
    };

    gsap.ticker.add(tickerCallback);
    gsap.ticker.lagSmoothing(0);
  }

  return () => {
    if (tickerCallback) {
      gsap.ticker.remove(tickerCallback);
      tickerCallback = null;
    }
    if (lenisInstance) {
      lenisInstance.destroy();
      lenisInstance = null;
    }
  };
}

export function scrollToSection(target: string | HTMLElement): void {
  if (typeof window === "undefined") return;

  const element =
    typeof target === "string" ? document.querySelector<HTMLElement>(target) : target;

  if (!element) return;

  if (lenisInstance && !prefersReducedMotion()) {
    lenisInstance.scrollTo(element, {
      duration: 1.1,
      easing: (t) => 1 - Math.pow(1 - t, 4),
    });
    return;
  }

  element.scrollIntoView({
    behavior: prefersReducedMotion() ? "auto" : "smooth",
    block: "start",
  });
}

export function observeSectionVisibility(
  element: HTMLElement,
  onVisibilityChange: (visible: boolean) => void
): () => void {
  if (typeof window === "undefined" || !("IntersectionObserver" in window)) {
    onVisibilityChange(true);
    return () => {};
  }

  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        onVisibilityChange(entry.isIntersecting);
      }
    },
    { threshold: 0.05 }
  );

  observer.observe(element);
  return () => observer.disconnect();
}
