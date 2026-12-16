"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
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
  const [open, setOpen] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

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
      <nav aria-label={ariaLabel} className="desktop-nav items-center gap-1">
        {items.map((item) => {
          const active = isActivePath(pathname, item.href);
          return (
            <Link
              key={item.href}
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
          <ul className="flex flex-col">
            {items.map((item) => {
              const active = isActivePath(pathname, item.href);
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="mobile-nav-link"
                    aria-current={active ? "page" : undefined}
                    onClick={() => setOpen(false)}
                  >
                    <span className="flex items-center gap-2.5">
                      {active ? (
                        <span className="mobile-nav-marker" aria-hidden="true" />
                      ) : null}
                      <span>{item.label}</span>
                    </span>
                    <ArrowUpRightIcon className="h-4 w-4" />
                  </Link>
                </li>
              );
            })}
          </ul>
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
