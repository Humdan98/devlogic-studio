export interface Project {
  name: string;
  category: string;
  image: string;
  url: string;
}

export const PROJECTS = {
  "humans": {
    "name": "Humans & Land",
    "category": "Shopify Store",
    "image": "humans-and-land.webp",
    "url": "https://humansandland.com"
  },
  "durapaw": {
    "name": "DuraPaw",
    "category": "Shopify Store",
    "image": "durapaw.webp",
    "url": "https://durapaw.ca"
  },
  "norani": {
    "name": "Norani",
    "category": "Shopify Store",
    "image": "norani.webp",
    "url": "https://norani.com"
  },
  "irasshai": {
    "name": "iRASSHAi",
    "category": "Japanese Grocery Store",
    "image": "irasshai.webp",
    "url": "https://irasshai.co"
  },
  "pgt": {
    "name": "Proving Grounds Training",
    "category": "Corporate Training Platform",
    "image": "provinggroundstraining.webp",
    "url": "https://provinggroundstraining.com"
  },
  "habico": {
    "name": "Habico",
    "category": "WordPress · Real Estate Listings",
    "image": "habico.webp",
    "url": "https://habico.ca"
  },
  "wci": {
    "name": "WCI Ottawa",
    "category": "WordPress · Contractors",
    "image": "wciottawa.webp",
    "url": "https://wciottawa.com"
  },
  "meats": {
    "name": "Premium Meats Online",
    "category": "E-commerce · Meat Supplier",
    "image": "premiummeats.webp",
    "url": "https://premiummeatsonline.ca"
  },
  "koda": {
    "name": "Koda Interiors",
    "category": "Squarespace · Interior Design",
    "image": "kodainteriors.webp",
    "url": "https://kodainteriors.com"
  },
  "holland": {
    "name": "Holland Renos",
    "category": "WordPress · Home Renovation",
    "image": "hollandrenos.webp",
    "url": "https://hollandrenos.ca"
  },
  "escape": {
    "name": "Escape Adventures",
    "category": "WordPress · Bike Camps",
    "image": "escapeadventures.webp",
    "url": "https://escapeadventures.ca"
  },
  "lauzon": {
    "name": "Lauzon Music",
    "category": "WordPress · Music Instruments",
    "image": "lauzonmusic.webp",
    "url": "https://lauzonmusic.com"
  }
} satisfies Record<string, Project>;

export type ProjectKey = keyof typeof PROJECTS;
