import Image from "next/image";
import Link from "next/link";
import { HeaderNav } from "@/components/layout/HeaderNav";
import { getSiteContent } from "@/lib/content";
import { getMapsUrl } from "@/lib/site";

export function SiteHeader() {
  const site = getSiteContent();
  const mapsUrl = getMapsUrl();

  return (
    <header id="top" className="site-header">
      <a href="#konten" className="skip-link">
        {site.nav.skipLink}
      </a>
      <div className="container-shell flex h-[72px] items-center justify-between gap-3">
        <Link href="/" className="brand-lockup">
          <span className="brand-mark">
            <Image
              src="/images/logo-mark.png"
              alt=""
              width={48}
              height={48}
              sizes="44px"
              className="h-full w-full object-contain"
            />
          </span>
          <span className="brand-word">{site.brand.shortName}</span>
          <span className="sr-only">
            {" "}
            — {site.nav.items[0]?.label ?? ""}
          </span>
        </Link>

        <HeaderNav
          items={site.nav.items}
          ariaLabel={site.nav.headerAriaLabel}
          openMenuLabel={site.nav.openMenuLabel}
          closeMenuLabel={site.nav.closeMenuLabel}
          locationCta={site.nav.locationCta}
          mapsUrl={mapsUrl}
        />
      </div>
    </header>
  );
}
