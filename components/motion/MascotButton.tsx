"use client";

import Image from "next/image";
import { useRef } from "react";

type MascotButtonProps = {
  speech: string;
  ariaLabel: string;
};

export function MascotButton({ speech, ariaLabel }: MascotButtonProps) {
  const buttonRef = useRef<HTMLButtonElement>(null);

  function handleBoop() {
    const element = buttonRef.current;
    if (!element) {
      return;
    }
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }
    element.animate(
      [
        { transform: "rotate(0deg) scale(1) translateY(0)" },
        { transform: "rotate(-9deg) scale(1.08) translateY(-6px)", offset: 0.35 },
        { transform: "rotate(7deg) scale(1.04) translateY(-2px)", offset: 0.7 },
        { transform: "rotate(0deg) scale(1) translateY(0)" },
      ],
      {
        duration: 520,
        easing: "cubic-bezier(0.34, 1.56, 0.64, 1)",
      },
    );
  }

  return (
    <div className="hero-mascot" data-hero-reveal="mascot">
      <p className="mascot-bubble">{speech}</p>
      <button
        ref={buttonRef}
        type="button"
        onClick={handleBoop}
        className="mascot-button"
        aria-label={ariaLabel}
      >
        <Image
          src="/images/logo-mark.png"
          alt=""
          width={168}
          height={168}
          sizes="120px"
          className="mascot-img"
        />
      </button>
    </div>
  );
}
