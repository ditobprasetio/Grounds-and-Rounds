import berandaJson from "@/content/beranda.json";
import eventJson from "@/content/event.json";
import menuJson from "@/content/menu.json";
import notFoundJson from "@/content/not-found.json";
import privasiJson from "@/content/privasi.json";
import siteJson from "@/content/site.json";
import tentangJson from "@/content/tentang.json";
import { FACILITY_ICON_NAMES, type FacilityIconName } from "@/lib/facility-icons";
import {
  MENU_TONES,
  type BerandaContent,
  type EventContent,
  type MenuCategory,
  type MenuContent,
  type MenuItem,
  type MenuTone,
  type NotFoundContent,
  type PrivasiContent,
  type SiteContent,
  type TentangContent,
} from "@/types/content";

type RawMenuCategory = Omit<MenuCategory, "tone"> & { tone?: string };
type RawMenuContent = Omit<MenuContent, "categories"> & {
  categories: RawMenuCategory[];
};

type RawFacilityItem = Omit<TentangContent["facilities"]["items"][number], "icon"> & {
  icon: string;
};
type RawTentangContent = Omit<TentangContent, "facilities"> & {
  facilities: Omit<TentangContent["facilities"], "items"> & {
    items: RawFacilityItem[];
  };
};

const siteContent: SiteContent = siteJson;
const berandaContent: BerandaContent = berandaJson;
const rawMenuContent: RawMenuContent = menuJson;
const rawTentangContent: RawTentangContent = tentangJson;
const eventContent: EventContent = eventJson;
const privasiContent: PrivasiContent = privasiJson;
const notFoundContent: NotFoundContent = notFoundJson;

function hasValidPrice(item: MenuItem): boolean {
  if ("price" in item && typeof item.price === "number") {
    return Number.isFinite(item.price) && item.price > 0;
  }

  if ("prices" in item && item.prices) {
    const values = [item.prices.hot, item.prices.ice].filter(
      (value): value is number => typeof value === "number",
    );
    return values.length > 0 && values.every((value) => Number.isFinite(value) && value > 0);
  }

  return false;
}

function parseMenuContent(raw: RawMenuContent): MenuContent {
  if (raw.categories.length === 0) {
    throw new Error("content/menu.json harus punya minimal satu kategori.");
  }

  const seenIds = new Set<string>();
  const categories: MenuCategory[] = raw.categories.map((category) => {
    if (category.id.trim().length === 0) {
      throw new Error("content/menu.json: id kategori tidak boleh kosong.");
    }
    if (seenIds.has(category.id)) {
      throw new Error(`ID kategori menu duplikat: ${category.id}`);
    }
    seenIds.add(category.id);

    if (category.items.length === 0) {
      throw new Error(`Kategori menu ${category.id} tidak punya item.`);
    }

    if (
      category.tone !== undefined &&
      !MENU_TONES.includes(category.tone as MenuTone)
    ) {
      throw new Error(`Tone kategori menu ${category.id} tidak dikenal: ${category.tone}`);
    }

    const seenItemNames = new Set<string>();
    for (const item of category.items) {
      if (item.name.trim().length === 0) {
        throw new Error(`content/menu.json: nama item di kategori ${category.id} tidak boleh kosong.`);
      }
      const itemKey = item.name.trim().toLowerCase();
      if (seenItemNames.has(itemKey)) {
        throw new Error(
          `content/menu.json: nama item duplikat "${item.name}" di kategori ${category.id}.`,
        );
      }
      seenItemNames.add(itemKey);

      if (!hasValidPrice(item)) {
        throw new Error(
          `Item menu "${item.name}" di kategori ${category.id} tidak punya harga yang valid.`,
        );
      }
    }

    return {
      ...category,
      tone: category.tone as MenuTone | undefined,
    };
  });

  return { ...raw, categories };
}

function parseTentangContent(raw: RawTentangContent): TentangContent {
  const items = raw.facilities.items.map((item) => {
    if (!(FACILITY_ICON_NAMES as readonly string[]).includes(item.icon)) {
      throw new Error(`Ikon fasilitas tidak dikenal: ${item.icon}`);
    }
    return {
      ...item,
      icon: item.icon as FacilityIconName,
    };
  });

  return {
    ...raw,
    facilities: {
      ...raw.facilities,
      items,
    },
  };
}

function isValidEventDate(value: string): boolean {
  const trimmed = value.trim();
  if (/^\d{4}-\d{2}-\d{2}$/.test(trimmed)) {
    const [year, month, day] = trimmed.split("-").map(Number);
    const date = new Date(Date.UTC(year, month - 1, day));
    return (
      date.getUTCFullYear() === year &&
      date.getUTCMonth() === month - 1 &&
      date.getUTCDate() === day
    );
  }
  return !Number.isNaN(Date.parse(trimmed));
}

