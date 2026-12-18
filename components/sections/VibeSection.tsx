import Image from "next/image";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { getBerandaContent } from "@/lib/content";

export function VibeSection() {
  const { vibe } = getBerandaContent();

  return (
    <section className="vibe-section section-pad relative overflow-hidden" aria-labelledby="vibe-title">
      <div className="container-shell grid items-center gap-12 lg:grid-cols-[1.05fr_0.95fr]">
        <div className="vibe-collage" data-reveal="image-reveal">
          <div className="photo-frame vibe-main">
            <Image
              src={vibe.image.src}
              alt={vibe.image.alt}
              fill
              sizes="(min-width: 1024px) 50vw, 92vw"
              className="object-cover"
            />
          </div>
          <div className="photo-frame vibe-secondary">
            <Image
              src={vibe.secondaryImage.src}
              alt={vibe.secondaryImage.alt}
              fill
              sizes="(min-width: 1024px) 20vw, 38vw"
              className="object-cover"
            />
          </div>
        </div>

        <div>
          <SectionHeading
            id="vibe-title"
            title={vibe.title}
            body={vibe.body}
          />
          <dl
            className="mt-8 grid gap-3 sm:grid-cols-3"
            data-reveal="stagger-random"
          >
            {vibe.facts.map((fact) => (
              <div key={fact.label} className="fact-tile" data-stagger-item>
                <dt className="font-mono text-xs font-bold text-green">
                  {fact.label}
                </dt>
                <dd className="mt-2 font-display text-2xl font-extrabold leading-none">
                  {fact.value}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
