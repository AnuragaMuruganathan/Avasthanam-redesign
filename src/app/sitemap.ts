import type { MetadataRoute } from "next";
import { site } from "@/content/site";
import { retreats } from "@/content/retreats";
import { programs } from "@/content/programs";
import { articles } from "@/content/articles";

const staticRoutes = [
  "", "about-us", "ourteachers", "spiritual-counselling", "18-siddhas", "affiliations", "yttc", "blog", "faqs",
  "contact", "terms-and-condition", "privacy-policy",
];

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    ...staticRoutes.map((r) => ({ url: `${site.url}/${r}`, priority: r === "" ? 1 : 0.7 })),
    ...[...retreats, ...programs].map((p) => ({ url: `${site.url}/${p.slug}`, priority: 0.9 })),
    ...articles.map((a) => ({ url: `${site.url}/${a.slug}`, lastModified: a.date, priority: 0.5 })),
  ];
}
