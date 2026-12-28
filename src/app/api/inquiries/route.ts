import { NextResponse } from "next/server";
import mongoose from "mongoose";

interface InquiryDocument {
  name: string;
  phone: string;
  email: string;
  message: string;
  status: string;
  createdAt: Date;
}

const schema = new mongoose.Schema<InquiryDocument>({
  name: { type: String, required: true },
  phone: { type: String, required: true },
  email: { type: String, required: true },
  message: { type: String, required: true },
  status: { type: String, default: "New" },
  createdAt: { type: Date, default: Date.now },
});

const Inquiry: mongoose.Model<InquiryDocument> =
  (mongoose.models.Inquiry as mongoose.Model<InquiryDocument> | undefined) ||
  mongoose.model<InquiryDocument>("Inquiry", schema);

export async function POST(req:Request) {
  try {
    const form = await req.formData();
    if (!process.env.MONGODB_URI) return NextResponse.json({message:"Add MONGODB_URI to .env.local"}, {status:500});
    if (mongoose.connection.readyState===0) await mongoose.connect(process.env.MONGODB_URI);
    await Inquiry.create({
      name: String(form.get("name") ?? ""),
      phone: String(form.get("phone") ?? ""),
      email: String(form.get("email") ?? ""),
      message: String(form.get("message") ?? ""),
    });
    return NextResponse.redirect(new URL("/contact?sent=1", req.url));
  } catch(e) { return NextResponse.json({message:"Unable to save inquiry"}, {status:500}); }
}