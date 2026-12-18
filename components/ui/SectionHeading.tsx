import { RevealText } from "@/components/ui/RevealText";

type SectionHeadingProps = {
  title: string;
  body?: string;
  id?: string;
  tone?: "light" | "dark";
  className?: string;
};

export function SectionHeading({
  title,
  body,
  id,
  tone = "light",
  className = "",
}: SectionHeadingProps) {
  const isDark = tone === "dark";

  return (
    <div className={`flex flex-col items-start ${className}`.trim()}>
      <h2
        id={id}
        className={`display-title max-w-3xl text-[clamp(2.1rem,5vw,3.7rem)] ${
          isDark ? "text-paper" : "text-ink"
        }`}
        data-reveal="text-reveal"
      >
        <RevealText text={title} />
      </h2>
      {body ? (
        <p
          className={`mt-4 max-w-2xl text-base leading-relaxed sm:text-lg ${
            isDark ? "text-paper/80" : "text-muted"
          }`}
          data-reveal="fade-rise"
          style={{ "--reveal-delay": "90ms" } as React.CSSProperties}
        >
          {body}
        </p>
      ) : null}
    </div>
  );
}
