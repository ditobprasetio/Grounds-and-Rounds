"use client";

import { usePathname } from "next/navigation";
import { useEffect, useLayoutEffect, useRef } from "react";
import { gsap } from "gsap";

const PRELOADER_DONE_EVENT = "site:preloader-done";
const STAGGER_ORDER = [0, 3, 1, 4, 2, 5, 6, 7];
const LINE_STAGGER_MAX_ORDER = 3;

const useIsomorphicLayoutEffect =
  typeof window !== "undefined" ? useLayoutEffect : useEffect;

type HeroTimelineHolder = { current: gsap.core.Timeline | null };

function prepareStaggerGroup(group: HTMLElement) {
  const items = Array.from(
    group.querySelectorAll<HTMLElement>("[data-stagger-item]"),
  );

  items.forEach((item, index) => {
    const order =
      STAGGER_ORDER[index] ?? Math.min(index, STAGGER_ORDER.length - 1);
    item.style.setProperty("--reveal-order", String(order));
  });
}

function getActiveRevealElements(): HTMLElement[] {
  return Array.from(
    document.querySelectorAll<HTMLElement>("[data-reveal]"),
  ).filter((element) => element.getClientRects().length > 0);
}

function getHeadingText(element: HTMLElement): string {
  if (element.dataset.lineText === undefined) {
    element.dataset.lineText = (element.textContent ?? "")
      .replace(/\s+/g, " ")
      .trim();
  }
  return element.dataset.lineText;
}

function wrapHeadingLines(element: HTMLElement, force: boolean): void {
  const width = element.clientWidth;
  if (width <= 0 || element.getClientRects().length === 0) {
    return;
  }

  const hasWrappers = Boolean(element.querySelector(".line-mask"));
  if (!force && hasWrappers && element.dataset.lineWidth === String(width)) {
    return;
  }

  const text = getHeadingText(element);
  if (text.length === 0) {
    return;
  }

  element.textContent = text;
  const textNode = element.firstChild;
  if (!textNode || textNode.nodeType !== Node.TEXT_NODE) {
    return;
  }

  const lineHeight = Number.parseFloat(getComputedStyle(element).lineHeight);
  const tolerance = Number.isFinite(lineHeight)
    ? Math.max(2, lineHeight * 0.25)
    : 4;

  const words: Array<{ text: string; top: number }> = [];
  const wordPattern = /\S+/g;
  let match: RegExpExecArray | null;

  while ((match = wordPattern.exec(text)) !== null) {
    const range = document.createRange();
    range.setStart(textNode, match.index);
    range.setEnd(textNode, match.index + match[0].length);
    const rect = range.getBoundingClientRect();
    words.push({ text: match[0], top: rect.top });
  }

  if (words.length === 0) {
    return;
  }

  const lines: string[][] = [];
  let currentTop: number | null = null;

  for (const word of words) {
    if (currentTop === null || Math.abs(word.top - currentTop) > tolerance) {
      lines.push([word.text]);
      currentTop = word.top;
    } else {
      lines[lines.length - 1].push(word.text);
    }
  }

  const fragment = document.createDocumentFragment();
  lines.forEach((lineWords, index) => {
    if (index > 0) {
      fragment.appendChild(document.createTextNode(" "));
    }
    const mask = document.createElement("span");
    mask.className = "line-mask";
    const inner = document.createElement("span");
    inner.className = "line-inner";
    inner.style.setProperty(
      "--reveal-order",
      String(Math.min(index, LINE_STAGGER_MAX_ORDER)),
    );
    inner.textContent = lineWords.join(" ");
    mask.appendChild(inner);
    fragment.appendChild(mask);
  });

  element.replaceChildren(fragment);
  element.dataset.lineWidth = String(width);
}

