import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "cdn.shopify.com",
      },
    ],
  },
  /**
   * Shopify's own theme URLs, which this storefront doesn't use. Anything
   * still pointing at them — an old ad, a Meta or Google catalogue feed, a
   * bookmark, a search result — would otherwise hit a 404.
   */
  /**
   * Vercel also serves the site on its own *.vercel.app addresses. Telling
   * search engines to skip those keeps them from listing the site under the
   * hosting company's name instead of ours.
   */
  async headers() {
    return [
      {
        source: "/:path*",
        has: [{ type: "host", value: ".*\\.vercel\\.app" }],
        headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }],
      },
    ];
  },
  async redirects() {
    return [
      // Send the production *.vercel.app addresses to the real domain. The
      // noindex header above only asks Google to forget them, and Google
      // kept listing the site under "Vercel" while it still could be reached
      // there. Left out: previews (VERCEL_ENV is "preview", so they still
      // work for testing) and /api, so a webhook set up against a
      // vercel.app address is not turned into a redirect it can't follow.
      ...(process.env.VERCEL_ENV === "production"
        ? [
            {
              source: "/:path((?!api/).*)",
              has: [{ type: "host" as const, value: ".*\\.vercel\\.app" }],
              destination: "https://www.goodnesscrafted.com/:path",
              permanent: true,
            },
          ]
        : []),
      { source: "/collections", destination: "/shop", permanent: true },
      { source: "/collections/:handle", destination: "/shop", permanent: true },
      { source: "/products", destination: "/shop", permanent: true },
      { source: "/pages/about-us", destination: "/about", permanent: true },
      { source: "/pages/contact", destination: "/contact", permanent: true },
    ];
  },
};

export default nextConfig;
