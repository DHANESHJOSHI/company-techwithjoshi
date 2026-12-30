"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { gsap } from "gsap";

export default function ScrollRevealController() {
  const pathname = usePathname();

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const els = Array.from(document.querySelectorAll<HTMLElement>("[data-reveal]"));
    if (!els.length) return;

    if (reduced) {
      els.forEach((el) => {
        el.style.opacity = "1";
        el.style.transform = "none";
      });
      return;
    }

    const revealEl = (el: HTMLElement) => {
      gsap.fromTo(
        el,
        { y: 18, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.75,
          ease: "expo.out",
          clearProps: "transform,opacity",
        }
      );
    };

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            revealEl(entry.target as HTMLElement);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: "0px 0px -40px 0px" }
    );

    els.forEach((el) => {
      const rect = el.getBoundingClientRect();
      // Only hide & reveal elements strictly below the current viewport
      if (rect.top > window.innerHeight * 0.95) {
        el.style.opacity = "0";
        observer.observe(el);
      } else {
        el.style.opacity = "1";
      }
    });

    return () => {
      observer.disconnect();
      els.forEach((el) => {
        el.style.opacity = "1";
        el.style.transform = "";
      });
    };
  }, [pathname]);

  return null;
}
