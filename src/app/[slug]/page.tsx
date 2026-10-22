import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { retreats } from "@/content/retreats";
import { programs } from "@/content/programs";
import { articles } from "@/content/articles";
import { ProgramTemplate } from "@/components/templates/ProgramTemplate";
import { ArticleTemplate } from "@/components/templates/ArticleTemplate";

const pages = [...retreats, ...programs];

// Every slug is prerendered, so letting navigation wait on the route's own HTML is effectively instant.
export const instant = false;

export function generateStaticParams() {
  return [...pages.map((p) => ({ slug: p.slug })), ...articles.map((a) => ({ slug: a.slug }))];
}

type Params = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const page = pages.find((p) => p.slug === slug);
  const article = articles.find((a) => a.slug === slug);
  const hit = page ?? article;
  if (!hit) return {};
  const image = page ? page.hero.src : article!.image.src;
  return {
    title: hit.seo.title,
    description: hit.seo.description,
    alternates: { canonical: `/${slug}` },
    openGraph: { title: hit.seo.title, description: hit.seo.description, images: [image], type: article ? "article" : "website" },
  };
}

export default async function Page({ params }: Params) {
  const { slug } = await params;
  const page = pages.find((p) => p.slug === slug);
  if (page) return <ProgramTemplate page={page} related={pages.filter((p) => p.group === page.group && p.slug !== slug)} />;
  const article = articles.find((a) => a.slug === slug);
  if (article) {
    const newest = articles.filter((a) => a.slug !== slug).sort((a, b) => b.date.localeCompare(a.date));
    return <ArticleTemplate article={article} more={newest.slice(0, 3)} />;
  }
  notFound();
}
