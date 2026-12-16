"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

export function ScrollReveal() {
  const pathname = usePathname();

  useEffect(() => {
    if (typeof window === "undefined") {
      return;
    }

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const elements = Array.from(
      document.querySelectorAll<HTMLElement>("[data-reveal]"),
    );

    if (reduceMotion) {
      for (const element of elements) {
        element.dataset.revealState = "done";
      }
      return;
    }

    if (!("IntersectionObserver" in window)) {
      for (const element of elements) {
        element.dataset.revealState = "done";
      }
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            const target = entry.target as HTMLElement;
            target.dataset.revealState = "visible";
            observer.unobserve(target);
          }
        }
      },
      { threshold: 0.12, rootMargin: "0px 0px -8% 0px" },
    );

    for (const element of elements) {
      if (element.dataset.revealState === "done" || element.dataset.revealState === "visible") {
        continue;
      }
      const rect = element.getBoundingClientRect();
      if (rect.top > window.innerHeight * 0.92) {
        element.dataset.revealState = "armed";
        observer.observe(element);
      } else {
        element.dataset.revealState = "done";
      }
    }

    return () => observer.disconnect();
  }, [pathname]);

  return null;
}
