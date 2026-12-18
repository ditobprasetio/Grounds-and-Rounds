import Image from "next/image";
import { ActionLink } from "@/components/ui/ActionLink";
import { ArrowRightIcon } from "@/components/ui/Icons";
import { RevealText } from "@/components/ui/RevealText";
import { getBerandaContent } from "@/lib/content";

export function EventTeaserSection() {
  const beranda = getBerandaContent();
  const { eventTeaser } = beranda;

  return (
    <section
      className="event-teaser relative overflow-hidden border-y-2 border-ink"
      aria-labelledby="event-teaser-title"
    >
      <div className="container-shell relative z-10 grid items-center gap-8 py-12 sm:py-16 lg:grid-cols-[1.1fr_0.9fr]">
        <div>
          <h2
            id="event-teaser-title"
            className="display-title text-[clamp(2.1rem,5vw,3.8rem)] text-ink"
            data-reveal="text-reveal"
          >
            <RevealText text={eventTeaser.title} />
          </h2>
          <p
            className="mt-4 max-w-xl text-base leading-relaxed text-forest sm:text-lg"
            data-reveal="fade-rise"
            style={{ "--reveal-delay": "80ms" } as React.CSSProperties}
          >
            {eventTeaser.body}
          </p>
          <div
            className="mt-6"
            data-reveal="fade-rise"
            style={{ "--reveal-delay": "130ms" } as React.CSSProperties}
          >
            <ActionLink
              href="/event"
              variant="dark"
              icon={<ArrowRightIcon className="h-4 w-4" />}
            >
              {eventTeaser.ctaLabel}
            </ActionLink>
          </div>
        </div>

        <div
          className="relative hidden justify-end sm:flex"
          aria-hidden="true"
          data-reveal="image-reveal"
        >
          <div className="event-teaser-blob">
            <Image
              src="/images/logo-mark.png"
              alt=""
              width={260}
              height={260}
              sizes="260px"
              className="mascot-bob h-full w-full object-contain"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
