import Image from "next/image";
import { AmbientVideo } from "@/components/motion/AmbientVideo";
import {
  ClockIcon,
  HotIceIcon,
  PriceTagIcon,
} from "@/components/ui/Icons";
import { RevealText } from "@/components/ui/RevealText";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { getMenuContent } from "@/lib/content";
import { formatRupiah } from "@/lib/site";
import type { MenuItem } from "@/types/content";

export function MenuHero() {
  const menu = getMenuContent();
  const { hero } = menu;

  return (
    <section className="menu-hero relative overflow-hidden">
      <div className="container-shell relative z-10 grid items-center gap-10 pb-12 pt-10 sm:pb-16 sm:pt-14 lg:grid-cols-[1.1fr_0.9fr]">
        <div>
          <h1
            className="display-title text-[clamp(2.5rem,6.5vw,4.9rem)] text-ink"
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

        <div className="menu-hero-visual" data-hero-reveal="visual">
          <div className="photo-frame menu-hero-frame">
            <Image
              src={hero.image.src}
              alt={hero.image.alt}
              fill
              preload
              fetchPriority="high"
              quality={65}
              sizes="(min-width: 1024px) 420px, 86vw"
              className="object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

function ItemPrices({ item }: { item: MenuItem }) {
  if ("price" in item && typeof item.price === "number") {
    return (
      <span className="menu-prices">
        <span className="price-pill">{formatRupiah(item.price)}</span>
      </span>
    );
  }

  const prices = "prices" in item ? item.prices : undefined;
  if (!prices) {
    return null;
  }

  return (
    <span className="menu-prices">
      {typeof prices.hot === "number" ? (
        <span className="price-pill">
          <span className="price-kind">Hot</span>
          {formatRupiah(prices.hot)}
        </span>
      ) : null}
      {typeof prices.ice === "number" ? (
        <span className="price-pill">
          <span className="price-kind">Ice</span>
          {formatRupiah(prices.ice)}
        </span>
      ) : null}
    </span>
  );
}

export function MenuGallery() {
  const { gallery } = getMenuContent();

  return (
    <section
      className="menu-gallery section-pad relative overflow-hidden"
      aria-labelledby="menu-gallery-title"
    >
      <div className="container-shell relative z-10">
        <SectionHeading
          id="menu-gallery-title"
          title={gallery.title}
          body={gallery.body}
        />
        <div className="visual-grid mt-10">
          {gallery.images.map((image) => (
            <figure
              key={image.src}
              className="media-card"
              data-reveal="image-reveal"
            >
              <div className="media-frame">
                <Image
                  src={image.src}
                  alt={image.alt}
                  fill
                  sizes="(min-width: 1024px) 23vw, 45vw"
                  className="object-cover"
                />
              </div>
              <figcaption className="media-caption">{image.caption}</figcaption>
            </figure>
          ))}
          <figure className="media-card" data-reveal="image-reveal">
            <div className="media-frame">
              <AmbientVideo
                src={gallery.video.src}
                poster={gallery.video.poster}
                label={gallery.video.alt}
              />
            </div>
            <figcaption className="media-caption">{gallery.video.caption}</figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}

export function MenuList() {
  const menu = getMenuContent();
  const { hero } = menu;

  return (
    <section className="menu-list-section pb-16 pt-8 sm:pb-24 sm:pt-10">
      <div className="container-shell">
        <ul className="menu-notes" data-reveal="stagger-random">
          <li className="menu-note" data-stagger-item>
            <span className="menu-note-icon" aria-hidden="true">
              <ClockIcon className="h-4 w-4" />
            </span>
            <p>{hero.allDayNote}</p>
          </li>
          <li className="menu-note" data-stagger-item>
            <span className="menu-note-icon" aria-hidden="true">
              <PriceTagIcon className="h-4 w-4" />
            </span>
            <p>{hero.priceNote}</p>
          </li>
          <li className="menu-note" data-stagger-item>
            <span className="menu-note-icon" aria-hidden="true">
              <HotIceIcon className="h-4 w-4" />
            </span>
            <p>{hero.dualPriceNote}</p>
          </li>
        </ul>

        <div className="menu-grid mt-8">
          {menu.categories.map((category, index) => {
            const dark = category.tone === "dark";
            return (
              <article
                key={category.id}
                id={category.id}
                className={`menu-category ${dark ? "md:col-span-2" : ""}`}
                data-tone={category.tone ?? "light"}
                data-reveal="stagger-random"
              >
                <header
                  className="flex items-start justify-between gap-4"
                  data-stagger-item
                >
                  <div className="flex min-w-0 items-start gap-3">
                    <span className="score-number shrink-0">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <div className="min-w-0">
                      <h2 className="display-title pt-1 text-[clamp(1.5rem,3vw,2.15rem)]">
                        {category.name}
                      </h2>
                      {category.tagline ? (
                        <p className="menu-category-tagline">
                          {category.tagline}
                        </p>
                      ) : null}
                    </div>
                  </div>
                </header>

                <ul className="mt-5">
                  {category.items.map((item) => (
                    <li
                      key={`${category.id}-${item.name}`}
                      className="menu-item"
                      data-stagger-item
                    >
                      <span className="menu-item-name">{item.name}</span>
                      <ItemPrices item={item} />
                    </li>
                  ))}
                </ul>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
