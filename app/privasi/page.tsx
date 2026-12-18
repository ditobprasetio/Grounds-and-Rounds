import type { Metadata } from "next";
import { PageHydrationSignal } from "@/components/motion/PageHydrationSignal";
import { ActionLink } from "@/components/ui/ActionLink";
import { WhatsAppIcon } from "@/components/ui/Icons";
import { RevealText } from "@/components/ui/RevealText";
import { getPrivasiContent } from "@/lib/content";
import { createPageMetadata, getDefaultWhatsAppUrl } from "@/lib/site";

const privasi = getPrivasiContent();

export const metadata: Metadata = createPageMetadata({
  title: privasi.seo.title,
  description: privasi.seo.description,
  path: "/privasi",
  keywords: privasi.seo.keywords,
});

export default function PrivasiPage() {
  const whatsappUrl = getDefaultWhatsAppUrl();

  return (
    <main id="konten">
      <section className="section-pad pt-10 sm:pt-14">
        <div className="container-shell">
          <div className="mx-auto max-w-3xl">
            <h1
              className="display-title text-[clamp(2.6rem,6vw,4.4rem)] text-ink"
              data-hero-reveal="text"
            >
              <RevealText text={privasi.hero.title} />
            </h1>
            <p
              className="mt-5 max-w-2xl text-base leading-relaxed text-muted sm:text-lg"
              data-hero-reveal="subtitle"
            >
              {privasi.hero.subtitle}
            </p>

            <div className="mt-10 space-y-5">
              {privasi.sections.map((section) => (
                <article
                  key={section.title}
                  className="privacy-card"
                  data-reveal="fade-rise"
                >
                  <h2 className="font-display text-2xl font-extrabold leading-tight">
                    {section.title}
                  </h2>
                  <div className="mt-3 space-y-3 text-base leading-relaxed text-muted">
                    {section.paragraphs.map((paragraph) => (
                      <p key={paragraph}>{paragraph}</p>
                    ))}
                  </div>
                </article>
              ))}
            </div>

            <aside className="privacy-contact on-dark mt-6 overflow-hidden rounded-[26px] bg-forest p-6 text-paper sm:p-8">
              <h2 className="font-display text-2xl font-extrabold leading-tight text-paper sm:text-3xl">
                {privasi.contact.title}
              </h2>
              <p className="mt-3 leading-relaxed text-paper/80">{privasi.contact.body}</p>
              <div className="mt-5">
                <ActionLink
                  href={whatsappUrl}
                  external
                  variant="lime"
                  icon={<WhatsAppIcon className="h-4 w-4" />}
                >
                  {privasi.contact.whatsappLabel}
                </ActionLink>
              </div>
            </aside>
          </div>
        </div>
      </section>
      <PageHydrationSignal />
    </main>
  );
}
