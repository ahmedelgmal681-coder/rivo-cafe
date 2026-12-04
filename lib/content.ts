/* Structural data only — every human-readable string lives in lib/i18n.ts so
   the English and Arabic versions stay in lockstep. */

export const SITE = {
  brand: "RIVO",
  city: "Mansoura, EG",
  phone: "01009859330",
  phoneHref: "tel:+201009859330",
  instagram: "https://www.instagram.com/rivo_coffee/",
  talabat:
    "https://www.talabat.com/ar/egypt/restaurant/683302/rvo-specialty-coffee-al-teraa-st",
  since: 2021,
  hours: "09:00 — 02:00",
} as const;

export type NavKey = "menu" | "dna" | "brew" | "branches";

export const NAV: { key: NavKey; href: string }[] = [
  { key: "menu", href: "#menu" },
  { key: "dna", href: "#dna" },
  { key: "brew", href: "#brew" },
  { key: "branches", href: "#branches" },
];

export type CategoryId = "brew" | "espresso" | "iced" | "shakes";

export const CATEGORIES: CategoryId[] = ["brew", "espresso", "iced", "shakes"];

export type MenuItem = {
  id: string;
  price: number;
  category: CategoryId;
};

export const MENU: MenuItem[] = [
  { id: "v60-ethiopia", price: 150, category: "brew" },
  { id: "v60-colombia", price: 190, category: "brew" },
  { id: "rimini", price: 150, category: "brew" },
  { id: "cold-brew", price: 110, category: "brew" },
  { id: "espresso", price: 70, category: "espresso" },
  { id: "spanish", price: 95, category: "espresso" },
  { id: "pistachio", price: 115, category: "espresso" },
  { id: "flat-white", price: 85, category: "espresso" },
  { id: "iced-spanish", price: 130, category: "iced" },
  { id: "iced-americano", price: 120, category: "iced" },
  { id: "popcorn-latte", price: 135, category: "iced" },
  { id: "frappuccino", price: 130, category: "iced" },
  { id: "lotus-shake", price: 115, category: "shakes" },
  { id: "oreo-shake", price: 110, category: "shakes" },
  { id: "strawberry-mojito", price: 85, category: "shakes" },
  { id: "passion-mojito", price: 85, category: "shakes" },
];

export type BranchId = "teraa" | "glory" | "next";

export type Branch = {
  id: BranchId;
  n: string;
  status: "open" | "soon";
};

export const BRANCHES: Branch[] = [
  { id: "teraa", n: "01", status: "open" },
  { id: "glory", n: "02", status: "open" },
  { id: "next", n: "03", status: "soon" },
];

export type TileId = "blue-hour" | "rivofied" | "community" | "summer" | "glass" | "cups";

export const LOOKBOOK: { id: TileId; src: string }[] = [
  { id: "blue-hour", src: "/img/streetside.webp" },
  { id: "rivofied", src: "/img/rivofied.webp" },
  { id: "community", src: "/img/community.webp" },
  { id: "summer", src: "/img/summer-drops.webp" },
  { id: "glass", src: "/img/glass-pour.webp" },
  { id: "cups", src: "/img/cups-stack.webp" },
];

export const STAT_VALUES = ["5", "3", "39K", "2"];
