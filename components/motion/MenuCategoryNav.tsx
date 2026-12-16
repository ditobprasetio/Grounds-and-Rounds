"use client";

import { useEffect, useRef, useState } from "react";

type CategoryLink = {
  id: string;
  navLabel: string;
};

type MenuCategoryNavProps = {
  categories: CategoryLink[];
  label: string;
};

export function MenuCategoryNav({ categories, label }: MenuCategoryNavProps) {
  const [active, setActive] = useState(categories[0]?.id ?? "");
  const listRef = useRef<HTMLUListElement>(null);
  const chipRefs = useRef<Record<string, HTMLAnchorElement | null>>({});
  const lockedIdRef = useRef<string | null>(null);
  const scrollSettledRef = useRef(false);
  const settleTimerRef = useRef<number | null>(null);

  useEffect(() => {
    if (categories.length === 0) {
      return;
    }

    let frame = 0;

    const computeActive = () => {
      frame = 0;
      if (lockedIdRef.current) {
        return;
      }

      const headerOffset = 150;
      const referenceY = Math.max(headerOffset, window.innerHeight * 0.3);
      const maxVisibleHeight = Math.max(1, window.innerHeight - headerOffset);

      let bestId = categories[0]?.id ?? "";
      let bestScore = Number.NEGATIVE_INFINITY;

      for (const category of categories) {
        const element = document.getElementById(category.id);
        if (!element) {
          continue;
        }
        const rect = element.getBoundingClientRect();
        const visibleTop = Math.max(rect.top, 0);
        const visibleBottom = Math.min(rect.bottom, window.innerHeight);
        const visibleHeight = Math.max(0, visibleBottom - visibleTop);
        const visibleRatio = visibleHeight / Math.min(Math.max(rect.height, 1), maxVisibleHeight);
        const topDistance = Math.abs(rect.top - referenceY);
        const score = visibleRatio * 10000 - topDistance;

        if (score > bestScore) {
          bestScore = score;
          bestId = category.id;
        }
      }

      if (bestId) {
        setActive((previous) => (previous === bestId ? previous : bestId));
      }
    };

    const schedule = () => {
      if (frame !== 0) {
        return;
      }
      frame = window.requestAnimationFrame(computeActive);
    };

    const handleScroll = () => {
      if (lockedIdRef.current) {
        if (scrollSettledRef.current) {
          lockedIdRef.current = null;
          scrollSettledRef.current = false;
        } else {
          if (settleTimerRef.current !== null) {
            window.clearTimeout(settleTimerRef.current);
          }
          settleTimerRef.current = window.setTimeout(() => {
            scrollSettledRef.current = true;
            settleTimerRef.current = null;
          }, 140);
          return;
        }
      }
      schedule();
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", schedule);
    schedule();

    return () => {
      if (frame !== 0) {
        window.cancelAnimationFrame(frame);
      }
      if (settleTimerRef.current !== null) {
        window.clearTimeout(settleTimerRef.current);
        settleTimerRef.current = null;
      }
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", schedule);
    };
  }, [categories]);

  useEffect(() => {
    if (!active) {
      return;
    }
    const list = listRef.current;
    const chip = chipRefs.current[active];
    if (!list || !chip) {
      return;
    }
    const target = Math.max(0, chip.offsetLeft - (list.clientWidth - chip.offsetWidth) / 2);
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    list.scrollTo({ left: target, behavior: reduced ? "auto" : "smooth" });
  }, [active]);

  function handleChipClick(id: string) {
    lockedIdRef.current = id;
    scrollSettledRef.current = false;
    setActive(id);
    if (settleTimerRef.current !== null) {
      window.clearTimeout(settleTimerRef.current);
    }
    settleTimerRef.current = window.setTimeout(() => {
      scrollSettledRef.current = true;
      settleTimerRef.current = null;
    }, 200);
  }

  return (
    <nav className="menu-nav" aria-label={label}>
      <div className="container-shell">
        <ul ref={listRef} className="menu-nav-list no-scrollbar">
          {categories.map((category) => (
            <li key={category.id}>
              <a
                ref={(node) => {
                  chipRefs.current[category.id] = node;
                }}
                href={`#${category.id}`}
                className="menu-chip"
                aria-current={active === category.id ? "location" : undefined}
                onClick={() => handleChipClick(category.id)}
              >
                {category.navLabel}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
}
