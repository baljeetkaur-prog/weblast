import type { Metadata } from "next";
import ElectricPage from "./ElectricPage";
import { connectDB } from "@/lib/mongodb";
import Seo from "@/models/Seo";
import { defaultSeo } from "@/lib/defaultSeo";

export async function generateMetadata(): Promise<Metadata> {
  await connectDB();

  const page = "electrical-and-sensitive-equipment-cleaning"; // 👈 make sure this matches your DB key

  const seo = await Seo.findOne({ page });

  const data = seo || defaultSeo[page];

  return {
    title: data?.title,
    description: data?.description,
    keywords: data?.keywords,
  };
}

export default function Page() {
  return <ElectricPage />;
}