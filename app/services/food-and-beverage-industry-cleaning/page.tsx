import type { Metadata } from "next";
import FoodPage from "./FoodPage";
import { connectDB } from "@/lib/mongodb";
import Seo from "@/models/Seo";
import { defaultSeo } from "@/lib/defaultSeo";

export async function generateMetadata(): Promise<Metadata> {
  await connectDB();

  const page = "food-and-beverage-industry-cleaning"; // 👈 make sure this matches your DB/defaultSeo key

  const seo = await Seo.findOne({ page });

  const data = seo || defaultSeo[page];

  return {
    title: data?.title,
    description: data?.description,
    keywords: data?.keywords,
  };
}

export default function Page() {
  return <FoodPage />;
}