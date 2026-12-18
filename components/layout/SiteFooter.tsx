import Image from "next/image";
import Link from "next/link";
import {
  ArrowUpRightIcon,
  ClockIcon,
  InstagramIcon,
  MapPinIcon,
  WhatsAppIcon,
} from "@/components/ui/Icons";
import { getSiteContent } from "@/lib/content";
import {
  getDefaultWhatsAppUrl,
  getFullAddress,
  getInstagramUrl,
  getMapsUrl,
} from "@/lib/site";

export function SiteFooter() {
  const site = getSiteContent();
  const mapsUrl = getMapsUrl();
  const whatsappUrl = getDefaultWhatsAppUrl();
  const instagramUrl = getInstagramUrl();
  const fullAddress = getFullAddress();

  return (
    <footer className="site-footer on-dark relative overflow-hidden">
      <div className="container-shell relative z-10 py-14 sm:py-20">
        <div
          className="grid gap-10 border-b border-[var(--line-light)] pb-10 lg:grid-cols-[1.05fr_1fr]"
          data-reveal="stagger-random"
        >
          <div data-stagger-item>
            <div className="flex items-center gap-3">
              <span className="footer-logo">
                <Image
                  src="/images/logo-mark.png"
                  alt={site.brand.logo.alt}
                  width={64}
                  height={64}
                  sizes="56px"
                  className="h-full w-full object-contain"
                />
              </span>
              <p className="display-title text-3xl text-paper sm:text-4xl">
                {site.brand.name}
              </p>
            </div>
            <p className="mt-4 max-w-md text-paper/75">{site.footer.tagline}</p>
            <p className="mt-5 inline-flex items-center gap-2 rounded-full border-2 border-lime px-4 py-2 font-mono text-xs font-bold uppercase tracking-[0.08em] text-lime">
              <ClockIcon className="h-4 w-4" />
              <span>
                {site.hours.label} · {site.hours.time}
              </span>
            </p>
          </div>

          <div className="grid gap-8 sm:grid-cols-3">
            <div data-stagger-item>
              <h2 className="footer-heading">{site.footer.exploreTitle}</h2>
              <ul className="mt-4 space-y-2.5">
                {site.nav.items.map((item) => (
                  <li key={item.href}>
                    <Link href={item.href} className="footer-link">
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div data-stagger-item>
              <h2 className="footer-heading">{site.footer.visitTitle}</h2>
              <p className="mt-4 flex gap-2 text-sm leading-relaxed text-paper/75">
                <MapPinIcon className="mt-0.5 h-4 w-4 shrink-0 text-lime" />
                <span>{fullAddress}</span>
              </p>
              <a
                href={mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="footer-link mt-3 inline-flex items-center gap-1.5 text-lime"
              >
                <span>{site.footer.mapsCta}</span>
                <ArrowUpRightIcon className="h-3.5 w-3.5" />
                <span className="sr-only"> (membuka tab baru)</span>
              </a>
            </div>

            <div data-stagger-item>
              <h2 className="footer-heading">{site.footer.contactTitle}</h2>
              <ul className="mt-4 space-y-2">
                <li>
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="footer-link inline-flex items-center gap-2"
                  >
                    <WhatsAppIcon className="h-4 w-4 shrink-0 text-lime" />
                    <span className="font-semibold">{site.footer.whatsappCta}</span>
                    <span className="sr-only"> (membuka tab baru)</span>
                  </a>
                </li>
                <li>
                  <a
                    href={instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="footer-link inline-flex items-center gap-2"
                  >
                    <InstagramIcon className="h-4 w-4 shrink-0 text-lime" />
                    <span className="font-semibold">{site.footer.instagramCta}</span>
                    <span className="sr-only"> (membuka tab baru)</span>
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="footer-mega-mask" data-reveal="wordmark">
          <p className="footer-mega" aria-hidden="true">
            <span className="footer-mega-inner">{site.brand.name}</span>
          </p>
        </div>

        <div className="flex flex-col gap-3 pt-6 text-sm text-paper/65 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
            <p>{site.footer.copyright}</p>
            <Link
              href="/privasi"
              className="footer-link underline decoration-lime decoration-2 underline-offset-4"
            >
              {site.footer.privacyLabel}
            </Link>
          </div>
          <a href="#konten" className="footer-link inline-flex items-center gap-1.5">
            <span>{site.footer.backToTop}</span>
            <span aria-hidden="true">↑</span>
          </a>
        </div>
      </div>
    </footer>
  );
}
