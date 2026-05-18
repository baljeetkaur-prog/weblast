import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import LayoutWrapper from "./components/LayoutWrapper";
import type { Metadata } from "next";
import { connectDB } from "@/lib/mongodb";
import Seo from "@/models/Seo";
import { defaultSeo } from "@/lib/defaultSeo";
import { Toaster } from "react-hot-toast";
import { LanguageProvider } from "./context/LanguageContext";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export async function generateMetadata(): Promise<Metadata> {
  await connectDB();

  const page = "home";

  const seo = await Seo.findOne({ page });
  const data = seo || defaultSeo[page];

  return {
    title: data?.title,
    description: data?.description,
    keywords: data?.keywords,
  };
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="min-h-full flex flex-col">
        <LanguageProvider>
          <LayoutWrapper>{children}</LayoutWrapper>
          <Toaster position="top-right" />
        </LanguageProvider>
      </body>
    </html>
  );
}