function assertEventContent(event: EventContent): void {
  if (event.eventsSectionTitle.trim().length === 0) {
    throw new Error("content/event.json: eventsSectionTitle tidak boleh kosong.");
  }

  const seenIds = new Set<string>();
  event.events.forEach((item, index) => {
    if (
      item.title.trim().length === 0 ||
      item.date.trim().length === 0 ||
      item.description.trim().length === 0
    ) {
      throw new Error(
        `content/event.json: event ke-${index + 1} harus punya title, date, dan description yang tidak kosong.`,
      );
    }
    if (!isValidEventDate(item.date)) {
      throw new Error(
        `content/event.json: event ke-${index + 1} date tidak valid ("${item.date}"); gunakan format YYYY-MM-DD atau tanggal yang bisa diparse.`,
      );
    }
    if (item.id !== undefined) {
      if (item.id.trim().length === 0) {
        throw new Error(`content/event.json: event ke-${index + 1} id tidak boleh kosong.`);
      }
      if (seenIds.has(item.id)) {
        throw new Error(`content/event.json: ID event duplikat: ${item.id}`);
      }
      seenIds.add(item.id);
    }
  });
}

function assertPrivasiContent(privasi: PrivasiContent): void {
  if (privasi.sections.length === 0) {
    throw new Error("content/privasi.json harus punya minimal satu section.");
  }
  for (const section of privasi.sections) {
    if (section.title.trim().length === 0 || section.paragraphs.length === 0) {
      throw new Error("content/privasi.json: section wajib punya title dan paragraphs.");
    }
  }
}

function assertNotFoundContent(content: NotFoundContent): void {
  if (
    content.code.trim().length === 0 ||
    content.title.trim().length === 0 ||
    content.message.trim().length === 0 ||
    content.homeCtaLabel.trim().length === 0 ||
    content.linksLabel.trim().length === 0
  ) {
    throw new Error("content/not-found.json: code, title, message, dan label wajib diisi.");
  }
  if (content.links.length === 0) {
    throw new Error("content/not-found.json: links minimal berisi satu tautan.");
  }
  for (const link of content.links) {
    if (link.label.trim().length === 0) {
      throw new Error("content/not-found.json: label tautan tidak boleh kosong.");
    }
    if (!link.href.startsWith("/") || link.href.startsWith("//")) {
      throw new Error(
        `content/not-found.json: href "${link.href}" harus berupa path internal yang diawali "/".`,
      );
    }
  }
}

const menuContent: MenuContent = parseMenuContent(rawMenuContent);
const tentangContent: TentangContent = parseTentangContent(rawTentangContent);
assertEventContent(eventContent);
assertPrivasiContent(privasiContent);
assertNotFoundContent(notFoundContent);

const menuCategoryIds = new Set(menuContent.categories.map((category) => category.id));
for (const teaser of berandaContent.menuTeaser.categories) {
  if (!menuCategoryIds.has(teaser.categoryId)) {
    throw new Error(
      `content/beranda.json: menuTeaser categoryId "${teaser.categoryId}" tidak ditemukan di content/menu.json.`,
    );
  }
}

export function getSiteContent(): SiteContent {
  return siteContent;
}

export function getBerandaContent(): BerandaContent {
  return berandaContent;
}

export function getMenuContent(): MenuContent {
  return menuContent;
}

export function getTentangContent(): TentangContent {
  return tentangContent;
}

export function getEventContent(): EventContent {
  return eventContent;
}

export function getPrivasiContent(): PrivasiContent {
  return privasiContent;
}

export function getNotFoundContent(): NotFoundContent {
  return notFoundContent;
}

function collectPrices(item: MenuItem): number[] {
  if ("price" in item && typeof item.price === "number") {
    return [item.price];
  }
  if ("prices" in item && item.prices) {
    return [item.prices.hot, item.prices.ice].filter(
      (value): value is number => typeof value === "number",
    );
  }
  return [];
}

export function getMenuStats(menu: MenuContent): {
  totalItems: number;
  minPrice: number;
  maxPrice: number;
} {
  const prices = menu.categories.flatMap((category) =>
    category.items.flatMap(collectPrices),
  );

  return {
    totalItems: menu.categories.reduce((total, category) => total + category.items.length, 0),
    minPrice: Math.min(...prices),
    maxPrice: Math.max(...prices),
  };
}
