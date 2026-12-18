import type { Metadata } from "next";
import { PageHydrationSignal } from "@/components/motion/PageHydrationSignal";
import { CtaBand } from "@/components/sections/CtaBand";
import {
  FacilitiesSection,
  GallerySection,
  StorySection,
  TentangHero,
  TentangLocationSection,
  TentangVideos,
} from "@/components/sections/TentangSections";
import { JsonLd } from "@/components/ui/JsonLd";
import { getTentangContent } from "@/lib/content";
import {
  createPageMetadata,
  getBusinessJsonLd,
  getDefaultWhatsAppUrl,
  getMapsUrl,
} from "@/lib/site";

const tentang = getTentangContent();

export const metadata: Metadata = createPageMetadata({
  title: tentang.seo.title,
  description: tentang.seo.description,
  path: "/tentang",
  keywords: tentang.seo.keywords,
});

export default function TentangPage() {
  const mapsUrl = getMapsUrl();
  const whatsappUrl = getDefaultWhatsAppUrl();

  return (
    <>
      <main id="konten">
        <TentangHero />
        <StorySection />
        <GallerySection />
        <TentangVideos />
        <FacilitiesSection />
        <TentangLocationSection />
        <CtaBand
          id="tentang-cta-title"
          title={tentang.cta.title}
          body={tentang.cta.body}
          primary={{
            label: tentang.cta.locationLabel,
            href: mapsUrl,
            external: true,
          }}
          secondary={{
            label: tentang.cta.whatsappLabel,
            href: whatsappUrl,
            external: true,
          }}
        />
              <PageHydrationSignal />
      </main>
      <JsonLd data={getBusinessJsonLd()} />
    </>
  );
}
