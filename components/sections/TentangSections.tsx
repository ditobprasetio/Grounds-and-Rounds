import Image from "next/image";
import { AmbientVideo } from "@/components/motion/AmbientVideo";
import { ActionLink } from "@/components/ui/ActionLink";
import { GoogleMapEmbed } from "@/components/ui/GoogleMapEmbed";
import {
  ArrowUpRightIcon,
  ClockIcon,
  InstagramIcon,
  MapPinIcon,
  WhatsAppIcon,
} from "@/components/ui/Icons";
import { RevealText } from "@/components/ui/RevealText";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { getSiteContent, getTentangContent } from "@/lib/content";
import {
  getDefaultWhatsAppUrl,
  getFullAddress,
  getInstagramUrl,
  getMapsUrl,
} from "@/lib/site";

export function TentangHero() {
  const tentang = getTentangContent();
  const { hero } = tentang;

  return (
    <section className="tentang-hero relative overflow-hidden">
      <div className="container-shell relative z-10 grid items-center gap-12 pb-14 pt-10 sm:pb-20 sm:pt-14 lg:grid-cols-[1.05fr_0.95fr]">
        <div>
          <h1
            className="display-title text-[clamp(2.5rem,6.2vw,4.8rem)] text-ink"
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
        </div>

        <div className="tentang-hero-collage" data-hero-reveal="visual">
          <div className="photo-frame tentang-hero-main">
            <Image
              src={hero.image.src}
              alt={hero.image.alt}
              fill
              preload
              fetchPriority="high"
              quality={65}
              sizes="(min-width: 1024px) 460px, 86vw"
              className="object-cover"
            />
          </div>
          <div className="photo-frame tentang-hero-small">
            <Image
              src={hero.secondaryImage.src}
              alt={hero.secondaryImage.alt}
              fill
              sizes="(min-width: 1024px) 20vw, 38vw"
              className="object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

export function StorySection() {
  const { story } = getTentangContent();
  const site = getSiteContent();

  return (
    <section className="story-section section-pad relative overflow-hidden" aria-labelledby="story-title">
      <div className="container-shell grid gap-10 lg:grid-cols-[1.1fr_0.9fr]">
        <div>
          <SectionHeading id="story-title" title={story.title} />
          <div
            className="mt-6 space-y-4 text-base leading-relaxed text-muted sm:text-lg"
            data-reveal="fade-rise"
            style={{ "--reveal-delay": "80ms" } as React.CSSProperties}
          >
            {story.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </div>

        <figure
          className="story-quote"
          data-reveal="fade-rise"
          style={{ "--reveal-delay": "140ms" } as React.CSSProperties}
        >
          <span className="story-quote-mark" aria-hidden="true">
            &ldquo;
          </span>
          <blockquote className="display-title mt-2 text-[clamp(1.7rem,3.2vw,2.7rem)] text-ink">
            {story.quote}
          </blockquote>
          <figcaption className="mt-5 flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-[0.08em] text-forest">
            <span className="inline-block h-2.5 w-2.5 rounded-full border-2 border-ink bg-lime" />
            {site.brand.name}
          </figcaption>
        </figure>
      </div>
    </section>
  );
}

export function GallerySection() {
  const { vibe } = getTentangContent();

  return (
    <section className="gallery-section section-pad" aria-labelledby="gallery-title">
      <div className="container-shell">
        <SectionHeading id="gallery-title" title={vibe.title} body={vibe.body} />
        <div className="tentang-gallery mt-10">
          {vibe.images.map((image) => (
            <figure
              key={image.src}
              className="gallery-card"
              data-reveal="image-reveal"
            >
              <div className="photo-frame gallery-frame">
                <Image
                  src={image.src}
                  alt={image.alt}
                  fill
                  sizes="(min-width: 1024px) 24vw, (min-width: 640px) 46vw, 92vw"
                  className="object-cover"
                />
              </div>
              <figcaption className="gallery-caption">{image.caption}</figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

export function TentangVideos() {
  const { videos } = getTentangContent();

  return (
    <section
      className="tentang-videos section-pad relative overflow-hidden"
      aria-labelledby="tentang-videos-title"
    >
      <div className="container-shell relative z-10">
        <SectionHeading
          id="tentang-videos-title"
          title={videos.title}
          body={videos.body}
        />
        <div className="tentang-video-grid mt-10">
          {videos.items.map((item, index) => (
            <figure
              key={item.src}
              className={`video-card ${
                index === 0 ? "video-card-portrait" : "video-card-landscape"
              }`}
              data-reveal="image-reveal"
            >
              <div className="video-frame">
                <AmbientVideo
                  src={item.src}
                  poster={item.poster}
                  label={item.alt}
                />
              </div>
              <figcaption className="video-caption">{item.caption}</figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

export function FacilitiesSection() {
  const { facilities } = getTentangContent();

  return (
    <section
      className="facilities-section on-dark section-pad relative overflow-hidden"
      aria-labelledby="facilities-title"
    >
      <div className="container-shell relative z-10">
        <SectionHeading
          id="facilities-title"
          title={facilities.title}
          tone="dark"
        />
        <div
          className="facilities-list mt-10 grid gap-x-10 gap-y-8 sm:grid-cols-2"
          data-reveal="stagger-random"
        >
          {facilities.items.map((item) => (
            <article
              key={item.title}
              className="facility-item"
              data-stagger-item
            >
              <h3 className="font-display text-2xl font-extrabold leading-tight text-paper">
                {item.title}
              </h3>
              <p className="mt-2 leading-relaxed text-paper/75">{item.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function TentangLocationSection() {
  const site = getSiteContent();
  const { location } = getTentangContent();
  const mapsUrl = getMapsUrl();
  const whatsappUrl = getDefaultWhatsAppUrl();
  const instagramUrl = getInstagramUrl();
  const fullAddress = getFullAddress();

  return (
    <section
      className="tentang-location section-pad relative overflow-hidden"
      aria-labelledby="tentang-location-title"
    >
      <div className="container-shell">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:items-center">
        <div className="min-w-0">
          <SectionHeading
            id="tentang-location-title"
            title={location.title}
            body={location.body}
          />
          <div
            className="mt-6 flex flex-wrap gap-3"
            data-reveal="fade-rise"
            style={{ "--reveal-delay": "100ms" } as React.CSSProperties}
          >
            <ActionLink
              href={mapsUrl}
              external
              variant="lime"
              icon={<ArrowUpRightIcon className="h-4 w-4" />}
            >
              {location.mapsCta}
            </ActionLink>
            <ActionLink
              href={whatsappUrl}
              external
              variant="outline"
              icon={<WhatsAppIcon className="h-4 w-4" />}
            >
              {location.whatsappCta}
            </ActionLink>
          </div>
        </div>

        <div
          className="contact-grid min-w-0"
          data-reveal="stagger-random"
        >
          <div className="info-card min-w-0 sm:col-span-2" data-stagger-item>
            <p className="info-label">
              <MapPinIcon className="h-4 w-4" />
              {location.addressLabel}
            </p>
            <p className="mt-2 font-display text-xl font-bold leading-snug text-ink">
              {fullAddress}
            </p>
          </div>

          <div className="info-card min-w-0" data-stagger-item>
            <p className="info-label">
              <ClockIcon className="h-4 w-4" />
              {location.hoursLabel}
            </p>
            <p className="mt-2 font-display text-2xl font-extrabold leading-tight">
              {site.hours.time}
            </p>
            <p className="mt-1 text-sm text-muted">{site.hours.label}</p>
          </div>

          <div className="info-card min-w-0" data-stagger-item>
            <p className="info-label">
              <WhatsAppIcon className="h-4 w-4" />
              {location.whatsappLabel}
            </p>
            <div className="mt-3">
              <ActionLink
                href={whatsappUrl}
                external
                variant="outline"
                icon={<WhatsAppIcon className="h-4 w-4" />}
              >
                {site.footer.whatsappCta}
              </ActionLink>
            </div>
            <p className="info-label mt-5">
              <InstagramIcon className="h-4 w-4" />
              {location.instagramLabel}
            </p>
            <div className="mt-3">
              <ActionLink
                href={instagramUrl}
                external
                variant="outline"
                icon={<InstagramIcon className="h-4 w-4" />}
              >
                {site.footer.instagramCta}
              </ActionLink>
            </div>
          </div>
        </div>
        </div>

        <div className="mt-8 min-w-0" data-reveal="image-reveal">
          <GoogleMapEmbed />
        </div>
      </div>
    </section>
  );
}
