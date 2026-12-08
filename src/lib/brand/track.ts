/**
 * Shop events for GA4 and the Meta pixel. Each call is a no-op when that tag
 * isn't on the page (not configured, or blocked by the visitor).
 *
 * Purchases are not here: they happen on Shopify's checkout, which this code
 * never runs on. Shopify's Google & YouTube and Facebook & Instagram apps
 * record those.
 */
declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
  }
}

type Item = { id: string; title: string; price: number; quantity?: number };

function send(gaEvent: string, metaEvent: string, value: number, item?: Item) {
  window.gtag?.("event", gaEvent, {
    currency: "INR",
    value,
    ...(item && {
      items: [
        { item_id: item.id, item_name: item.title, price: item.price, quantity: item.quantity ?? 1 },
      ],
    }),
  });
  window.fbq?.("track", metaEvent, {
    currency: "INR",
    value,
    ...(item && { content_ids: [item.id], content_name: item.title, content_type: "product" }),
  });
}

export const trackProductView = (item: Item) => send("view_item", "ViewContent", item.price, item);

export const trackAddToCart = (item: Item) =>
  send("add_to_cart", "AddToCart", item.price * (item.quantity ?? 1), item);

export const trackBeginCheckout = (value: number) =>
  send("begin_checkout", "InitiateCheckout", value);
