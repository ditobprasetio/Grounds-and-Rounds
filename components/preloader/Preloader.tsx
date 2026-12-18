"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";

const SESSION_KEY = "gr-preloader-seen";
const HARD_STOP_MS = 4800;
const EXIT_START_S = 3.9;
const EXIT_DURATION_S = 0.5;
const SCROLL_LOCK_EVENT = "site:scroll-lock";

type PreloaderProps = {
  brandName: string;
};

export function Preloader({ brandName }: PreloaderProps) {
  const [active, setActive] = useState(false);
  const overlayRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) {
      return;
    }

    let alreadySeen = false;
    try {
      alreadySeen = window.sessionStorage.getItem(SESSION_KEY) === "1";
    } catch {
      alreadySeen = false;
    }

    if (alreadySeen) {
      return;
    }

    document.documentElement.dataset.heroHold = "true";
    const activationTimer = window.setTimeout(() => {
      setActive(true);
    }, 0);

    return () => {
      window.clearTimeout(activationTimer);
    };
  }, []);

  useEffect(() => {
    if (!active) {
      return;
    }

    const overlay = overlayRef.current;
    if (!overlay) {
      return;
    }

    const root = document.documentElement;
    root.dataset.heroHold = "true";
    delete root.dataset.bootCover;

    try {
      window.sessionStorage.setItem(SESSION_KEY, "1");
    } catch {
      // Storage can fail in private or restricted contexts; the overlay still
      // runs once for this document load.
    }

    const body = document.body;
    const previousRootOverflow = root.style.overflow;
    const previousBodyOverflow = body.style.overflow;
    const reducedQuery = window.matchMedia("(prefers-reduced-motion: reduce)");

    let finished = false;
    let timeline: gsap.core.Timeline | null = null;
    let context: gsap.Context | null = null;
    let hardStopTimer = 0;

    root.style.overflow = "hidden";
    body.style.overflow = "hidden";
    root.dataset.scrollLocked = "true";
    window.dispatchEvent(
      new CustomEvent(SCROLL_LOCK_EVENT, { detail: { locked: true } }),
    );

    const unlock = () => {
      root.style.overflow = previousRootOverflow;
      body.style.overflow = previousBodyOverflow;
      delete root.dataset.scrollLocked;
      window.dispatchEvent(
        new CustomEvent(SCROLL_LOCK_EVENT, { detail: { locked: false } }),
      );
    };

    const finish = (revealHero = true) => {
      if (finished) {
        return;
      }
      finished = true;
      window.clearTimeout(hardStopTimer);
      unlock();
      if (revealHero) {
        window.setTimeout(() => {
          window.dispatchEvent(new CustomEvent("site:preloader-done"));
        }, 0);
      } else {
        delete root.dataset.heroHold;
        delete root.dataset.bootCover;
      }
      setActive(false);
    };

    if (reducedQuery.matches) {
      finish(false);
      return;
    }

    const landing = { x: 0, y: 0, scale: 0.25 };
    const logoElement = overlay.querySelector<HTMLElement>(".preloader-logo");
    const headerMark = document.querySelector<HTMLElement>(
      ".site-header .brand-mark",
    );
    if (logoElement && headerMark) {
      const logoRect = logoElement.getBoundingClientRect();
      const headerRect = headerMark.getBoundingClientRect();
      landing.x = headerRect.left - logoRect.left;
      landing.y = headerRect.top - logoRect.top;
      landing.scale =
        logoRect.width > 0 ? headerRect.width / logoRect.width : 0.25;
    } else {
      landing.x = -window.innerWidth / 2 + 32;
      landing.y = -window.innerHeight / 2 + 24;
    }

    context = gsap.context(() => {
      gsap.set(".preloader-bouncer", {
        y: -260,
        scaleX: 0.94,
        scaleY: 1.06,
        transformOrigin: "50% 100%",
      });
      gsap.set(".preloader-shadow", { opacity: 0, scaleX: 0.35 });
      gsap.set(".preloader-logo", {
        x: 0,
        y: 0,
        scale: 1,
        transformOrigin: "top left",
      });
      gsap.set(".preloader-wordmark", { yPercent: 115 });

      timeline = gsap.timeline({
        defaults: { ease: "power2.out" },
        onComplete: () => finish(true),
      });

      timeline
        .to(
          ".preloader-wordmark",
          { yPercent: 0, duration: 0.85, ease: "power3.out" },
          0.3,
        )
        .to(
          ".preloader-bouncer",
          { y: 0, duration: 0.55, ease: "power2.in" },
          0,
        )
        .to(
          ".preloader-shadow",
          { opacity: 0.32, scaleX: 1, duration: 0.55, ease: "power2.in" },
          0,
        )
        .to(
          ".preloader-bouncer",
          { scaleX: 1.16, scaleY: 0.8, duration: 0.11 },
          0.55,
        )
        .to(
          ".preloader-bouncer",
          { y: -130, scaleX: 0.94, scaleY: 1.07, duration: 0.46 },
          0.66,
        )
        .to(
          ".preloader-shadow",
          { opacity: 0.12, scaleX: 0.5, duration: 0.46 },
          0.66,
        )
        .to(
          ".preloader-bouncer",
          { y: 0, duration: 0.46, ease: "power2.in" },
          1.12,
        )
        .to(
          ".preloader-shadow",
          { opacity: 0.32, scaleX: 1, duration: 0.46, ease: "power2.in" },
          1.12,
        )
        .to(
          ".preloader-bouncer",
          { scaleX: 1.13, scaleY: 0.84, duration: 0.1 },
          1.58,
        )
        .to(
          ".preloader-bouncer",
          { y: -72, scaleX: 0.96, scaleY: 1.05, duration: 0.34 },
          1.68,
        )
        .to(
          ".preloader-shadow",
          { opacity: 0.16, scaleX: 0.66, duration: 0.34 },
          1.68,
        )
        .to(
          ".preloader-bouncer",
          { y: 0, duration: 0.34, ease: "power2.in" },
          2.02,
        )
        .to(
          ".preloader-shadow",
          { opacity: 0.32, scaleX: 1, duration: 0.34, ease: "power2.in" },
          2.02,
        )
        .to(
          ".preloader-bouncer",
          { scaleX: 1.1, scaleY: 0.88, duration: 0.09 },
          2.36,
        )
        .to(
          ".preloader-bouncer",
          { y: -38, scaleX: 0.98, scaleY: 1.03, duration: 0.25 },
          2.45,
        )
        .to(
          ".preloader-shadow",
          { opacity: 0.2, scaleX: 0.8, duration: 0.25 },
          2.45,
        )
        .to(
          ".preloader-bouncer",
          { y: 0, duration: 0.25, ease: "power2.in" },
          2.7,
        )
        .to(
          ".preloader-shadow",
          { opacity: 0.32, scaleX: 1, duration: 0.25, ease: "power2.in" },
          2.7,
        )
        .to(
          ".preloader-bouncer",
          { scaleX: 1.07, scaleY: 0.92, duration: 0.08 },
          2.95,
        )
        .to(
          ".preloader-bouncer",
          { y: -14, scaleX: 0.99, scaleY: 1.015, duration: 0.16 },
          3.03,
        )
        .to(
          ".preloader-shadow",
          { opacity: 0.24, scaleX: 0.92, duration: 0.16 },
          3.03,
        )
        .to(
          ".preloader-bouncer",
          { y: 0, duration: 0.16, ease: "power2.in" },
          3.19,
        )
        .to(
          ".preloader-shadow",
          { opacity: 0.32, scaleX: 1, duration: 0.16, ease: "power2.in" },
          3.19,
        )
        .to(
          ".preloader-bouncer",
          { scaleX: 1.05, scaleY: 0.95, duration: 0.07 },
          3.35,
        )
        .to(
          ".preloader-bouncer",
          { scaleX: 1, scaleY: 1, duration: 0.22, ease: "power2.out" },
          3.42,
        )
        .to(
          ".preloader-logo",
          {
            x: () => landing.x,
            y: () => landing.y,
            scale: () => landing.scale,
            duration: EXIT_DURATION_S,
            ease: "power3.inOut",
          },
          EXIT_START_S,
        )
        .to(
          ".preloader-wordmark",
          { yPercent: 125, duration: 0.42, ease: "power2.in" },
          EXIT_START_S,
        )
        .to(
          ".preloader-shadow",
          { opacity: 0, duration: 0.22, ease: "power1.out" },
          EXIT_START_S,
        )
        .to(
          ".preloader-backdrop",
          { opacity: 0, duration: 0.3, ease: "power1.out" },
          4.1,
        );
    }, overlay);

    const handleReducedChange = () => {
      if (reducedQuery.matches) {
        timeline?.kill();
        finish(false);
      }
    };

    hardStopTimer = window.setTimeout(() => finish(true), HARD_STOP_MS);
    reducedQuery.addEventListener("change", handleReducedChange);

    return () => {
      finished = true;
      window.clearTimeout(hardStopTimer);
      reducedQuery.removeEventListener("change", handleReducedChange);
      timeline?.kill();
      timeline = null;
      context?.revert();
      context = null;
      delete root.dataset.bootCover;
      unlock();
    };
  }, [active]);

  if (!active) {
    return null;
  }

  return (
    <div
      ref={overlayRef}
      className="preloader"
      role="status"
      aria-live="polite"
      data-preloader
    >
      <span className="sr-only">Memuat halaman {brandName}</span>

      <div className="preloader-backdrop" aria-hidden="true" />
      <div className="preloader-content" aria-hidden="true">
        <div className="preloader-stage">
          <span className="preloader-shadow" />
          <div className="preloader-logo">
            <div className="preloader-bouncer">
              <Image
                src="/images/logo-mark.png"
                alt=""
                width={200}
                height={200}
                sizes="180px"
                className="preloader-logo-img"
              />
            </div>
          </div>
        </div>
        <div className="preloader-wordmark-mask">
          <p className="preloader-wordmark">{brandName}</p>
        </div>
      </div>
    </div>
  );
}
