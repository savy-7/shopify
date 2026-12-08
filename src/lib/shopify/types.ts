export type Money = {
  amount: string;
  currencyCode: string;
};

export type ShopifyImage = {
  url: string;
  width: number;
  height: number;
  altText: string | null;
};

/** Which Shopify collections a product sits in; how hampers are told from packs. */
export type CollectionRefs = { nodes: { handle: string }[] };

export type ProductVariant = {
  /** Storefront global id, e.g. gid://shopify/ProductVariant/123. */
  id: string;
  title: string;
  availableForSale: boolean;
  price: Money;
};

export type CartLine = {
  id: string;
  quantity: number;
  cost: { totalAmount: Money };
  merchandise: {
    id: string;
    title: string;
    product: {
      title: string;
      handle: string;
      collections: CollectionRefs;
      featuredImage: ShopifyImage | null;
    };
  };
};

export type Cart = {
  id: string;
  checkoutUrl: string;
  totalQuantity: number;
  /** Carries the gift message; Shopify shows it on the order as "Notes". */
  note: string | null;
  cost: {
    subtotalAmount: Money;
    totalAmount: Money;
  };
  lines: { edges: { node: CartLine }[] };
};

export type Product = {
  id: string;
  title: string;
  handle: string;
  description: string;
  /** Merchant-authored HTML from Shopify admin. */
  descriptionHtml: string;
  availableForSale: boolean;
  collections: CollectionRefs;
  featuredImage: ShopifyImage | null;
  priceRange: {
    minVariantPrice: Money;
  };
  images: { edges: { node: ShopifyImage }[] };
  variants: { edges: { node: ProductVariant }[] };
};
