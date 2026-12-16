import type { SVGProps } from "react";

type IconProps = SVGProps<SVGSVGElement>;

function baseProps(props: IconProps): IconProps {
  return {
    width: "1em",
    height: "1em",
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 2,
    strokeLinecap: "round",
    strokeLinejoin: "round",
    "aria-hidden": true,
    focusable: false,
    ...props,
  };
}

export function ArrowUpRightIcon(props: IconProps) {
  return (
    <svg {...baseProps(props)}>
      <path d="M7 17 17 7" />
      <path d="M8 7h9v9" />
    </svg>
  );
}

export function ArrowRightIcon(props: IconProps) {
  return (
    <svg {...baseProps(props)}>
      <path d="M4 12h15" />
      <path d="m13 6 6 6-6 6" />
    </svg>
  );
}

export function MapPinIcon(props: IconProps) {
  return (
    <svg {...baseProps(props)}>
      <path d="M12 21s7-5.4 7-11a7 7 0 1 0-14 0c0 5.6 7 11 7 11Z" />
      <circle cx="12" cy="10" r="2.5" />
    </svg>
  );
}

export function WhatsAppIcon(props: IconProps) {
  return (
    <svg {...baseProps(props)}>
      <path d="M20.5 11.6a8.5 8.5 0 0 1-12.6 7.4L3.5 20.5l1.6-4.2A8.5 8.5 0 1 1 20.5 11.6Z" />
      <path d="M9 8.7c.2-.4.5-.4.8-.4h.4c.2 0 .4.1.5.4l.7 1.7c.1.2 0 .5-.2.7l-.5.6c.5 1 1.3 1.8 2.4 2.4l.6-.5c.2-.2.4-.2.6-.1l1.7.7c.2.1.4.3.4.5v.4c0 .4-.2.7-.7.9-.7.2-1.5.2-2.6-.2-1.4-.5-2.8-1.5-3.9-2.7-1-1.1-1.7-2.4-1.9-3.7-.1-.8.1-1.4.4-1.8Z" />
    </svg>
  );
}

export function InstagramIcon(props: IconProps) {
  return (
    <svg {...baseProps(props)}>
      <rect x="3.5" y="3.5" width="17" height="17" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.2" cy="6.8" r="0.8" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function ClockIcon(props: IconProps) {
  return (
    <svg {...baseProps(props)}>
      <circle cx="12" cy="12" r="8.5" />
      <path d="M12 7.5V12l3 2" />
    </svg>
  );
}

export function MenuIcon(props: IconProps) {
  return (
    <svg {...baseProps(props)}>
      <path d="M4 7h16" />
      <path d="M4 12h16" />
      <path d="M4 17h10" />
    </svg>
  );
}

export function CloseIcon(props: IconProps) {
  return (
    <svg {...baseProps(props)}>
      <path d="M6 6l12 12" />
      <path d="M18 6 6 18" />
    </svg>
  );
}

export function RacketIcon(props: IconProps) {
  return (
    <svg {...baseProps(props)}>
      <ellipse cx="9" cy="9" rx="5.5" ry="6.5" transform="rotate(-35 9 9)" />
      <path d="m13 13 6.5 6.5" />
      <path d="M6.5 7.5h.01M9.5 6h.01M11.5 9.5h.01M8 11h.01" strokeWidth="2.6" />
    </svg>
  );
}

export function BallIcon(props: IconProps) {
  return (
    <svg {...baseProps(props)}>
      <circle cx="12" cy="12" r="9" />
      <path d="M4.5 9c3 1 6.5 4 8 10.5" />
      <path d="M19.5 9c-3 1-6.5 4-8 10.5" />
    </svg>
  );
}

export function CourtIcon(props: IconProps) {
  return (
    <svg {...baseProps(props)}>
      <rect x="3" y="4" width="18" height="16" rx="2" />
      <path d="M12 4v16" />
      <path d="M3 12h18" />
      <path d="M7 4v16M17 4v16" />
    </svg>
  );
}

export function CupIcon(props: IconProps) {
  return (
    <svg {...baseProps(props)}>
      <path d="M5 8h12l-1 11H6L5 8Z" />
      <path d="M17 10h1.5a2.5 2.5 0 0 1 0 5H16.5" />
      <path d="M8 5c.5-1 2-1 2.5 0M12 5c.5-1 2-1 2.5 0" />
      <path d="M7 12h8" />
    </svg>
  );
}

export function SeatIcon(props: IconProps) {
  return (
    <svg {...baseProps(props)}>
      <path d="M6 11V6.5A2.5 2.5 0 0 1 8.5 4h7A2.5 2.5 0 0 1 18 6.5V11" />
      <path d="M4 11a2 2 0 0 1 4 0v3h8v-3a2 2 0 0 1 4 0v5H4v-5Z" />
      <path d="M6 16v4M18 16v4" />
    </svg>
  );
}

export function TakeawayIcon(props: IconProps) {
  return (
    <svg {...baseProps(props)}>
      <path d="M7 8h10l-1.2 12H8.2L7 8Z" />
      <path d="M6 8h12" />
      <path d="M9 4h6l1 4H8l1-4Z" />
      <path d="M10 12h4" />
    </svg>
  );
}

export function PlusIcon(props: IconProps) {
  return (
    <svg {...baseProps(props)}>
      <path d="M12 5v14" />
      <path d="M5 12h14" />
    </svg>
  );
}

export function PriceTagIcon(props: IconProps) {
  return (
    <svg {...baseProps(props)}>
      <path d="M20.5 13.3 13.3 20.5a2 2 0 0 1-2.8 0L3.5 13.5V4.5a1 1 0 0 1 1-1h9l7 7a2 2 0 0 1 0 2.8Z" />
      <circle cx="8" cy="9" r="1.4" />
    </svg>
  );
}

export function HotIceIcon(props: IconProps) {
  return (
    <svg {...baseProps(props)}>
      <path d="M9 5.8c-1.6 2-2.8 3.7-2.8 5.7a2.9 2.9 0 0 0 5.8 0c0-1.1-.4-2.1-1.2-3.1-.3.8-.8 1.4-1.5 1.8.2-1.4 0-2.8-.3-4.4Z" />
      <path d="M17 12.5v6.5" />
      <path d="m14.2 14.1 5.6 3.2" />
      <path d="m19.8 14.1-5.6 3.2" />
    </svg>
  );
}
