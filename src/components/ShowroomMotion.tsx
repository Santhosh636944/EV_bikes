"use client";

import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  initSmoothScroll,
  prefersReducedMotion,
  scrollToSection,
} from "@/lib/scroll";

gsap.registerPlugin(ScrollTrigger);

export default function ShowroomMotion() {
  useEffect(() => {
    const cleanupScroll = initSmoothScroll();

    const handleAnchorClick = (event: MouseEvent) => {
      const target = event.target as HTMLElement | null;
      const anchor = target?.closest<HTMLAnchorElement>('a[href^="#"]');
      if (!anchor) return;
      const href = anchor.getAttribute("href");
      if (!href || href === "#") return;
      event.preventDefault();
      scrollToSection(href);
    };

    document.addEventListener("click", handleAnchorClick);

    if (prefersReducedMotion()) {
      return () => {
        document.removeEventListener("click", handleAnchorClick);
        cleanupScroll();
      };
    }

    const ctx = gsap.context(() => {
      // Hero entrance stagger
      gsap.from(".eville-hero-animate", {
        y: 36,
        opacity: 0,
        duration: 0.95,
        stagger: 0.12,
        ease: "power3.out",
        clearProps: "transform",
      });

      // Subtle parallax on background showroom photography
      gsap.utils.toArray<HTMLElement>(".eville-bg-parallax").forEach((bg) => {
        gsap.to(bg, {
          yPercent: 10,
          scale: 1.06,
          ease: "none",
          scrollTrigger: {
            trigger: bg.parentElement,
            start: "top bottom",
            end: "bottom top",
            scrub: 0.8,
          },
        });
      });

      // Section reveal animations
      gsap.utils.toArray<HTMLElement>(".eville-reveal").forEach((el) => {
        gsap.from(el, {
          y: 32,
          opacity: 0,
          duration: 0.85,
          ease: "power3.out",
          clearProps: "transform",
          scrollTrigger: {
            trigger: el,
            start: "top 84%",
            once: true,
          },
        });
      });

      // Staggered scooter card entrance
      gsap.from(".eville-scooter-card", {
        y: 40,
        opacity: 0,
        duration: 0.75,
        stagger: 0.09,
        ease: "power3.out",
        clearProps: "transform",
        scrollTrigger: {
          trigger: ".eville-scooter-grid",
          start: "top 82%",
          once: true,
        },
      });
    });

    return () => {
      ctx.revert();
      document.removeEventListener("click", handleAnchorClick);
      cleanupScroll();
    };
  }, []);

  return null;
}