function setupHeadingLineWraps() {
  const elements = Array.from(
    document.querySelectorAll<HTMLElement>("[data-line-reveal]"),
  );

  if (elements.length === 0) {
    return () => {};
  }

  let disposed = false;
  let frame = 0;
  let pendingForce = false;

  const runWrap = (force: boolean) => {
    if (disposed) {
      return;
    }
    for (const element of elements) {
      wrapHeadingLines(element, force);
    }
  };

  const scheduleWrap = (force: boolean) => {
    if (disposed) {
      return;
    }
    pendingForce = pendingForce || force;
    if (frame !== 0) {
      return;
    }
    frame = window.requestAnimationFrame(() => {
      frame = 0;
      const nextForce = pendingForce;
      pendingForce = false;
      runWrap(nextForce);
    });
  };

  runWrap(true);

  let observer: ResizeObserver | null = null;
  if ("ResizeObserver" in window) {
    observer = new ResizeObserver((entries) => {
      const widthChanged = entries.some((entry) => {
        const element = entry.target as HTMLElement;
        return (
          element.clientWidth > 0 &&
          element.dataset.lineWidth !== String(element.clientWidth)
        );
      });
      if (widthChanged) {
        scheduleWrap(true);
      }
    });
    for (const element of elements) {
      if (element.getClientRects().length > 0) {
        observer.observe(element);
      }
    }
  }

  const handleResize = () => scheduleWrap(true);
  window.addEventListener("resize", handleResize, { passive: true });

  if (document.fonts?.ready) {
    document.fonts.ready
      .then(() => {
        if (!disposed) {
          scheduleWrap(true);
        }
      })
      .catch(() => {});
  }

  return () => {
    disposed = true;
    if (frame !== 0) {
      window.cancelAnimationFrame(frame);
      frame = 0;
    }
    observer?.disconnect();
    observer = null;
    window.removeEventListener("resize", handleResize);
  };
}

function setupSmoothSamePageAnchors() {
  const handleClick = (event: MouseEvent) => {
    if (
      event.defaultPrevented ||
      event.button !== 0 ||
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey
    ) {
      return;
    }

    const targetElement = event.target as Element | null;
    const anchor = targetElement?.closest?.("a[href]") as HTMLAnchorElement | null;
    if (
      !anchor ||
      anchor.target === "_blank" ||
      anchor.hasAttribute("download")
    ) {
      return;
    }

    const href = anchor.getAttribute("href");
    if (!href || !href.startsWith("#") || href.length < 2) {
      return;
    }

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    const id = decodeURIComponent(href.slice(1));
    const target = document.getElementById(id);
    if (!target) {
      return;
    }

    event.preventDefault();

    const margin = Number.parseFloat(getComputedStyle(target).scrollMarginTop);
    const top = Math.max(
      0,
      target.getBoundingClientRect().top +
        window.scrollY -
        (Number.isFinite(margin) ? margin : 0),
    );

    window.history.pushState(null, "", `#${id}`);
    window.scrollTo({ top, left: 0, behavior: "smooth" });

    if (id === "konten") {
      if (!target.hasAttribute("tabindex")) {
        target.setAttribute("tabindex", "-1");
        target.addEventListener(
          "blur",
          () => {
            if (target.getAttribute("tabindex") === "-1") {
              target.removeAttribute("tabindex");
            }
          },
          { once: true },
        );
      }
      target.focus({ preventScroll: true });
    }
  };

  document.addEventListener("click", handleClick);
  return () => {
    document.removeEventListener("click", handleClick);
  };
}

