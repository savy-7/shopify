/**
 * Product reviews, kept in the Judge.me Shopify app. Reviews are read and
 * written server-side through its REST API, so no third-party script runs on
 * the page. Everything here is off until JUDGEME_PRIVATE_TOKEN is set.
 */
const token = process.env.JUDGEME_PRIVATE_TOKEN;
const shop = process.env.SHOPIFY_STORE_DOMAIN;

export const reviewsEnabled = Boolean(token && shop);

export type Review = {
  id: number;
  rating: number;
  title: string;
  body: string;
  author: string;
  date: string;
};

type ApiReview = {
  id: number;
  rating: number;
  title: string | null;
  body: string | null;
  created_at: string;
  reviewer?: { name?: string | null };
  product_external_id?: number | string | null;
  published?: boolean;
  hidden?: boolean;
  curated?: string;
};

/** "gid://shopify/Product/123" → "123", the id Judge.me knows a product by. */
export const numericId = (gid: string) => gid.split("/").pop() ?? "";

async function get<T>(path: string, params: Record<string, string>): Promise<T | null> {
  const query = new URLSearchParams({ shop_domain: shop!, api_token: token!, ...params });
  const response = await fetch(`https://api.judge.me/api/v1/${path}?${query}`, {
    next: { revalidate: 300 },
  });
  // A product Judge.me hasn't synced yet is simply a product with no reviews.
  if (response.status === 404) return null;
  if (!response.ok) throw new Error(`Judge.me ${path}: HTTP ${response.status}`);
  return (await response.json()) as T;
}

/** Null when reviews can't be loaded, which is different from there being none. */
export async function getReviews(productGid: string): Promise<Review[] | null> {
  if (!reviewsEnabled) return null;
  const externalId = numericId(productGid);

  try {
    const found = await get<{ product?: { id?: number } }>("products/-1", {
      external_id: externalId,
    });
    const productId = found?.product?.id;
    // Never ask without a product id: Judge.me would answer with every
    // review in the store.
    if (!productId) return [];

    const data = await get<{ reviews?: ApiReview[] }>("reviews", {
      product_id: String(productId),
      published: "true",
      per_page: "50",
    });

    return (data?.reviews ?? [])
      .filter(
        (r) =>
          r.published !== false &&
          !r.hidden &&
          r.curated !== "spam" &&
          (r.product_external_id == null || String(r.product_external_id) === externalId)
      )
      .map((r) => ({
        id: r.id,
        rating: r.rating,
        title: r.title ?? "",
        body: r.body ?? "",
        author: r.reviewer?.name || "Anonymous",
        date: r.created_at,
      }));
  } catch (error) {
    console.error("[reviews] load failed:", error);
    return null;
  }
}

export async function createReview(review: {
  productId: string;
  name: string;
  email: string;
  rating: number;
  title: string;
  body: string;
}): Promise<boolean> {
  const { productId, ...fields } = review;
  const response = await fetch("https://judge.me/api/v1/reviews", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ shop_domain: shop, platform: "shopify", id: Number(productId), ...fields }),
    cache: "no-store",
  });
  if (!response.ok) console.error("[reviews] create:", response.status, await response.text());
  return response.ok;
}
