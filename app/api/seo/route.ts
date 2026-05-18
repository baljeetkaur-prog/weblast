import { NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import Seo from "@/models/Seo";
import { defaultSeo } from "@/lib/defaultSeo";

export async function GET(req: Request) {
  await connectDB();

  const { searchParams } = new URL(req.url);
  const page = searchParams.get("page");

  try {
    if (page) {
      const seo = await Seo.findOne({ page });

      // ✅ if DB data exists → return it
      if (seo) {
        return NextResponse.json({ success: true, data: seo });
      }

      // ✅ else return default SEO
      const fallback = defaultSeo[page];

      return NextResponse.json({
        success: true,
        data: {
          page,
          title: fallback?.title || "",
          description: fallback?.description || "",
          keywords: fallback?.keywords || "",
        },
      });
    }

    const all = await Seo.find();
    return NextResponse.json({ success: true, data: all });

  } catch (error) {
    return NextResponse.json({ success: false });
  }
}

// CREATE / UPDATE
export async function POST(req: Request) {
  await connectDB();

  try {
    const body = await req.json();

    const updated = await Seo.findOneAndUpdate(
      { page: body.page },
      body,
      { new: true, upsert: true }
    );

    return NextResponse.json({ success: true, data: updated });
  } catch (error) {
    return NextResponse.json({ success: false });
  }
}