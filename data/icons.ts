// Inner SVG markup for the service icons (24x24 viewBox, stroke = currentColor).
export const ICONS = {
  "web": "<path d=\"M3 12h4l3 9 4-18 3 9h4\" stroke=\"currentColor\" stroke-width=\"1.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>",
  "ecom": "<path d=\"M3 6h18M3 6l1.5 12a2 2 0 002 2h11a2 2 0 002-2L21 6M8 10v6M16 10v6\" stroke=\"currentColor\" stroke-width=\"1.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>",
  "shopify": "<path d=\"M6 2l1 4h10l1-4M4 8h16l-1.5 11a2 2 0 01-2 1.8H7.5a2 2 0 01-2-1.8L4 8z\" stroke=\"currentColor\" stroke-width=\"1.7\" stroke-linejoin=\"round\"/>",
  "wp": "<circle cx=\"12\" cy=\"12\" r=\"9\" stroke=\"currentColor\" stroke-width=\"1.7\"/><path d=\"M12 7a5 5 0 010 10M12 7a5 5 0 000 10\" stroke=\"currentColor\" stroke-width=\"1.7\"/>",
  "design": "<circle cx=\"13.5\" cy=\"6.5\" r=\"2.5\" stroke=\"currentColor\" stroke-width=\"1.7\"/><path d=\"M16 9.5l-9.5 9.5M3 21l4-1 9-9-3-3-9 9-1 4z\" stroke=\"currentColor\" stroke-width=\"1.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>",
  "maint": "<path d=\"M12 2l8 4v6c0 5-3.5 8.5-8 10-4.5-1.5-8-5-8-10V6l8-4z\" stroke=\"currentColor\" stroke-width=\"1.7\" stroke-linejoin=\"round\"/><path d=\"M9 12l2 2 4-4\" stroke=\"currentColor\" stroke-width=\"1.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>",
  "custom": "<path d=\"M8 9l-5 3 5 3M16 9l5 3-5 3M13 5l-2 14\" stroke=\"currentColor\" stroke-width=\"1.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>"
} as const;

export type IconName = keyof typeof ICONS;
