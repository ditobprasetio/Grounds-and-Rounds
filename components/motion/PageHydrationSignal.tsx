"use client";

import { useEffect } from "react";

export function PageHydrationSignal() {
  useEffect(() => {
    const windowWithFlag = window as Window & { __sitePageHydrated?: boolean };
    windowWithFlag.__sitePageHydrated = true;
    window.dispatchEvent(new CustomEvent("site:page-hydrated"));
  }, []);

  return null;
}
