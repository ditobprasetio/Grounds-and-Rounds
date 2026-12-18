import type { Metadata } from "next";
import { PageHydrationSignal } from "@/components/motion/PageHydrationSignal";
import { CtaBand } from "@/components/sections/CtaBand";
import {
  EventFaqSection,
  EventHero,
  EventTypesSection,
  EventsListSection,
} from "@/components/sections/EventSections";
import { getEventContent } from "@/lib/content";
import { buildWhatsAppUrl, createPageMetadata } from "@/lib/site";

const event = getEventContent();

export const metadata: Metadata = createPageMetadata({
  title: event.seo.title,
  description: event.seo.description,
  path: "/event",
  keywords: event.seo.keywords,
});

export default function EventPage() {
  const whatsappUrl = buildWhatsAppUrl(event.whatsapp.messageTemplate);

  return (
    <main id="konten">
      <EventHero />
      <EventsListSection />
      <EventTypesSection />
      <EventFaqSection />
      <CtaBand
        id="event-cta-title"
        title={event.finalCta.title}
        body={event.finalCta.body}
        primary={{
          label: event.finalCta.buttonLabel,
          href: whatsappUrl,
          external: true,
        }}
      />
            <PageHydrationSignal />
      </main>
  );
}
