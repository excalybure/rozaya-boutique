import {
  retiredCollectionHandles,
  signedCostumeJewelry,
} from "./lib/categories";
import { getCanonicalRedirects } from "./lib/seo";

// With PPR, Next streams <meta> tags into <body> for most user agents. Bots in
// this list get a blocking render with metadata inside <head>. Setting this
// option replaces Next's built-in list, so the defaults (copied from
// next/dist/shared/lib/router/utils/html-bots) are repeated here, plus
// Pinterest, whose domain-claim crawler only reads <head>.
const htmlLimitedBots =
  /[\w-]+-Google|Google-[\w-]+|Chrome-Lighthouse|Slurp|DuckDuckBot|baiduspider|yandex|sogou|bitlybot|tumblr|vkShare|quora link preview|redditbot|ia_archiver|Bingbot|BingPreview|applebot|facebookexternalhit|facebookcatalog|Twitterbot|LinkedInBot|Slackbot|Discordbot|WhatsApp|SkypeUriPreview|Yeti|googleweblight|Pinterest/i;

export default {
  htmlLimitedBots,
  async redirects() {
    return [
      ...getCanonicalRedirects(),
      {
        source: "/contact",
        destination: "/policies/contact-information",
        permanent: true,
      },
      {
        source: `/search/${signedCostumeJewelry.legacyHandle}`,
        destination: signedCostumeJewelry.href,
        permanent: true,
      },
      ...retiredCollectionHandles.map((handle) => ({
        source: `/search/${handle}`,
        destination: "/search",
        permanent: true,
      })),
    ];
  },
  experimental: {
    ppr: true,
    inlineCss: true,
    useCache: true,
  },
  images: {
    formats: ["image/avif", "image/webp"],
    remotePatterns: [
      {
        protocol: "https",
        hostname: "cdn.shopify.com",
        pathname: "/s/files/**",
      },
    ],
  },
};
