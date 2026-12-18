import type { Metadata } from "next";
import { RallyTrack } from "@/components/motion/RallyTrack";
import { CtaBand } from "@/components/sections/CtaBand";
import { EventTeaserSection } from "@/components/sections/EventTeaserSection";
import { HeroSection } from "@/components/sections/HeroSection";
import { HighlightsSection } from "@/components/sections/HighlightsSection";
import { LocationSection } from "@/components/sections/LocationSection";
import { MenuTeaserSection } from "@/components/sections/MenuTeaserSection";
import { VibeSection } from "@/components/sections/VibeSection";
import { JsonLd } from "@/components/ui/JsonLd";
import { PageHydrationSignal } from "@/components/motion/PageHydrationSignal";
import { Ticker } from "@/components/ui/Ticker";
import { getBerandaContent } from "@/lib/content";
import {
  createPageMetadata,
  getBusinessJsonLd,
  getDefaultWhatsAppUrl,
  getMapsUrl,
} from "@/lib/site";

const beranda = getBerandaContent();

export const metadata: Metadata = createPageMetadata({
  title: beranda.seo.title,
  description: beranda.seo.description,
  path: "/",
  keywords: beranda.seo.keywords,
});

export default function HomePage() {
  const mapsUrl = getMapsUrl();
  const whatsappUrl = getDefaultWhatsAppUrl();

  return (
    <>
      <main id="konten">
        <HeroSection />
        <Ticker items={beranda.ticker.items} />
        <HighlightsSection />
        <RallyTrack
          title={beranda.rallyStrip.title}
          body={beranda.rallyStrip.body}
          steps={beranda.rallyStrip.steps}
        />
        <MenuTeaserSection />
        <VibeSection />
        <LocationSection />
        <EventTeaserSection />
        <CtaBand
          id="final-cta-title"
          title={beranda.finalCta.title}
          body={beranda.finalCta.body}
          primary={{
            label: beranda.finalCta.locationLabel,
            href: mapsUrl,
            external: true,
          }}
          secondary={{
            label: beranda.finalCta.whatsappLabel,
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
