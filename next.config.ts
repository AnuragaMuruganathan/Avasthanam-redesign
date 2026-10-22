import type { NextConfig } from "next";

// Every page of the old PHP site keeps its slug; the .php URL 301s to the clean one.
const legacySlugs = [
  "about-us", "ourteachers", "spiritual-counselling", "blog", "contact", "terms-and-condition",
  "privacy-policy", "18-siddhas", "kundalini-retreat", "3-k-kundalini-workshop-in-bali",
  "vipassana-retreat", "spiritual-retreat", "kriya-yoga-retreat", "kundalini-yoga-teacher-training",
  "yttc", "kriya-yoga-initiation", "online-yoga-classes",
  "100-hours-kundalini-yoga-teacher-training-in-bali", "200-hours-kundalini-yoga-teacher-training-in-bali",
  "500-hours-kundalini-yoga-teacher-training-in-bali", "100-hrs-yoga-teacher-training-in-bali-indonesia",
  "200-hours-yoga-teacher-training-in-bali", "300-hours-yoga-teacher-training-in-bali",
  "yoga-retreat-in-bali-blog", "kundalini-yoga-retreat", "awaken-your-inner-power-3k-kundalini-workshop-bali",
  "silence-as-medicine-vipassana-retreats-heal-mind-body-soul", "spiritual-and-yoga-blog",
  "10-days-kundalini-workshop-bali",
];

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  images: {
    // Sources are capped at 2000px by scripts/optimize-images.mjs, so wider variants are never needed.
    deviceSizes: [640, 750, 828, 1080, 1200, 1920],
    qualities: [70, 82],
    formats: ["image/avif", "image/webp"],
    minimumCacheTTL: 2678400,
    // Only the site's own photos are optimized; anything else (or any query-string variant) is a 400,
    // so the optimizer can't be used to rack up transformations.
    localPatterns: [{ pathname: "/assets/images/**", search: "" }],
  },
  async redirects() {
    return [
      { source: "/index.php", destination: "/", permanent: true },
      // The old site misspelled this slug; the page now lives at /affiliations.
      { source: "/affilations", destination: "/affiliations", permanent: true },
      { source: "/affilations.php", destination: "/affiliations", permanent: true },
      { source: "/FAQs.php", destination: "/faqs", permanent: true },
      { source: "/yoga-teacher-training-bali.php", destination: "/yttc", permanent: true },
      { source: "/kundalini-yoga-teacher-training-bali", destination: "/kundalini-yoga-teacher-training", permanent: true },
      {
        source: "/200-hour-kundalini-yoga-teacher-training-bali",
        destination: "/200-hours-kundalini-yoga-teacher-training-in-bali",
        permanent: true,
      },
      ...legacySlugs.map((slug) => ({ source: `/${slug}.php`, destination: `/${slug}`, permanent: true })),
    ];
  },
};

export default nextConfig;
