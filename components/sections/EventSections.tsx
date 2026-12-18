import Image from "next/image";
import { ActionLink } from "@/components/ui/ActionLink";
import {
  ArrowRightIcon,
  MapPinIcon,
  PlusIcon,
  WhatsAppIcon,
} from "@/components/ui/Icons";
import { RevealText } from "@/components/ui/RevealText";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { getEventContent } from "@/lib/content";
import { buildWhatsAppUrl } from "@/lib/site";

function EventBall() {
  return (
    <svg viewBox="0 0 64 64" aria-hidden="true" focusable="false" className="h-full w-full">
      <circle cx="32" cy="32" r="28" fill="var(--lime)" stroke="var(--ink)" strokeWidth="3" />
      <path
        d="M11 21c14 5 27 16 33 38M53 21c-14 5-27 16-33 38"
        fill="none"
        stroke="var(--ink)"
        strokeWidth="3"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function EventHero() {
  const event = getEventContent();
  const { hero } = event;
  const whatsappUrl = buildWhatsAppUrl(event.whatsapp.messageTemplate);

  return (
    <section className="event-hero relative overflow-hidden">
      <div className="container-shell relative z-10 grid items-center gap-12 pb-14 pt-10 sm:pb-20 sm:pt-14 lg:grid-cols-[1.08fr_0.92fr]">
        <div>
          <h1
            className="display-title text-[clamp(2.7rem,7vw,5.4rem)] text-ink"
            data-hero-reveal="text"
          >
            <RevealText text={hero.title} />
          </h1>
          <p
            className="mt-5 max-w-xl text-base leading-relaxed text-muted sm:text-lg"
            data-hero-reveal="subtitle"
          >
            {hero.subtitle}
          </p>
          <div className="mt-7 flex flex-wrap gap-3" data-hero-reveal="cta">
            <ActionLink
              href={whatsappUrl}
              external
              variant="lime"
              icon={<WhatsAppIcon className="h-4 w-4" />}
            >
              {hero.primaryCtaLabel}
            </ActionLink>
            <ActionLink
              href="#jenis-event"
              variant="outline"
              icon={<ArrowRightIcon className="h-4 w-4" />}
            >
              {hero.secondaryCtaLabel}
            </ActionLink>
          </div>
          <p
            className="mt-5 flex max-w-xl items-start gap-2 text-sm font-medium leading-relaxed text-forest"
            data-hero-reveal="fade"
          >
            <MapPinIcon className="mt-0.5 h-4 w-4 shrink-0" />
            <span>{hero.note}</span>
          </p>
        </div>

        <div className="event-hero-art" data-hero-reveal="visual" aria-hidden="true">
          <svg viewBox="0 0 420 420" className="event-court-svg" fill="none">
            <rect x="36" y="36" width="348" height="348" rx="34" stroke="var(--forest)" strokeWidth="3" />
            <path d="M210 36v348" stroke="var(--forest)" strokeWidth="3" strokeDasharray="10 12" />
            <path d="M36 150h348M36 270h348" stroke="var(--forest)" strokeWidth="3" opacity="0.5" />
            <path d="M120 36v348M300 36v348" stroke="var(--forest)" strokeWidth="3" opacity="0.5" />
          </svg>
          <div className="event-hero-blob">
            <Image
              src="/images/logo-mark.png"
              alt=""
              width={280}
              height={280}
              sizes="280px"
              className="mascot-bob h-full w-full object-contain"
            />
          </div>
          <div className="event-hero-ball event-ball-bounce">
            <EventBall />
          </div>
        </div>
      </div>
    </section>
  );
}

export function EventsListSection() {
  const event = getEventContent();
  const { emptyState, events, eventsSectionTitle } = event;
  const whatsappUrl = buildWhatsAppUrl(event.whatsapp.messageTemplate);

  if (events.length > 0) {
    return (
      <section
        className="events-list-section section-pad"
        aria-labelledby="events-list-title"
      >
        <div className="container-shell">
          <SectionHeading
            id="events-list-title"
            title={eventsSectionTitle}
          />
          <div
            className="mt-8 grid gap-5 md:grid-cols-2"
            data-reveal="stagger-random"
          >
            {events.map((item, index) => (
              <article
                key={item.id ?? `${item.title}-${index}`}
                className="event-item border-t-2 border-ink pt-5"
                data-stagger-item
              >
                <p className="font-mono text-[13px] font-bold text-green">
                  {item.date}
                </p>
                <h3 className="mt-2 font-display text-2xl font-extrabold">{item.title}</h3>
                <p className="mt-3 leading-relaxed text-muted">{item.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="events-list-section pb-12 pt-4 sm:pb-16" aria-labelledby="event-empty-title">
      <div className="container-shell">
        <div className="event-empty card-hard" data-reveal="image-reveal">
          <div className="min-w-0">
            <h2
              id="event-empty-title"
              className="display-title text-[clamp(2rem,4.5vw,3.4rem)] text-ink"
            >
              {emptyState.title}
            </h2>
            <p className="mt-4 max-w-lg text-base leading-relaxed text-muted sm:text-lg">
              {emptyState.body}
            </p>
            <div className="mt-6 empty-cta-wrap">
              <ActionLink
                href={whatsappUrl}
                external
                variant="dark"
                icon={<WhatsAppIcon className="h-4 w-4" />}
              >
                {emptyState.ctaLabel}
              </ActionLink>
            </div>
          </div>

          <div
            className="event-empty-art min-w-0"
            role="img"
            aria-label={emptyState.illustrationAlt}
          >
            <svg viewBox="0 0 320 260" className="event-empty-court" fill="none" aria-hidden="true">
              <rect x="16" y="22" width="288" height="216" rx="22" stroke="var(--lime)" strokeWidth="3" />
              <path d="M160 22v216" stroke="var(--lime)" strokeWidth="3" strokeDasharray="8 10" />
              <path d="M16 110h288M16 150h288" stroke="var(--lime)" strokeWidth="3" opacity="0.65" />
              <path d="M86 22v216M234 22v216" stroke="var(--lime)" strokeWidth="2" opacity="0.5" />
            </svg>
            <div className="event-empty-mascot">
              <Image
                src="/images/logo-mark.png"
                alt=""
                width={220}
                height={220}
                sizes="(min-width: 1024px) 220px, 160px"
                className="mascot-bob h-full w-full object-contain"
              />
            </div>
            <div className="event-empty-ball event-ball-bounce">
              <EventBall />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function EventTypesSection() {
  const { eventTypes } = getEventContent();

  return (
    <section
      id="jenis-event"
      className="event-types-section section-pad relative overflow-hidden"
      aria-labelledby="event-types-title"
    >
      <div className="container-shell relative z-10">
        <SectionHeading
          id="event-types-title"
          title={eventTypes.title}
          body={eventTypes.body}
        />
        <div
          className="event-types-list mt-10 grid gap-x-10 gap-y-8 sm:grid-cols-2"
          data-reveal="stagger-random"
        >
          {eventTypes.items.map((item) => (
            <article
              key={item.title}
              className="event-type-item"
              data-stagger-item
            >
              <h3 className="font-display text-2xl font-extrabold leading-tight">
                {item.title}
              </h3>
              <p className="mt-2 leading-relaxed text-muted">{item.text}</p>
            </article>
          ))}
        </div>
        <p className="event-types-note">
          <span className="mt-1.5 inline-block h-2.5 w-2.5 shrink-0 rounded-full border-2 border-ink bg-lime" />
          <span>{eventTypes.note}</span>
        </p>
      </div>
    </section>
  );
}

export function EventFaqSection() {
  const { faq } = getEventContent();

  return (
    <section id="faq" className="faq-section section-pad" aria-labelledby="faq-title">
      <div className="container-shell grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
        <div>
          <SectionHeading id="faq-title" title={faq.title} />
        </div>

        <div className="faq-list" data-reveal="stagger-random">
          {faq.items.map((item) => (
            <details
              key={item.question}
              className="faq-item"
              data-stagger-item
            >
              <summary>
                <span className="faq-question">{item.question}</span>
                <span className="faq-icon" aria-hidden="true">
                  <PlusIcon className="h-4 w-4" />
                </span>
              </summary>
              <div className="faq-answer">
                <p>{item.answer}</p>
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