function setupScrollReveal({
  isInitial,
  isPopNavigation,
  heroTimelineRef,
}: {
  isInitial: boolean;
  isPopNavigation: boolean;
  heroTimelineRef: HeroTimelineHolder;
}): () => void {
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const root = document.documentElement;

  // Reset every active reveal element before re-arming so a cached route
  // (or the persistent footer) replays reveals on each visit.
  for (const element of getActiveRevealElements()) {
    delete element.dataset.revealState;
  }

  const cleanupLines = setupHeadingLineWraps();

  // Position the new route instantly at the top (or at a route hash target)
  // before measuring/arming reveal elements.
  const hashId = window.location.hash
    ? decodeURIComponent(window.location.hash.slice(1))
    : "";
  const hashTarget = hashId ? document.getElementById(hashId) : null;

  if (!isPopNavigation) {
    if (hashTarget) {
      const margin = Number.parseFloat(
        getComputedStyle(hashTarget).scrollMarginTop,
      );
      const targetTop = Math.max(
        0,
        hashTarget.getBoundingClientRect().top +
          window.scrollY -
          (Number.isFinite(margin) ? margin : 0),
      );
      window.scrollTo(0, targetTop);
    } else if (!isInitial) {
      window.scrollTo(0, 0);
    }
  }

  const runHeroReveal = () => {
    if (reduceMotion.matches) {
      delete root.dataset.heroHold;
      return;
    }

    const heroElements = Array.from(
      document.querySelectorAll<HTMLElement>("[data-hero-reveal]"),
    );
    if (heroElements.length === 0) {
      delete root.dataset.heroHold;
      return;
    }

    const query = <T extends HTMLElement = HTMLElement>(selector: string) =>
      Array.from(document.querySelectorAll<T>(selector));

    const bg = query('[data-hero-reveal="bg"]');
    const lines = query('[data-hero-reveal="line"]');
    const textBlocks = query('[data-hero-reveal="text"]');
    const accents = query(".hero-title .marker-lime");
    const subtitles = query('[data-hero-reveal="subtitle"]');
    const ctas = query('[data-hero-reveal="cta"]');
    const visuals = query('[data-hero-reveal="visual"]');
    const orbits = query('[data-hero-reveal="orbit"]');
    const scores = query('[data-hero-reveal="score"]');
    const mascots = query('[data-hero-reveal="mascot"]');
    const fades = query('[data-hero-reveal="fade"]');

    const timeline = gsap.timeline({
      defaults: { ease: "power3.out" },
      onComplete: () => {
        delete root.dataset.heroHold;
        heroTimelineRef.current = null;
      },
    });
    heroTimelineRef.current = timeline;

    if (bg.length > 0) {
      timeline.fromTo(
        bg,
        { autoAlpha: 0, scale: 0.98 },
        { autoAlpha: 1, scale: 1, duration: 0.4 },
        0,
      );
    }

    if (lines.length > 0) {
      timeline.set(lines, { autoAlpha: 1 }, 0.1);
      timeline.fromTo(
        lines,
        { yPercent: 110 },
        { yPercent: 0, duration: 0.5, stagger: 0.04 },
        0.1,
      );
    }

    if (textBlocks.length > 0) {
      timeline.set(textBlocks, { autoAlpha: 1 }, 0.1);
      textBlocks.forEach((block, index) => {
        const headingLines = Array.from(
          block.querySelectorAll<HTMLElement>(".line-inner"),
        );
        if (headingLines.length === 0) {
          return;
        }
        timeline.fromTo(
          headingLines,
          { yPercent: 112 },
          { yPercent: 0, duration: 0.5, stagger: 0.05 },
          0.1 + index * 0.04,
        );
      });
    }

    if (accents.length > 0) {
      timeline.fromTo(
        accents,
        { backgroundSize: "0% 100%" },
        { backgroundSize: "100% 100%", duration: 0.34 },
        0.26,
      );
    }

    if (subtitles.length > 0) {
      timeline.fromTo(
        subtitles,
        { autoAlpha: 0, y: 18 },
        { autoAlpha: 1, y: 0, duration: 0.4 },
        0.18,
      );
    }

    if (ctas.length > 0) {
      timeline.fromTo(
        ctas,
        { autoAlpha: 0, y: 14 },
        { autoAlpha: 1, y: 0, duration: 0.4 },
        0.24,
      );
    }

    if (visuals.length > 0) {
      timeline.fromTo(
        visuals,
        { autoAlpha: 0, y: 26, scale: 0.97 },
        { autoAlpha: 1, y: 0, scale: 1, duration: 0.48 },
        0.16,
      );
    }

    if (orbits.length > 0) {
      timeline.fromTo(
        orbits,
        { autoAlpha: 0, scale: 0.86 },
        { autoAlpha: 1, scale: 1, duration: 0.34 },
        0.26,
      );
    }

    if (scores.length > 0) {
      timeline.fromTo(
        scores,
        { autoAlpha: 0, y: 12 },
        { autoAlpha: 1, y: 0, duration: 0.34 },
        0.3,
      );
    }

    if (mascots.length > 0) {
      timeline.fromTo(
        mascots,
        { autoAlpha: 0, y: 16, scale: 0.94 },
        { autoAlpha: 1, y: 0, scale: 1, duration: 0.3 },
        0.34,
      );
    }

    if (fades.length > 0) {
      timeline.fromTo(
        fades,
        { autoAlpha: 0, y: 16 },
        { autoAlpha: 1, y: 0, duration: 0.42 },
        0.22,
      );
    }
  };

  const handlePreloaderDone = () => {
    runHeroReveal();
  };

  const resetHeroCleanup = () => {
    if (heroTimelineRef.current) {
      heroTimelineRef.current.kill();
      heroTimelineRef.current = null;
      delete root.dataset.heroHold;
    }
  };

  const elements = getActiveRevealElements();
  let observer: IntersectionObserver | null = null;

  const setAllDone = () => {
    for (const element of elements) {
      element.dataset.revealState = "done";
    }
  };

  if (reduceMotion.matches || !("IntersectionObserver" in window)) {
    setAllDone();
  } else {
    observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            const target = entry.target as HTMLElement;
            target.dataset.revealState = "visible";
            observer?.unobserve(target);
          }
        }
      },
      { threshold: 0.12, rootMargin: "0px 0px -17% 0px" },
    );

    for (const element of elements) {
      if (element.dataset.reveal === "stagger-random") {
        prepareStaggerGroup(element);
      }
      const rect = element.getBoundingClientRect();
      if (rect.top > window.innerHeight * 0.84) {
        element.dataset.revealState = "armed";
        observer.observe(element);
      } else {
        element.dataset.revealState = "done";
      }
    }
  }

  const handleReduceChange = () => {
    if (!reduceMotion.matches) {
      return;
    }
    resetHeroCleanup();
    delete root.dataset.heroHold;
    observer?.disconnect();
    observer = null;
    for (const element of getActiveRevealElements()) {
      element.dataset.revealState = "done";
    }
  };

  window.addEventListener(PRELOADER_DONE_EVENT, handlePreloaderDone);
  reduceMotion.addEventListener("change", handleReduceChange);

  return () => {
    cleanupLines();
    observer?.disconnect();
    observer = null;
    window.removeEventListener(PRELOADER_DONE_EVENT, handlePreloaderDone);
    reduceMotion.removeEventListener("change", handleReduceChange);
    resetHeroCleanup();
  };
}

