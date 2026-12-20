export const previewImages = "/images/preview";

export const categories = [
  { id: "altar-tables", image: "p1", product: "altar-desk" },
  { id: "shrines", image: "tile-cabinet", product: "brass-shrine" },
  { id: "wooden-statues", image: "p8", product: "wooden-horse" },
  { id: "furniture", image: "tile-furniture", product: "carved-chest" },
] as const;

export const products = [
  { id: "brass-shrine", image: "p3", price: 1980, badge: "new" },
  { id: "buddha-shrine", image: "p4", price: 2450, badge: "bestseller" },
  { id: "altar-desk", image: "p5", price: 3120 },
  { id: "golden-shrine", image: "p7", price: 2190 },
  { id: "wooden-horse", image: "p8", price: 1650 },
  { id: "rosewood-altar", image: "p1", price: 4890 },
  { id: "carved-chest", image: "tile-furniture", price: 1450 },
] as const;

export type Product = (typeof products)[number];

export function formatPrice(price: number, locale: string) {
  const amount = new Intl.NumberFormat(locale === "vi" ? "vi-VN" : "en-AU").format(price);
  return locale === "vi" ? `${amount} AUD` : `$${amount} AUD`;
}
