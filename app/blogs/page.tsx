import type { Metadata } from "next";
import { Suspense } from "react";
import BlogPage from "./BlogPage";
import { connectDB } from "@/lib/mongodb";
import Seo from "@/models/Seo";
import { defaultSeo } from "@/lib/defaultSeo";

export async function generateMetadata(): Promise<Metadata> {
  await connectDB();

  const page = "blogs"; // 👈 match this with DB/defaultSeo

  const seo = await Seo.findOne({ page });

  const data = seo || defaultSeo[page];

  return {
    title: data?.title,
    description: data?.description,
    keywords: data?.keywords,
  };
}

export default function Page() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <BlogPage />
    </Suspense>
  );
}