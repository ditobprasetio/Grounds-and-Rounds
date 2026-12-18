"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from "react";
import {
  ArrowUpRightIcon,
  CloseIcon,
  MenuIcon,
} from "@/components/ui/Icons";
import type { NavItem } from "@/types/content";

type HeaderNavProps = {
  items: NavItem[];
  ariaLabel: string;
  openMenuLabel: string;
  closeMenuLabel: string;
  locationCta: string;
  mapsUrl: string;
};

type IndicatorState = {
  href: string;
  x: number;
  y: number;
  width: number;
  height: number;
};

const useIsomorphicLayoutEffect =
  typeof window !== "undefined" ? useLayoutEffect : useEffect;

function isActivePath(pathname: string, href: string): boolean {
  if (href === "/") {
    return pathname === "/";
  }
  return pathname === href || pathname.startsWith(`${href}/`);
}

export function HeaderNav({
  items,
  ariaLabel,
  openMenuLabel,
  closeMenuLabel,
  locationCta,
  mapsUrl,
}: HeaderNavProps) {
  const pathname = usePathname();
  const activeHref = items.find((item) => isActivePath(pathname, item.href))?.href ?? "";
  const [open, setOpen] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const desktopNavRef = useRef<HTMLElement>(null);
  const desktopIndicatorRef = useRef<HTMLSpanElement>(null);
  const desktopLinkRefs = useRef<Record<string, HTMLAnchorElement | null>>({});
  const previousDesktopRef = useRef<IndicatorState | null>(null);
  const mobileListRef = useRef<HTMLUListElement>(null);
  const mobileIndicatorRef = useRef<HTMLSpanElement>(null);
  const mobileLinkRefs = useRef<Record<string, HTMLAnchorElement | null>>({});
  const previousMobileRef = useRef<{ href: string; y: number; height: number } | null>(
    null,
  );

  useIsomorphicLayoutEffect(() => {
    const nav = desktopNavRef.current;
    const indicator = desktopIndicatorRef.current;
    const link = activeHref ? desktopLinkRefs.current[activeHref] : null;
    if (!nav || !indicator || !link) {
      return;
    }

    const navRect = nav.getBoundingClientRect();
    const linkRect = link.getBoundingClientRect();
    if (navRect.width <= 0 || linkRect.width <= 0) {
      indicator.style.opacity = "0";
      return;
    }

    const next: IndicatorState = {
      href: activeHref,
      x: linkRect.left - navRect.left,
      y: linkRect.top - navRect.top,
      width: linkRect.width,
      height: linkRect.height,
    };

    indicator.style.opacity = "1";
    indicator.style.width = `${next.width}px`;
    indicator.style.height = `${next.height}px`;
    const toTransform = `translate3d(${next.x}px, ${next.y}px, 0) scaleX(1)`;
    indicator.style.transform = toTransform;

    const previous = previousDesktopRef.current;
    if (previous && previous.href !== next.href) {
      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (!reduced) {
        const fromTransform = `translate3d(${previous.x}px, ${previous.y}px, 0) scaleX(${previous.width / next.width})`;
        indicator.animate(
          [{ transform: fromTransform }, { transform: toTransform }],
          {
            duration: 380,
            easing: "cubic-bezier(0.22, 1, 0.36, 1)",
          },
        );
      }
    }

    previousDesktopRef.current = next;
  }, [activeHref, pathname, items]);

  useIsomorphicLayoutEffect(() => {
    if (!open) {
      return;
    }

    const list = mobileListRef.current;
    const indicator = mobileIndicatorRef.current;
    const link = activeHref ? mobileLinkRefs.current[activeHref] : null;
    if (!list || !indicator || !link) {
      return;
    }

    const listRect = list.getBoundingClientRect();
    const linkRect = link.getBoundingClientRect();
    if (listRect.width <= 0 || linkRect.width <= 0) {
      return;
    }

    const nextY = linkRect.top - listRect.top;
    const nextHeight = linkRect.height;
    indicator.style.width = `${listRect.width}px`;
    indicator.style.height = `${nextHeight}px`;
    const toTransform = `translate3d(0, ${nextY}px, 0)`;
    indicator.style.opacity = "1";
    indicator.style.transform = toTransform;

    const previous = previousMobileRef.current;
    if (
      previous &&
      previous.href !== activeHref &&
      !window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      indicator.animate(
        [
          { transform: `translate3d(0, ${previous.y}px, 0)` },
          { transform: toTransform },
        ],
        {
          duration: 320,
          easing: "cubic-bezier(0.22, 1, 0.36, 1)",
        },
      );
    }

    previousMobileRef.current = {
      href: activeHref,
      y: nextY,
      height: nextHeight,
    };
  }, [open, activeHref]);

  useEffect(() => {
    const syncOnResize = () => {
      const nav = desktopNavRef.current;
      const indicator = desktopIndicatorRef.current;
      const link = activeHref ? desktopLinkRefs.current[activeHref] : null;
      if (!nav || !indicator || !link) {
        return;
      }
      const navRect = nav.getBoundingClientRect();
      const linkRect = link.getBoundingClientRect();
      if (navRect.width <= 190 || linkRect.width <= 0) {
        indicator.style.opacity = "0";
        return;
      }
      const next: IndicatorState = {
        href: activeHref,
        x: linkRect.left - navRect.left,
        y: linkRect.top - navRect.top,
        width: linkRect.width,
        height: linkRect.height,
      };
      indicator.style.opacity = "1";
      indicator.style.width = `${next.width}px`;
      indicator.style.height = `${next.height}px`;
      indicator.style.transform = `translate3d(${next.x}px, ${next.y}px, 0) scaleX(1)`;
      previousDesktopRef.current = next;

      if (open) {
        const list = mobileListRef.current;
        const mobileIndicator = mobileIndicatorRef.current;
        const mobileLink = activeHref ? mobileLinkRefs.current[activeHref] : null;
        if (list && mobileIndicator && mobileLink) {
          const listRect = list.getBoundingClientRect();
          const mobileLinkRect = mobileLink.getBoundingClientRect();
          const nextY = mobileLinkRect.top - listRect.top;
          mobileIndicator.style.width = `${listRect.width}px`;
          mobileIndicator.style.height = `${mobileLinkRect.height}px`;
          mobileIndicator.style.transform = `translate3d(0, ${nextY}px, 0)`;
          previousMobileRef.current = {
            href: activeHref,
            y: nextY,
            height: mobileLinkRect.height,
          };
        }
      }
    };

    let resizeFrame = 0;
    const scheduleResize = () => {
      if (resizeFrame !== 0) {
        return;
      }
      resizeFrame = window.requestAnimationFrame(() => {
        resizeFrame = 0;
        syncOnResize();
      });
    };

    let observer: ResizeObserver | null = null;
    if ("ResizeObserver" in window && desktopNavRef.current) {
      observer = new ResizeObserver(scheduleResize);
      observer.observe(desktopNavRef.current);
    }
    window.addEventListener("resize", scheduleResize, { passive: true });

    return () => {
      if (resizeFrame !== 0) {
        window.cancelAnimationFrame(resizeFrame);
      }
      observer?.disconnect();
      window.removeEventListener("resize", scheduleResize);
    };
  }, [activeHref, open]);

  useEffect(() => {
    if (!open) {
      return;
    }

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOpen(false);
        toggleRef.current?.focus();
      }
    }

    function handlePointerDown(event: PointerEvent) {
      const target = event.target as Node | null;
      if (
        target &&
        !panelRef.current?.contains(target) &&
        !toggleRef.current?.contains(target)
      ) {
        setOpen(false);
      }
    }

    document.addEventListener("keydown", handleKeyDown);
    document.addEventListener("pointerdown", handlePointerDown);
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("pointerdown", handlePointerDown);
    };
  }, [open]);

  return (
    <div className="flex items-center gap-2">
      <nav
        ref={desktopNavRef}
        aria-label={ariaLabel}
        className="desktop-nav relative items-center gap-1"
      >
        <span
          ref={desktopIndicatorRef}
          className="nav-indicator"
          aria-hidden="true"
        />
        {items.map((item) => {
          const active = isActivePath(pathname, item.href);
          return (
            <Link
              key={item.href}
              ref={(node) => {
                desktopLinkRefs.current[item.href] = node;
              }}
              href={item.href}
              className="nav-link"
              aria-current={active ? "page" : undefined}
            >
              {item.label}
            </Link>
          );
        })}
      </nav>

      <a
        href={mapsUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="btn btn-lime header-cta"
      >
        <span>{locationCta}</span>
        <span className="btn-icon" aria-hidden="true">
          <ArrowUpRightIcon className="h-4 w-4" />
        </span>
        <span className="sr-only"> (membuka tab baru)</span>
      </a>

      <button
        ref={toggleRef}
        type="button"
        className="menu-toggle menu-toggle-visible"
        aria-expanded={open}
        aria-controls="mobile-nav"
        aria-label={open ? closeMenuLabel : openMenuLabel}
        onClick={() => setOpen((value) => !value)}
      >
        {open ? <CloseIcon className="h-5 w-5" /> : <MenuIcon className="h-5 w-5" />}
      </button>

      <div ref={panelRef} id="mobile-nav" className="mobile-panel" hidden={!open}>
        <nav aria-label={ariaLabel}>
          <div className="relative">
            <span
              ref={mobileIndicatorRef}
              className="mobile-nav-indicator"
              aria-hidden="true"
            />
            <ul ref={mobileListRef} className="flex flex-col">
              {items.map((item) => {
              const active = isActivePath(pathname, item.href);
              return (
                <li key={item.href} className="relative">
                  <Link
                    ref={(node) => {
                      mobileLinkRefs.current[item.href] = node;
                    }}
                    href={item.href}
                    className="mobile-nav-link"
                    aria-current={active ? "page" : undefined}
                    onClick={() => setOpen(false)}
                  >
                    <span>{item.label}</span>
                    <ArrowUpRightIcon className="h-4 w-4" />
                  </Link>
                </li>
              );
            })}
            </ul>
          </div>
        </nav>
        <a
          href={mapsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="btn btn-lime mt-5 w-full"
          onClick={() => setOpen(false)}
        >
          <span>{locationCta}</span>
          <span className="btn-icon" aria-hidden="true">
            <ArrowUpRightIcon className="h-4 w-4" />
          </span>
          <span className="sr-only"> (membuka tab baru)</span>
        </a>
      </div>
    </div>
  );
}
