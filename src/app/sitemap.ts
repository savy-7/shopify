import type { MetadataRoute } from "next";
import { getProducts } from "@/lib/shopify/products";

const SITE = "https://www.goodnesscrafted.com";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  // Unpriced products show "not yet available", so they aren't advertised.
  const products = (await getProducts(100)).filter(
    (p) => Number(p.priceRange.minVariantPrice.amount) > 0
  );

  return [
    ...["", "/shop", "/gifting", "/about", "/contact"].map((path) => ({ url: `${SITE}${path}` })),
    ...products.map((p) => ({ url: `${SITE}/products/${p.handle}` })),
  ];
}
