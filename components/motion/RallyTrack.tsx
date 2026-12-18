"use client";

import { useEffect, useRef } from "react";
import { RevealText } from "@/components/ui/RevealText";

type RallyStep = {
  number: string;
  title: string;
  text: string;
};

type RallyTrackProps = {
  title: string;
  body: string;
  steps: RallyStep[];
};

function clamp(value: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, value));
}

function RallyBall() {
  return (
    <svg viewBox="0 0 48 48" aria-hidden="true" focusable="false" className="h-full w-full">
      <circle cx="24" cy="24" r="21" fill="var(--lime)" stroke="var(--ink)" strokeWidth="2.5" />
      <path
        d="M8.5 15.5c10.5 3.5 20.5 12 25 27"
        fill="none"
        stroke="var(--ink)"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      <path
        d="M39.5 15.5c-10.5 3.5-20.5 12-25 27"
        fill="none"
        stroke="var(--ink)"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function RallyTrack({ title, body, steps }: RallyTrackProps) {
  const courtRef = useRef<HTMLDivElement>(null);
  const ballRef = useRef<HTMLDivElement>(null);
  const stepRefs = useRef<Array<HTMLLIElement | null>>([]);

  useEffect(() => {
    const court = courtRef.current;
    const ball = ballRef.current;
    if (!court || !ball) {
      return;
    }

    const reduceQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    let reduced = reduceQuery.matches;
    let courtWidth = court.clientWidth;
    let ballWidth = ball.offsetWidth || 44;
    let frame = 0;
    let resizeObserver: ResizeObserver | null = null;

    const setActiveSteps = (progress: number) => {
      stepRefs.current.forEach((step, index) => {
        if (!step) {
          return;
        }
        const threshold = steps.length > 0 ? index / steps.length : 0;
        step.dataset.active = progress >= threshold ? "true" : "false";
      });
    };

    const update = () => {
      frame = 0;
      courtWidth = court.clientWidth;
      ballWidth = ball.offsetWidth || 44;

      if (reduced) {
        court.style.setProperty("--rally", "0.5");
        const staticX = Math.max(0, (courtWidth - ballWidth) / 2);
        ball.style.transform = `translate3d(${staticX}px, 0, 0) rotate(0deg)`;
        setActiveSteps(1);
        return;
      }

      const rect = court.getBoundingClientRect();
      const viewportHeight = window.innerHeight;
      const total = viewportHeight + rect.height;
      const traveled = viewportHeight - rect.top;
      const progress = clamp(total > 0 ? traveled / total : 0, 0, 1);
      const maxX = Math.max(0, courtWidth - ballWidth);
      const x = progress * maxX;
      const bounce = Math.abs(Math.sin(progress * Math.PI * Math.max(steps.length, 1))) * 10;
      const rotation = progress * 900;

      court.style.setProperty("--rally", progress.toFixed(4));
      ball.style.transform = `translate3d(${x.toFixed(2)}px, ${(-bounce).toFixed(2)}px, 0) rotate(${rotation.toFixed(1)}deg)`;
      setActiveSteps(progress);
    };

    const scheduleUpdate = () => {
      if (frame !== 0) {
        return;
      }
      frame = window.requestAnimationFrame(update);
    };

    const handleReducedChange = () => {
      reduced = reduceQuery.matches;
      scheduleUpdate();
    };

    if ("ResizeObserver" in window) {
      resizeObserver = new ResizeObserver(scheduleUpdate);
      resizeObserver.observe(court);
    }

    reduceQuery.addEventListener("change", handleReducedChange);
    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", scheduleUpdate, { passive: true });
    update();

    return () => {
      if (frame !== 0) {
        window.cancelAnimationFrame(frame);
      }
      resizeObserver?.disconnect();
      reduceQuery.removeEventListener("change", handleReducedChange);
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", scheduleUpdate);
    };
  }, [steps.length]);

  return (
    <section className="rally-section section-pad on-dark relative overflow-hidden">
      <div className="container-shell relative z-10">
        <div className="max-w-2xl">
          <h2
            className="display-title text-[clamp(2.2rem,5.5vw,4.2rem)] text-paper"
            data-reveal="text-reveal"
          >
            <RevealText text={title} />
          </h2>
          <p
            className="mt-4 max-w-xl text-base leading-relaxed text-paper/80 sm:text-lg"
            data-reveal="fade-rise"
            style={{ "--reveal-delay": "80ms" } as React.CSSProperties}
          >
            {body}
          </p>
        </div>

        <div ref={courtRef} className="rally-court mt-10">
          <div className="rally-line" aria-hidden="true" data-reveal="fade-rise">
            <span className="rally-net" />
            <span className="rally-line-fill" />
          </div>
          <div ref={ballRef} className="rally-ball" aria-hidden="true">
            <RallyBall />
          </div>

          <ol className="rally-steps" data-reveal="stagger-random">
            {steps.map((step, index) => (
              <li
                key={step.number}
                ref={(element) => {
                  stepRefs.current[index] = element;
                }}
                className="rally-step"
                data-active="false"
                data-stagger-item
              >
                <span className="score-number">{step.number}</span>
                <h3 className="mt-4 font-display text-xl font-extrabold leading-tight text-paper sm:text-2xl">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-paper/75">{step.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
