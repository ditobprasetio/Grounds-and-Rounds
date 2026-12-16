import Link from "next/link";
import { ActionLink } from "@/components/ui/ActionLink";
import { ArrowRightIcon, ArrowUpRightIcon } from "@/components/ui/Icons";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { getBerandaContent } from "@/lib/content";

export function MenuTeaserSection() {
  const { menuTeaser } = getBerandaContent();

  return (
    <section
      className="menu-teaser-section section-pad relative overflow-hidden"
      aria-labelledby="menu-teaser-title"
    >
      <div className="container-shell relative z-10 grid items-start gap-10 lg:grid-cols-[0.85fr_1.15fr]">
        <div className="lg:sticky lg:top-28">
          <SectionHeading
            id="menu-teaser-title"
            title={menuTeaser.title}
            body={menuTeaser.body}
          />
          <div
            className="mt-6 flex flex-wrap items-center gap-3"
            data-reveal
            style={{ "--reveal-delay": "120ms" } as React.CSSProperties}
          >
            <ActionLink
              href="/menu"
              variant="dark"
              icon={<ArrowRightIcon className="h-4 w-4" />}
            >
              {menuTeaser.ctaLabel}
            </ActionLink>
            <span className="sticker">{menuTeaser.priceNote}</span>
          </div>
        </div>

        <ul className="menu-teaser-list">
          {menuTeaser.categories.map((category, index) => (
            <li key={category.categoryId}>
              <Link
                href={`/menu#${category.categoryId}`}
                className="menu-teaser-row"
              >
                <span className="menu-teaser-index">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span className="min-w-0">
                  <span className="block font-display text-xl font-extrabold leading-tight sm:text-2xl">
                    {category.name}
                  </span>
                  <span className="mt-1 block font-mono text-xs font-bold uppercase tracking-[0.06em] text-green">
                    {category.tagline}
                  </span>
                  <span className="mt-2 block text-sm leading-relaxed text-muted sm:text-base">
                    {category.note}
                  </span>
                </span>
                <ArrowUpRightIcon className="mt-1 h-5 w-5 shrink-0 text-forest" />
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
