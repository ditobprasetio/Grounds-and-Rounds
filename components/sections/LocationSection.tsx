import { ActionLink } from "@/components/ui/ActionLink";
import { GoogleMapEmbed } from "@/components/ui/GoogleMapEmbed";
import {
  ArrowUpRightIcon,
  ClockIcon,
  MapPinIcon,
  WhatsAppIcon,
} from "@/components/ui/Icons";
import { RevealText } from "@/components/ui/RevealText";
import { getBerandaContent, getSiteContent } from "@/lib/content";
import { getDefaultWhatsAppUrl, getFullAddress, getMapsUrl } from "@/lib/site";

export function LocationSection() {
  const beranda = getBerandaContent();
  const site = getSiteContent();
  const { location } = beranda;
  const mapsUrl = getMapsUrl();
  const whatsappUrl = getDefaultWhatsAppUrl();
  const fullAddress = getFullAddress();

  return (
    <section
      className="location-section on-dark section-pad relative overflow-hidden"
      aria-labelledby="location-title"
    >
      <div className="container-shell relative z-10 grid grid-cols-1 items-center gap-10 lg:grid-cols-[1.05fr_0.95fr]">
        <div>
          <h2
            id="location-title"
            className="display-title text-[clamp(2.2rem,5vw,3.9rem)] text-paper"
            data-reveal="text-reveal"
          >
            <RevealText text={location.title} />
          </h2>
          <p
            className="mt-4 max-w-xl text-base leading-relaxed text-paper/80 sm:text-lg"
            data-reveal="fade-rise"
            style={{ "--reveal-delay": "80ms" } as React.CSSProperties}
          >
            {location.body}
          </p>

          <div
            className="mt-7 space-y-3 text-paper"
            data-reveal="fade-rise"
            style={{ "--reveal-delay": "130ms" } as React.CSSProperties}
          >
            <p className="flex gap-3">
              <MapPinIcon className="mt-1 h-5 w-5 shrink-0 text-lime" />
              <span>{fullAddress}</span>
            </p>
            <p className="flex items-center gap-3">
              <ClockIcon className="h-5 w-5 shrink-0 text-lime" />
              <span>
                <strong className="font-semibold">{site.hours.label}</strong> · {location.hoursLabel}
              </span>
            </p>
          </div>

          <div
            className="mt-7 flex flex-wrap gap-3"
            data-reveal="fade-rise"
            style={{ "--reveal-delay": "180ms" } as React.CSSProperties}
          >
            <ActionLink
              href={mapsUrl}
              external
              variant="lime"
              icon={<ArrowUpRightIcon className="h-4 w-4" />}
            >
              {location.mapsLabel}
            </ActionLink>
            <ActionLink
              href={whatsappUrl}
              external
              variant="outline-light"
              icon={<WhatsAppIcon className="h-4 w-4" />}
            >
              {site.footer.whatsappCta}
            </ActionLink>
          </div>
          <p className="mt-4 text-[13px] font-semibold leading-relaxed text-lime">
            {location.note}
          </p>
        </div>

        <div className="min-w-0" data-reveal="image-reveal">
          <GoogleMapEmbed />
        </div>
      </div>
    </section>
  );
}
