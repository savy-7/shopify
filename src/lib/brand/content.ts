/**
 * Brand copy, quoted verbatim from the live storefront, the Shopify
 * "About Us" / "Contact" pages, or supplied directly by the brand. Nothing
 * here is invented — if a claim is not in this file, it is not on the site.
 *
 * Source of truth is still Shopify; this exists because the current theme holds
 * this copy in section settings the Storefront API does not expose.
 */

export const SITE_NAME = "Goodness Crafted";

/** The address the site is served from; the bare domain redirects to it. */
export const SITE_URL = "https://www.goodnesscrafted.com";

export const TAGLINE = "Goodness, thoughtfully crafted.";

/** Printed on every pack. */
export const PACK_LINE = "Crafting goodness in every bite.";

export const MISSION = "We believe good food doesn't need to be complicated.";

export const PROMISE = "When the ingredients are good, every bite feels better.";

export const INTRO =
  "At Goodness Crafted, we believe everyday snacking can be simple and still feel special. We bring together quality nuts, dry fruits and blends chosen for their taste, texture and everyday appeal.";

/** hello@ is a real, checked inbox — this is the one support address the
 *  site should show anywhere it names a way to reach the brand. */
export const SUPPORT_EMAIL = "hello@goodnesscrafted.com";

/**
 * FSSAI licence number. Food businesses selling in India must display this;
 * it belongs on every page, which is why it sits in the footer.
 */
export const FSSAI_LICENCE = "13326003000187";

export const CLOSING =
  "Goodness worth coming back to. Thoughtfully chosen ingredients, carefully crafted products and a simple belief — when you start with good, you can create something truly worth enjoying.";

export const PILLARS = [
  {
    title: "Quality You Can See",
    body: "From the ingredients we choose to the details on every pack, we pay attention to what makes a product feel worth bringing home.",
  },
  {
    title: "Simple by Choice",
    body: "Straightforward products made with ingredients you know and enjoy.",
  },
  {
    title: "Made for Everyday",
    body: "For your morning bowl, afternoon snack, travel bag or the table you share with others.",
  },
] as const;

/** Homepage "From us to you". */
export const STORY = {
  heading: "It started with a simple idea.",
  body: [
    "Goodness Crafted began with a quiet belief — that good ingredients, thoughtfully chosen, don't need much to shine.",
    "What started as an idea slowly became a journey of choosing the right products, getting the little details right and creating something we could truly call our own.",
    "We're only at the beginning, but every pack carries a little piece of that journey.",
  ],
} as const;

/** "Why shop Goodness Crafted?" — reassurance at the point of purchase. */
export const TRUST = [
  {
    title: "Carefully Selected",
    body: "Quality-focused sourcing across our range.",
  },
  {
    title: "Thoughtfully Packed",
    body: "Packed with care to preserve quality.",
  },
  {
    title: "100% Vegetarian",
    body: "Made for vegetarian households.",
  },
  {
    title: "Secure Payments",
    body: "Safe and convenient checkout.",
  },
] as const;

/** About page, in page order. */
export const ABOUT = {
  intro: {
    heading: "Goodness, thoughtfully crafted.",
    body: [
      "Goodness Crafted was created with a simple idea — to make everyday nuts and dry fruits feel a little more thoughtful.",
      "Carefully chosen products, considered details and a whole lot of care go into everything we create.",
    ],
  },
  founder: {
    eyebrow: "A note from our founder",
    heading: "Why I started Goodness Crafted",
    name: "Chhavi",
    role: "Founder, Goodness Crafted",
    body: [
      "I've always loved the simplicity of good ingredients — something you can enjoy every day, share with family, or simply keep close.",
      "I wanted to make everyday nuts and dry fruits feel a little more special, from what's inside the pack to how it reaches you.",
      "That idea became Goodness Crafted.",
    ],
  },
  journey: {
    heading: "From an idea to something of our own.",
    body: [
      "What started as an idea slowly became Goodness Crafted — shaped by countless little decisions, from the products we choose to the details you see in every pack.",
      "We're still at the beginning, and there's plenty more to come.",
    ],
  },
  beginning: {
    heading: "We're only at the beginning.",
    line: "And we're excited to have you with us.",
  },
} as const;

