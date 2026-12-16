import type { Metadata } from "next";
import Link from "next/link";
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
      <div className="not-found-glow" aria-hidden="true" />
      <section className="container-shell relative z-10 py-14 sm:py-24">
        <div className="card-hard mx-auto max-w-3xl p-7 text-center sm:p-12">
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
            className="mt-8 flex flex-wrap justify-center gap-2"
          >
            {notFound.links.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="sticker transition-colors hover:bg-lime"
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </div>
      </section>
    </main>
  );
}
