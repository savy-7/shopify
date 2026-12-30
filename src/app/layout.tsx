import type { Metadata } from "next";
import { Fraunces, Instrument_Sans, Azeret_Mono } from "next/font/google";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { CartProvider } from "@/components/cart/CartProvider";
import CartDrawer from "@/components/cart/CartDrawer";
import MetaPixel from "@/components/analytics/MetaPixel";
import GoogleAnalytics from "@/components/analytics/GoogleAnalytics";
import { META_DOMAIN_VERIFICATION } from "@/lib/brand/analytics";
import { INSTAGRAM, SITE_URL, SITE_NAME } from "@/lib/brand/content";
import "./globals.css";

/**
 * Fraunces carries the display type now, upright and italic both. The
 * range photographs as warm and editorial, and a high-contrast serif sits
 * with that in a way the previous geometric grotesque didn't — it also
 * echoes the serif already printed on the packs.
 */
const display = Fraunces({
  variable: "--font-display",
  subsets: ["latin"],
  style: ["normal", "italic"],
  axes: ["SOFT", "WONK", "opsz"],
  display: "swap",
});

/** Body and UI copy. Crisp and slightly narrow, so it holds up small. */
const body = Instrument_Sans({
  variable: "--font-body",
  subsets: ["latin"],
  display: "swap",
});

/** Technical labels, figures and the specimen annotations. */
const mono = Azeret_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  // The www address is the real one (the bare domain redirects to it), so
  // every absolute URL and canonical below is built on it.
  metadataBase: new URL(SITE_URL),
  applicationName: SITE_NAME,
  // Per-page canonical, so a copy of the site on any other address (a
  // *.vercel.app deployment) points search engines back here.
  alternates: { canonical: "./" },
  title: {
    default: "Goodness Crafted | Premium Nuts, Dry Fruits & Blends",
    template: "%s | Goodness Crafted",
  },
  description:
    "Carefully selected nuts, dry fruits and thoughtfully curated blends — with a focus on quality, taste and the simple goodness of real ingredients.",
  // The share image itself is src/app/opengraph-image.jpg (file convention —
  // Next adds the og:image tags and every page inherits it).
  openGraph: {
    title: "Goodness Crafted",
    description: "Goodness, thoughtfully crafted.",
    type: "website",
    siteName: "Goodness Crafted",
    locale: "en_IN",
  },
  // X falls back to og:image; this just asks for the large preview card.
  twitter: {
    card: "summary_large_image",
  },
  verification: {
    // Meta Business domain verification. Emitted site-wide rather than only on
    // the homepage — Meta checks whichever URL it crawls.
    other: { "facebook-domain-verification": META_DOMAIN_VERIFICATION },
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  // Deliberately not reading the cart cookie here. Doing so in the root
  // layout would make cookies() a dependency of every route in the app,
  // which forces the whole site into request-time dynamic rendering — losing
  // the static/SSG generation verified on the homepage and product pages.
  // The cart is fetched instead from the isolated /api/cart route, which is
  // the only thing that opts out of caching.
  return (
    <html
      lang="en"
      className={`${display.variable} ${body.variable} ${mono.variable} h-full antialiased`}
    >
      <head>
        {/* Scroll reveals start transparent. Without scripting nothing would
            ever reveal them, so the effect is opted out of entirely. */}
        <noscript>
          <style
            dangerouslySetInnerHTML={{
              __html: ".reveal,.reveal-lift{opacity:1!important;transform:none!important}",
            }}
          />
        </noscript>
      </head>
      <body className="flex min-h-full flex-col bg-paper text-ink">
        {/* Tells search engines the site's name, which they otherwise guess
            from the address or the deployment host. */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify([
              {
                "@context": "https://schema.org",
                "@type": "WebSite",
                name: SITE_NAME,
                alternateName: ["GoodnessCrafted", "Goodness Crafted nuts and dry fruits"],
                url: `${SITE_URL}/`,
              },
              {
                "@context": "https://schema.org",
                "@type": "Organization",
                name: SITE_NAME,
                url: `${SITE_URL}/`,
                logo: `${SITE_URL}/icon.png`,
                sameAs: [INSTAGRAM.url],
              },
            ]).replace(/</g, "\\u003c"),
          }}
        />
        <MetaPixel />
        <GoogleAnalytics />
        <CartProvider>
          <Header />
          <main className="flex-1">{children}</main>
          <Footer />
          <CartDrawer />
        </CartProvider>
      </body>
    </html>
  );
}
