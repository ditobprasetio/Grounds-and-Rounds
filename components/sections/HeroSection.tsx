import Image from "next/image";
import { MascotButton } from "@/components/motion/MascotButton";
import { ActionLink } from "@/components/ui/ActionLink";
import { ArrowRightIcon, MapPinIcon } from "@/components/ui/Icons";
import { getBerandaContent, getSiteContent } from "@/lib/content";
import { getMapsUrl } from "@/lib/site";

export function HeroSection() {
  const beranda = getBerandaContent();
  const site = getSiteContent();
  const { hero } = beranda;
  const mapsUrl = getMapsUrl();
  const orbitText = `${beranda.ticker.items.slice(0, 4).join(" · ")} · `;

  return (
    <section className="hero-section relative overflow-hidden">
      <svg
        className="hero-court-lines"
        viewBox="0 0 600 600"
        fill="none"
        aria-hidden="true"
        focusable="false"
        data-hero-reveal="bg"
      >
        <rect x="40" y="40" width="520" height="520" rx="28" stroke="currentColor" strokeWidth="2" />
        <line x1="300" y1="40" x2="300" y2="560" stroke="currentColor" strokeWidth="2" strokeDasharray="8 12" />
        <line x1="40" y1="300" x2="560" y2="300" stroke="currentColor" strokeWidth="2" />
        <rect x="40" y="150" width="110" height="300" stroke="currentColor" strokeWidth="2" />
        <rect x="450" y="150" width="110" height="300" stroke="currentColor" strokeWidth="2" />
      </svg>

      <div className="container-shell relative z-10 grid items-center gap-12 pb-16 pt-8 sm:pb-24 sm:pt-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-10">
        <div>
          <h1 className="hero-title display-title text-ink">
            {hero.titleLines.map((line, index) => (
              <span key={`${line}-${index}`} className="hero-line-mask block">
                <span className="hero-line block" data-hero-reveal="line">
                  {index === hero.titleAccentIndex ? (
                    <span className="marker-lime">{line}</span>
                  ) : (
                    line
                  )}
                </span>
                {index < hero.titleLines.length - 1 ? " " : null}
              </span>
            ))}
          </h1>

          <p
            className="mt-6 max-w-xl text-base leading-relaxed text-muted sm:text-lg"
            data-hero-reveal="subtitle"
          >
            {hero.subtitle}
          </p>

          <div className="mt-7 flex flex-wrap gap-3" data-hero-reveal="cta">
            <ActionLink
              href={mapsUrl}
              external
              variant="lime"
              icon={<MapPinIcon className="h-4 w-4" />}
            >
              {hero.primaryCtaLabel}
            </ActionLink>
            <ActionLink
              href="/menu"
              variant="outline"
              icon={<ArrowRightIcon className="h-4 w-4" />}
            >
              {hero.secondaryCtaLabel}
            </ActionLink>
          </div>
        </div>

        <div className="hero-visual">
          <div className="hero-photo-frame" data-hero-reveal="visual">
            <Image
              src={hero.image.src}
              alt={hero.image.alt}
              fill
              preload
              fetchPriority="high"
              quality={65}
              sizes="(min-width: 1024px) 410px, 86vw"
              className="object-cover"
            />
          </div>

          <div className="hero-orbit" aria-hidden="true" data-hero-reveal="orbit">
            <svg className="orbit-spin h-full w-full" viewBox="0 0 120 120">
              <defs>
                <path
                  id="hero-orbit-path"
                  d="M60,60 m-42,0 a42,42 0 1,1 84,0 a42,42 0 1,1 -84,0"
                />
              </defs>
              <text className="orbit-text">
                <textPath href="#hero-orbit-path">{orbitText}</textPath>
              </text>
            </svg>
            <span className="hero-orbit-ball" aria-hidden="true" />
          </div>

          <div className="hero-score card-hard" data-hero-reveal="score">
            <span className="font-mono text-xs font-bold uppercase tracking-[0.12em] text-green">
              {site.hours.label}
            </span>
            <strong className="mt-1 block font-display text-2xl font-extrabold leading-none">
              {site.hours.time}
            </strong>
          </div>

          <MascotButton
            speech={beranda.heroMascot.speech}
            ariaLabel={beranda.heroMascot.ariaLabel}
          />
        </div>
      </div>
    </section>
  );
}
