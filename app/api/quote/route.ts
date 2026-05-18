import { NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import QuoteRequest from "@/models/QuoteRequest";

export async function POST(req: Request) {
  try {
    await connectDB();

    const body = await req.json();

 const newQuote = await QuoteRequest.create({
  ...body,
  attachments: body.attachments || [],
});

    return NextResponse.json(
      {
        success: true,
        data: newQuote,
      },
      { status: 201 }
    );
  } catch (error) {
    return NextResponse.json(
      {
        success: false,
        error: "Failed to save quote",
      },
      { status: 500 }
    );
  }
}
export async function GET() {
  try {
    await connectDB();

    const quotes = await QuoteRequest.find().sort({ createdAt: -1 });

    return NextResponse.json({
      success: true,
      data: quotes,
    });
  } catch (error) {
    return NextResponse.json(
      {
        success: false,
        error: "Failed to fetch quotes",
      },
      { status: 500 }
    );
  }
}