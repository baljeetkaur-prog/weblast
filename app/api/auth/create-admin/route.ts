import bcrypt from "bcrypt";
import { connectDB } from "@/lib/mongodb";
import Admin from "@/models/Admin";

export async function GET() {
  await connectDB();

  const email = "admin@weblast.com";
  const password = "weblast2026#";

  const hashed = await bcrypt.hash(password, 10);

  // remove old admin first
  await Admin.deleteMany({ email });

  await Admin.create({
    email,
    password: hashed,
  });

  return Response.json({ message: "Admin reset successfully" });
}