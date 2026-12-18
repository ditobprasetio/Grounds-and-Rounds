import type { Metadata } from "next";
import { MenuCategoryNav } from "@/components/motion/MenuCategoryNav";
import { PageHydrationSignal } from "@/components/motion/PageHydrationSignal";
import { CtaBand } from "@/components/sections/CtaBand";
import { MenuGallery, MenuHero, MenuList } from "@/components/sections/MenuSections";
import { getMenuContent, getSiteContent } from "@/lib/content";
import {
  buildWhatsAppUrl,
  createPageMetadata,
  getMapsUrl,
} from "@/lib/site";

const menu = getMenuContent();

export const metadata: Metadata = createPageMetadata({
  title: menu.seo.title,
  description: menu.seo.description,
  path: "/menu",
  keywords: menu.seo.keywords,
});

export default function MenuPage() {
  const site = getSiteContent();
  const mapsUrl = getMapsUrl();
  const whatsappUrl = buildWhatsAppUrl(site.whatsapp.defaultMessage);
  const categoryLinks = menu.categories.map((category) => ({
    id: category.id,
    navLabel: category.navLabel,
  }));

  return (
    <main id="konten">
      <MenuHero />
      <MenuCategoryNav categories={categoryLinks} label={menu.categoriesLabel} />
      <MenuList />
      <MenuGallery />
      <CtaBand
        id="menu-cta-title"
        title={menu.cta.title}
        body={menu.cta.body}
        note={menu.cta.note}
        primary={{
          label: menu.cta.locationLabel,
          href: mapsUrl,
          external: true,
        }}
        secondary={{
          label: menu.cta.whatsappLabel,
          href: whatsappUrl,
          external: true,
        }}
      />
            <PageHydrationSignal />
      </main>
  );
}
