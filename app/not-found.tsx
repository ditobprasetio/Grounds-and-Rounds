import type { Metadata } from "next";
import Link from "next/link";
import { PageHydrationSignal } from "@/components/motion/PageHydrationSignal";
import { ActionLink } from "@/components/ui/ActionLink";
import { ArrowRightIcon } from "@/components/ui/Icons";
import { getNotFoundContent, getSiteContent } from "@/lib/content";

const notFound = getNotFoundContent();
const site = getSiteContent();

export const metadata: Metadata = {
  title: `${notFound.title} — ${site.brand.name}`,
  robots: {
    index: false,
    follow: false,
  },
};

export default function NotFound() {
  return (
    <main id="konten" className="not-found-section relative overflow-hidden">
      <svg
        className="not-found-court"
        viewBox="0 0 760 460"
        fill="none"
        aria-hidden="true"
        focusable="false"
      >
        <rect x="40" y="40" width="680" height="380" rx="34" />
        <path d="M380 40v380" strokeDasharray="12 16" />
        <path d="M40 170h680M40 290h680" />
        <path d="M140 40v380M620 40v380" />
      </svg>
      <section className="container-shell relative z-10 py-14 sm:py-24">
        <div
          className="not-found-panel mx-auto max-w-3xl text-center"
          data-hero-reveal="fade"
        >
          <span className="score-number mx-auto" aria-hidden="true">
            {notFound.code}
          </span>
          <h1 className="display-title mt-5 text-[clamp(2.4rem,7vw,4.4rem)] text-ink">
            {notFound.title}
          </h1>
          <p className="mx-auto mt-4 max-w-xl leading-relaxed text-muted sm:text-lg">
            {notFound.message}
          </p>
          <div className="mt-7 flex justify-center">
            <ActionLink
              href="/"
              variant="lime"
              icon={<ArrowRightIcon className="h-4 w-4" />}
            >
              {notFound.homeCtaLabel}
            </ActionLink>
          </div>
          <nav
            aria-label={notFound.linksLabel}
            className="mt-8 flex flex-wrap justify-center gap-x-5 gap-y-2"
          >
            {notFound.links.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="not-found-link inline-flex min-h-10 items-center font-bold underline decoration-lime decoration-2 underline-offset-4 transition-colors hover:text-forest"
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </div>
      </section>
      <PageHydrationSignal />
    </main>
  );
}
