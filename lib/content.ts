export const SITE = {
  brand: "RIVO",
  full: "RIVO Specialty Coffee",
  city: "Mansoura, EG",
  bio: "YOUR COFFEE, YOUR DNA",
  phone: "01009859330",
  phoneHref: "tel:+201009859330",
  instagram: "https://www.instagram.com/rivo_coffee/",
  talabat:
    "https://www.talabat.com/ar/egypt/restaurant/683302/rvo-specialty-coffee-al-teraa-st",
  hours: "09:00 — 02:00",
  since: 2021,
  followers: "39.4K",
} as const;

export const NAV = [
  { label: "Menu", href: "#menu" },
  { label: "The DNA", href: "#dna" },
  { label: "Brew bar", href: "#brew" },
  { label: "Branches", href: "#branches" },
] as const;

export type MenuItem = {
  id: string;
  name: string;
  note: string;
  price: number;
  category: CategoryId;
  badge?: string;
};

export const CATEGORIES = [
  { id: "brew", label: "Brew bar" },
  { id: "espresso", label: "Espresso" },
  { id: "iced", label: "Iced" },
  { id: "shakes", label: "Shakes & mojitos" },
] as const;

export type CategoryId = (typeof CATEGORIES)[number]["id"];

export const MENU: MenuItem[] = [
  {
    id: "v60-ethiopia",
    name: "Ethiopian V6O",
    note: "Hand-poured, floral, bergamot, stone fruit",
    price: 150,
    category: "brew",
    badge: "House pour",
  },
  {
    id: "v60-colombia",
    name: "Colombian V6O",
    note: "Red apple, panela, long cocoa finish",
    price: 190,
    category: "brew",
  },
  {
    id: "rimini",
    name: "Rimini Shots",
    note: "Three 4.5oz cups, three single origins",
    price: 150,
    category: "brew",
    badge: "Flight",
  },
  {
    id: "cold-brew",
    name: "18H Cold Brew",
    note: "Steeped overnight, served over one big rock",
    price: 110,
    category: "brew",
  },
  {
    id: "espresso",
    name: "Espresso",
    note: "Double shot, our current roast",
    price: 70,
    category: "espresso",
  },
  {
    id: "spanish",
    name: "Spanish Latte",
    note: "Condensed milk, ristretto, silk",
    price: 95,
    category: "espresso",
    badge: "Best seller",
  },
  {
    id: "pistachio",
    name: "Pistachio Spanish",
    note: "Roasted pistachio paste, sea salt",
    price: 115,
    category: "espresso",
  },
  {
    id: "flat-white",
    name: "Flat White",
    note: "Two ristretti, micro-foam, 5oz",
    price: 85,
    category: "espresso",
  },
  {
    id: "iced-spanish",
    name: "Iced Spanish Latte",
    note: "The one people drive across town for",
    price: 130,
    category: "iced",
    badge: "2K27",
  },
  {
    id: "iced-americano",
    name: "Iced Americano",
    note: "Long, cold, zero apologies",
    price: 120,
    category: "iced",
  },
  {
    id: "popcorn-latte",
    name: "Iced Popcorn Caramel",
    note: "Toasted caramel, popcorn milk, espresso",
    price: 135,
    category: "iced",
  },
  {
    id: "frappuccino",
    name: "Frappuccino",
    note: "Blended coffee, milk, ice, whipped top",
    price: 130,
    category: "iced",
  },
  {
    id: "lotus-shake",
    name: "Lotus Milkshake",
    note: "Biscoff crumble, vanilla base",
    price: 115,
    category: "shakes",
  },
  {
    id: "oreo-shake",
    name: "Oreo Milkshake",
    note: "Cookie rubble all the way down",
    price: 110,
    category: "shakes",
    badge: "Cookie lid",
  },
  {
    id: "strawberry-mojito",
    name: "Strawberry Mojito",
    note: "Mint, lime, crushed ice, no shortcuts",
    price: 85,
    category: "shakes",
  },
  {
    id: "passion-mojito",
    name: "Passion Fruit Mojito",
    note: "Sour, cold, very loud",
    price: 85,
    category: "shakes",
  },
];

export type Branch = {
  n: string;
  name: string;
  area: string;
  address: string;
  hours: string;
  note: string;
  status: "open" | "soon";
};

export const BRANCHES: Branch[] = [
  {
    n: "01",
    name: "El-Teraa",
    area: "Mansoura",
    address: "El-Teraa St, next to Aseer El Kotob",
    hours: "Daily 09:00 — 02:00 · Fri from 12:00",
    note: "The original. Bar seating, the V6O counter, all the noise.",
    status: "open",
  },
  {
    n: "02",
    name: "Glory",
    area: "Mansoura",
    address: "Glory, Gedeila",
    hours: "Daily 09:00 — 02:00",
    note: "Late shifts and laptop hours. The quiet one — until 9pm.",
    status: "open",
  },
  {
    n: "03",
    name: "The Next Door",
    area: "Mansoura",
    address: "Location dropping soon",
    hours: "Opening 2K27",
    note: "We are not allowed to say more yet. Watch the grid.",
    status: "soon",
  },
];

export const LOOKBOOK = [
  { src: "/img/future.webp", alt: "Two friends holding RIVO cups in front of a mirror wall", caption: "One more sip into the future", span: "tall" },
  { src: "/img/rivofied.webp", alt: "RIVOFIED sweatshirt holding a cookie-topped RIVO cup", caption: "Winter Edition 2K27", span: "wide" },
  { src: "/img/community.webp", alt: "Two people in RIVO shirts pulling faces", caption: "RIVOFIED, together", span: "tall" },
  { src: "/img/summer-drops.webp", alt: "Three summer edition RIVO drinks on a blue table", caption: "Last summer drops", span: "tall" },
  { src: "/img/glass-pour.webp", alt: "A RIVO cup reflected in the cafe glass", caption: "Poured through glass", span: "wide" },
  { src: "/img/cups-stack.webp", alt: "Stack of RIVO cups with a Let's Rivo sticker", caption: "Let's Rivo.", span: "tall" },
] as const;

export const STATS = [
  { value: "5", label: "Years in the cup" },
  { value: "3", label: "Branches, Mansoura" },
  { value: "39K", label: "Rivofied humans" },
  { value: "2", label: "Origins on bar" },
] as const;

export function egp(n: number) {
  return `EGP ${n}`;
}
