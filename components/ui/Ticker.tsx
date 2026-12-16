"use client";

import {
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type CSSProperties,
} from "react";

type TickerProps = {
  items: string[];
  className?: string;
};

const TICKER_SPEED_PX_PER_SECOND = 55;
const TICKER_MAX_REPEAT = 40;

const useIsomorphicLayoutEffect =
  typeof window !== "undefined" ? useLayoutEffect : useEffect;

function TickerGroup({
  items,
  repeatCount,
  measureRef,
}: {
  items: string[];
  repeatCount: number;
  measureRef?: React.RefObject<HTMLDivElement | null>;
}) {
  return (
    <div className="ticker-group" ref={measureRef}>
      {Array.from({ length: repeatCount }, (_, copyIndex) => (
        <div className="ticker-chunk" key={copyIndex}>
          {items.map((item, index) => (
            <span key={`${item}-${index}`} className="ticker-item">
              {item}
            </span>
          ))}
        </div>
      ))}
    </div>
  );
}

export function Ticker({ items, className = "" }: TickerProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const firstGroupRef = useRef<HTMLDivElement>(null);
  const [repeatCount, setRepeatCount] = useState(2);
  const [duration, setDuration] = useState(40);

  useIsomorphicLayoutEffect(() => {
    const container = containerRef.current;
    const group = firstGroupRef.current;
    if (!container || !group) {
      return;
    }

    const measure = () => {
      const chunk = group.querySelector<HTMLElement>(".ticker-chunk");
      if (!chunk) {
        return;
      }
      const chunkWidth = chunk.getBoundingClientRect().width;
      const containerWidth = container.clientWidth;
      if (chunkWidth <= 0 || containerWidth <= 0) {
        return;
      }

      const needed = Math.max(
        2,
        Math.min(
          TICKER_MAX_REPEAT,
          Math.ceil(containerWidth / chunkWidth) + 1,
        ),
      );
      const nextDuration = Math.max(
        12,
        Math.round(((chunkWidth * needed) / TICKER_SPEED_PX_PER_SECOND) * 10) / 10,
      );

      setRepeatCount((previous) => (previous === needed ? previous : needed));
      setDuration((previous) => (Math.abs(previous - nextDuration) < 0.5 ? previous : nextDuration));
    };

    measure();

    let observer: ResizeObserver | null = null;
    if ("ResizeObserver" in window) {
      observer = new ResizeObserver(measure);
      observer.observe(container);
      observer.observe(group);
    }
    window.addEventListener("resize", measure);

    return () => {
      observer?.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, [items]);

  if (items.length === 0) {
    return null;
  }

  return (
    <div
      ref={containerRef}
      className={`ticker ${className}`.trim()}
      role="presentation"
    >
      <p className="sr-only">{items.join(" · ")}</p>
      <div
        className="ticker-track"
        aria-hidden="true"
        style={{ "--ticker-duration": `${duration}s` } as CSSProperties}
      >
        <TickerGroup items={items} repeatCount={repeatCount} measureRef={firstGroupRef} />
        <TickerGroup items={items} repeatCount={repeatCount} />
      </div>
    </div>
  );
}