export function ScrollReveal() {
  const pathname = usePathname();
  const initialPathRef = useRef(pathname);
  const previousPathRef = useRef<string | null>(null);
  const popNavigationRef = useRef(false);
  const hydratedRef = useRef(false);
  const activeCleanupRef = useRef<(() => void) | null>(null);
  const heroTimelineRef = useRef<gsap.core.Timeline | null>(null);

  useEffect(() => {
    const handlePopState = () => {
      popNavigationRef.current = true;
    };
    window.addEventListener("popstate", handlePopState);
    return () => {
      window.removeEventListener("popstate", handlePopState);
    };
  }, []);

  useEffect(() => {
    return setupSmoothSamePageAnchors();
  }, []);

  // Initial setup waits for the page segment to finish hydrating before
  // mutating DOM attributes (reveal states, line wrappers, stagger order), so
  // React's hydration check never sees attributes the server HTML lacks.
  useEffect(() => {
    const windowWithFlag = window as Window & { __sitePageHydrated?: boolean };
    let failSafeTimer = 0;
    let cancelled = false;

    const runInitialSetup = () => {
      if (cancelled || hydratedRef.current) {
        return;
      }
      window.clearTimeout(failSafeTimer);
      window.removeEventListener("site:page-hydrated", runInitialSetup);
      hydratedRef.current = true;
      previousPathRef.current = initialPathRef.current;
      activeCleanupRef.current = setupScrollReveal({
        isInitial: true,
        isPopNavigation: false,
        heroTimelineRef,
      });
    };

    if (windowWithFlag.__sitePageHydrated) {
      failSafeTimer = window.setTimeout(runInitialSetup, 0);
    } else {
      window.addEventListener("site:page-hydrated", runInitialSetup, {
        once: true,
      });
      failSafeTimer = window.setTimeout(runInitialSetup, 1500);
    }

    return () => {
      cancelled = true;
      window.clearTimeout(failSafeTimer);
      window.removeEventListener("site:page-hydrated", runInitialSetup);
      activeCleanupRef.current?.();
      activeCleanupRef.current = null;
      hydratedRef.current = false;
    };
  }, []);

  // Route changes run synchronously before paint so the new page resets
  // reveal state and jumps to top (or hash target) without flashing cached
  // visible states.
  useIsomorphicLayoutEffect(() => {
    if (!hydratedRef.current || previousPathRef.current === pathname) {
      return;
    }

    activeCleanupRef.current?.();
    activeCleanupRef.current = null;

    const isPop = popNavigationRef.current;
    popNavigationRef.current = false;
    previousPathRef.current = pathname;

    activeCleanupRef.current = setupScrollReveal({
      isInitial: false,
      isPopNavigation: isPop,
      heroTimelineRef,
    });
  }, [pathname]);

  useEffect(() => {
    return () => {
      activeCleanupRef.current?.();
      activeCleanupRef.current = null;
    };
  }, []);

  return null;
}
