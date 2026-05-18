import type { Metadata } from "next";
import GalleryPage from "./GalleryPage";
import { connectDB } from "@/lib/mongodb";
import Seo from "@/models/Seo";
import { defaultSeo } from "@/lib/defaultSeo";

export async function generateMetadata(): Promise<Metadata> {
  await connectDB();

  const page = "gallery"; // 

  const seo = await Seo.findOne({ page });

  const data = seo || defaultSeo[page];

  return {
    title: data?.title,
    description: data?.description,
    keywords: data?.keywords,
  };
}

export default function Page() {
  return <GalleryPage />;
}