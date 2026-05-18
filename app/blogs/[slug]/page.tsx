import type { Metadata } from "next";
import BlogDetailPage from "./BlogDetailPage";

function formatSlug(slug: string) {
  return slug
    .replace(/-/g, " ")
    .replace(/\b\w/g, (char) => char.toUpperCase());
}

async function getBlogSEO(slug: string) {
  const title = formatSlug(slug);

  return {
    title: `${title} | WeBlast Blog`,
    description: `Learn about ${title.toLowerCase()} and how dry ice blasting improves industrial cleaning efficiency.`,
    keywords: ["dry ice blasting", "industrial cleaning", title],
  };
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;

  const seo = await getBlogSEO(slug);

  return {
    title: seo.title,
    description: seo.description,
    keywords: seo.keywords,
  };
}

export default async function Page({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  return <BlogDetailPage slug={slug} />;
}