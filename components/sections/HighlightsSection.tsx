import { SectionHeading } from "@/components/ui/SectionHeading";
import { getBerandaContent } from "@/lib/content";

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

        <div
          className="mt-10 grid gap-5 lg:grid-cols-3"
          data-reveal="stagger-random"
        >
          {highlights.items.map((item) => (
            <article
              key={item.number}
              className="highlight-card card-hard flex flex-col p-6 sm:p-7"
              data-stagger-item
            >
              <h3 className="font-display text-2xl font-extrabold leading-tight sm:text-[1.7rem]">
                {item.title}
              </h3>
              <p className="mt-3 leading-relaxed text-muted">{item.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
