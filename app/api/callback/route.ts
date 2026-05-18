import { NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import CallRequest from "@/models/CallRequest";

// ✅ Save callback request
export async function POST(req: Request) {
  try {
    await connectDB();

    const body = await req.json();

    const newRequest = await CallRequest.create(body);

    return NextResponse.json({
      success: true,
      data: newRequest,
    });
  } catch (error) {
    return NextResponse.json(
      { success: false, message: "Failed to save request" },
      { status: 500 }
    );
  }
}

// ✅ Fetch all callback requests (admin)
export async function GET() {
  try {
    await connectDB();

    const requests = await CallRequest.find().sort({ createdAt: -1 });

    return NextResponse.json({
      success: true,
      data: requests,
    });
  } catch (error) {
    return NextResponse.json(
      { success: false, message: "Failed to fetch requests" },
      { status: 500 }
    );
  }
}