/**
 * The founder's portrait, served from /public. Null until the photograph is
 * supplied; the About page holds its space either way, so dropping a file in
 * and setting this path is the whole change.
 */
export const FOUNDER_PHOTO: { src: string; alt: string } | null = {
  src: "/brand/founder.webp",
  alt: "Chhavi, founder of Goodness Crafted, smiling in a garden",
};

export const PHILOSOPHY = [
  {
    title: "Pure by Intention",
    body: "We keep things simple — choosing ingredients in their most natural form.",
  },
  {
    title: "Crafted with Care",
    body: "Every pack reflects thoughtful selection and genuine attention to detail.",
  },
  {
    title: "Comfort in Every Bite",
    body: "We create products that bring quiet joy through honest, uncomplicated goodness.",
  },
] as const;

export const ADDRESS = [
  "Plot no. 3, Top floor, Office no. 404",
  "Jaina Complex, Veer Savarkar Block",
  "Shakarpur, New Delhi",
  "East Delhi 110092",
] as const;

/** The brand's one social account. */
export const INSTAGRAM = {
  handle: "@goodnesscrafted",
  url: "https://www.instagram.com/goodnesscrafted",
} as const;

/**
 * Where else the range is sold. Logos are the platforms' own marks, used only
 * to say "available here". `logo: null` renders the name instead — used for
 * Instamart until its official logo file is supplied (the only public copies
 * found were a different company's). `url` is null until the listing links
 * are supplied; the tiles aren't links until then rather than guessing.
 */
export const MARKETPLACES: {
  name: string;
  logo: { src: string; width: number; height: number } | null;
  /** Tile colour, when the mark belongs on its brand colour rather than white. */
  tile?: string;
  url: string | null;
}[] = [
  { name: "Amazon", logo: { src: "/brand/marketplaces/amazon.svg", width: 603, height: 182 }, url: null },
  // Blinkit, Instamart and Zepto go back in once the range is actually live
  // on them — assets are still in public/brand/marketplaces/ (Instamart's
  // isn't, see AvailableOn.tsx's note) for whenever that's confirmed.
];

/**
 * Shown beside Add to cart. These are promises made to buyers, so keep them
 * in step with Shopify: the delivery window with Settings → Policies →
 * Shipping policy, the free-delivery threshold with Settings → Shipping and
 * delivery.
 */
export const DELIVERY = {
  dispatch: "1–2 business days",
  time: "3–7 business days",
  freeAbove: 499,
} as const;

/**
 * What Razorpay, the one payment method at checkout, accepts. Cash on
 * Delivery is not listed because checkout does not offer it.
 */
export const PAYMENT_METHODS = [
  { name: "UPI", logo: "/brand/payments/upi.svg" },
  { name: "Google Pay", logo: "/brand/payments/gpay.svg" },
  { name: "PhonePe", logo: "/brand/payments/phonepe.svg" },
  { name: "Paytm", logo: "/brand/payments/paytm.svg" },
  { name: "Visa", logo: "/brand/payments/visa.svg" },
  { name: "Mastercard", logo: "/brand/payments/mastercard.svg" },
  { name: "RuPay", logo: "/brand/payments/rupay.svg" },
] as const;

/**
 * Photographs for the homepage Instagram section. Put the files in
 * public/brand/instagram/ and list them here; until then the section shows
 * the link to the account and no pictures. Real photographs only.
 *
 * e.g. { src: "/brand/instagram/packing.jpg", alt: "Packing an order" }
 */
export const INSTAGRAM_PHOTOS: { src: string; alt: string }[] = [];
