import { ActionLink } from "@/components/ui/ActionLink";
import { ArrowUpRightIcon } from "@/components/ui/Icons";

type CtaLink = {
  label: string;
  href: string;
  external?: boolean;
};

type CtaBandProps = {
  title: string;
  body: string;
  primary: CtaLink;
  secondary?: CtaLink;
  note?: string;
  id?: string;
};

export function CtaBand({ title, body, primary, secondary, note, id }: CtaBandProps) {
  return (
    <section
      aria-labelledby={id}
      className="cta-band on-dark section-pad relative overflow-hidden"
    >
      <div className="cta-ring cta-ring-one" aria-hidden="true" />
      <div className="cta-ring cta-ring-two" aria-hidden="true" />
      <div className="container-shell relative z-10 grid items-end gap-8 lg:grid-cols-[1.15fr_0.85fr]">
        <div data-reveal>
          <h2
            id={id}
            className="display-title text-[clamp(2.4rem,6vw,4.8rem)] text-paper"
          >
            {title}
          </h2>
        </div>
        <div data-reveal style={{ "--reveal-delay": "100ms" } as React.CSSProperties}>
          <p className="text-base leading-relaxed text-paper/80 sm:text-lg">{body}</p>
          <div className="mt-6 flex flex-wrap gap-3">
            <ActionLink
              href={primary.href}
              external={primary.external}
              variant="lime"
              icon={<ArrowUpRightIcon className="h-4 w-4" />}
            >
              {primary.label}
            </ActionLink>
            {secondary ? (
              <ActionLink
                href={secondary.href}
                external={secondary.external}
                variant="outline-light"
                icon={<ArrowUpRightIcon className="h-4 w-4" />}
              >
                {secondary.label}
              </ActionLink>
            ) : null}
          </div>
          {note ? (
            <p className="mt-4 font-mono text-xs font-bold uppercase tracking-[0.08em] text-lime">
              {note}
            </p>
          ) : null}
        </div>
      </div>
    </section>
  );
}
