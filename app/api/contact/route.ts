import { NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import ContactQuery from "@/models/ContactQuery";

// ✅ Save form
export async function POST(req: Request) {
  try {
    await connectDB();

    const body = await req.json();

    const query = await ContactQuery.create({
      ...body,
      attachments: body.attachments || [], // ✅ SAME LOGIC
    });

    return NextResponse.json(
      { success: true, data: query },
      { status: 201 }
    );
  } catch (err) {
    return NextResponse.json(
      { success: false, message: "Error saving data" },
      { status: 500 }
    );
  }
}

// ✅ Fetch all queries
export async function GET() {
  try {
    await connectDB();

    const queries = await ContactQuery.find().sort({ createdAt: -1 });

    return NextResponse.json({
      success: true,
      data: queries,
    });
  } catch (err) {
    return NextResponse.json(
      { success: false, message: "Error fetching data" },
      { status: 500 }
    );
  }
}