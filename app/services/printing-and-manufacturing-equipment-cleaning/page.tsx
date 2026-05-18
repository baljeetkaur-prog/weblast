import type { Metadata } from "next";
import PrintingCleanPage from "./PrintingCleanPage";
import { connectDB } from "@/lib/mongodb";
import Seo from "@/models/Seo";
import { defaultSeo } from "@/lib/defaultSeo";

export async function generateMetadata(): Promise<Metadata> {
  await connectDB();

  const page = "printing-and-manufacturing-equipment-cleaning"; // 👈 must match DB/defaultSeo key

  const seo = await Seo.findOne({ page });

  const data = seo || defaultSeo[page];

  return {
    title: data?.title,
    description: data?.description,
    keywords: data?.keywords,
  };
}

export default function Page() {
  return <PrintingCleanPage />;
}