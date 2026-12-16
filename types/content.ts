import type { FacilityIconName } from "@/lib/facility-icons";

export interface ImageAsset {
  src: string;
  alt: string;
}

export interface CaptionedImage extends ImageAsset {
  caption: string;
}

export interface VideoAsset {
  src: string;
  poster: string;
  alt: string;
  caption: string;
}

export interface NavItem {
  label: string;
  href: string;
}

export interface PageSeo {
  title: string;
  description: string;
  keywords: string[];
}

export const MENU_TONES = ["light", "dark"] as const;
export type MenuTone = (typeof MENU_TONES)[number];

export interface SiteContent {
  brand: {
    name: string;
    shortName: string;
    alternateName: string;
    tagline: string;
    description: string;
    logo: ImageAsset;
  };
  seo: {
    ogImage: ImageAsset & {
      width: number;
      height: number;
    };
  };
  whatsapp: {
    number: string;
    defaultMessage: string;
  };
  hours: {
    label: string;
    time: string;
    opens: string;
    closes: string;
    days: string[];
  };
  location: {
    streetAddress: string;
    locality: string;
    region: string;
    postalCode: string;
    country: string;
    areaServed: string;
    currenciesAccepted: string;
    latitude: number;
    longitude: number;
    mapsUrl: string;
    mapTitle: string;
  };
  instagram: {
    url: string;
  };
  nav: {
    items: NavItem[];
    locationCta: string;
    openMenuLabel: string;
    closeMenuLabel: string;
    skipLink: string;
    headerAriaLabel: string;
  };
  footer: {
    tagline: string;
    exploreTitle: string;
    visitTitle: string;
    contactTitle: string;
    mapsCta: string;
    whatsappCta: string;
    instagramCta: string;
    privacyLabel: string;
    copyright: string;
    backToTop: string;
  };
}

export interface BerandaContent {
  seo: PageSeo;
  hero: {
    titleLines: string[];
    titleAccentIndex: number;
    subtitle: string;
    primaryCtaLabel: string;
    secondaryCtaLabel: string;
    image: ImageAsset;
  };
  heroMascot: {
    speech: string;
    ariaLabel: string;
  };
  ticker: {
    items: string[];
  };
  highlights: {
    title: string;
    body: string;
    items: Array<{
      number: string;
      title: string;
      text: string;
    }>;
  };
  rallyStrip: {
    title: string;
    body: string;
    steps: Array<{
      number: string;
      title: string;
      text: string;
    }>;
  };
  menuTeaser: {
    title: string;
    body: string;
    categories: Array<{
      categoryId: string;
      name: string;
      tagline: string;
      note: string;
    }>;
    ctaLabel: string;
    priceNote: string;
  };
  vibe: {
    title: string;
    body: string;
    image: ImageAsset;
    secondaryImage: ImageAsset;
    facts: Array<{
      value: string;
      label: string;
    }>;
  };
  location: {
    title: string;
    body: string;
    mapsLabel: string;
    hoursLabel: string;
    note: string;
  };
  eventTeaser: {
    title: string;
    body: string;
    ctaLabel: string;
  };
  finalCta: {
    title: string;
    body: string;
    locationLabel: string;
    whatsappLabel: string;
  };
}

export type MenuPortionPrices =
  | { hot: number; ice: number }
  | { hot: number; ice?: never }
  | { hot?: never; ice: number };

export type MenuItem = { name: string } & (
  | { price: number; prices?: never }
  | { price?: never; prices: MenuPortionPrices }
);

export interface MenuCategory {
  id: string;
  navLabel: string;
  name: string;
  tagline?: string;
  tone?: MenuTone;
  items: MenuItem[];
}

export interface MenuContent {
  seo: PageSeo;
  hero: {
    title: string;
    subtitle: string;
    allDayNote: string;
    priceNote: string;
    dualPriceNote: string;
    image: ImageAsset;
  };
  categoriesLabel: string;
  categories: MenuCategory[];
  gallery: {
    title: string;
    body: string;
    images: CaptionedImage[];
    video: VideoAsset;
  };
  cta: {
    title: string;
    body: string;
    locationLabel: string;
    whatsappLabel: string;
    note: string;
  };
}

export interface TentangContent {
  seo: PageSeo;
  hero: {
    title: string;
    subtitle: string;
    image: ImageAsset;
    secondaryImage: ImageAsset;
  };
  story: {
    title: string;
    paragraphs: string[];
    quote: string;
  };
  vibe: {
    title: string;
    body: string;
    images: CaptionedImage[];
  };
  videos: {
    title: string;
    body: string;
    items: VideoAsset[];
  };
  facilities: {
    title: string;
    items: Array<{
      icon: FacilityIconName;
      title: string;
      text: string;
    }>;
  };
  location: {
    title: string;
    body: string;
    addressLabel: string;
    hoursLabel: string;
    whatsappLabel: string;
    instagramLabel: string;
    mapsCta: string;
    whatsappCta: string;
  };
  cta: {
    title: string;
    body: string;
    locationLabel: string;
    whatsappLabel: string;
  };
}

export interface EventItem {
  id?: string;
  title: string;
  date: string;
  description: string;
}

export interface EventContent {
  seo: PageSeo;
  hero: {
    title: string;
    subtitle: string;
    primaryCtaLabel: string;
    secondaryCtaLabel: string;
    note: string;
  };
  events: EventItem[];
  eventsSectionTitle: string;
  emptyState: {
    title: string;
    body: string;
    ctaLabel: string;
    illustrationAlt: string;
  };
  eventTypes: {
    title: string;
    body: string;
    items: Array<{
      title: string;
      text: string;
    }>;
    note: string;
  };
  whatsapp: {
    messageTemplate: string;
  };
  faq: {
    title: string;
    items: Array<{
      question: string;
      answer: string;
    }>;
  };
  finalCta: {
    title: string;
    body: string;
    buttonLabel: string;
  };
}

export interface PrivasiContent {
  seo: PageSeo;
  hero: {
    title: string;
    subtitle: string;
  };
  sections: Array<{
    title: string;
    paragraphs: string[];
  }>;
  contact: {
    title: string;
    body: string;
    whatsappLabel: string;
  };
}

export interface NotFoundLink {
  label: string;
  href: string;
}

export interface NotFoundContent {
  code: string;
  title: string;
  message: string;
  homeCtaLabel: string;
  linksLabel: string;
  links: NotFoundLink[];
}
