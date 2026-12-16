import { BallIcon, CupIcon, RacketIcon } from "@/components/ui/Icons";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { getBerandaContent } from "@/lib/content";

const icons = [CupIcon, BallIcon, RacketIcon];

export function HighlightsSection() {
  const { highlights } = getBerandaContent();

  return (
    <section className="section-pad relative overflow-hidden" aria-labelledby="highlights-title">
      <div className="container-shell relative z-10">
        <SectionHeading
          id="highlights-title"
          title={highlights.title}
          body={highlights.body}
        />

        <div className="mt-10 grid gap-5 lg:grid-cols-3">
          {highlights.items.map((item, index) => {
            const Icon = icons[index % icons.length];
            return (
              <article
                key={item.number}
                className="highlight-card card-hard flex flex-col p-6 sm:p-7"
              >
                <div className="flex items-center justify-between gap-3">
                  <span className="score-number">{item.number}</span>
                  <span className="card-icon" aria-hidden="true">
                    <Icon className="h-5 w-5" />
                  </span>
                </div>
                <h3 className="mt-6 font-display text-2xl font-extrabold leading-tight">
                  {item.title}
                </h3>
                <p className="mt-3 leading-relaxed text-muted">{item.text}</p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
