import nodemailer from "nodemailer";
import { NextResponse } from "next/server";
import { contactInfo } from "@/contactInfo";

export const runtime = "nodejs";

const MAX_BODY_BYTES = 12_000;
const MAX_MESSAGE_LENGTH = 900;
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

type ContactSubmission = {
  name: string;
  phone: string;
  email: string;
  message: string;
  website: string;
};

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function isValidSubmission(value: Record<string, unknown>): value is Record<keyof ContactSubmission, string> {
  return ["name", "phone", "email", "message", "website"].every((key) => typeof value[key] === "string");
}

export async function POST(request: Request) {
  const contentLength = Number(request.headers.get("content-length"));
  if (Number.isFinite(contentLength) && contentLength > MAX_BODY_BYTES) {
    return NextResponse.json({ error: "Your message is too large. Please shorten it and try again." }, { status: 413 });
  }

  let payload: unknown;
  try {
    payload = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid form submission." }, { status: 400 });
  }

  if (!isRecord(payload) || !isValidSubmission(payload)) {
    return NextResponse.json({ error: "Please complete the form using valid details." }, { status: 400 });
  }

  const submission: ContactSubmission = {
    name: payload.name.trim(),
    phone: payload.phone.trim(),
    email: payload.email.trim(),
    message: payload.message.trim(),
    website: payload.website.trim(),
  };
  const phoneDigits = submission.phone.replace(/\D/g, "");

  if (submission.website) {
    return NextResponse.json({ error: "Invalid form submission." }, { status: 400 });
  }
  if (
    !submission.name ||
    submission.name.length > 100 ||
    phoneDigits.length < 7 ||
    phoneDigits.length > 15 ||
    submission.phone.length > 25 ||
    (submission.email !== "" && (submission.email.length > 254 || !emailPattern.test(submission.email))) ||
    !submission.message ||
    submission.message.length > MAX_MESSAGE_LENGTH
  ) {
    return NextResponse.json({ error: "Please check your name, phone, email, and message, then try again." }, { status: 400 });
  }

  const gmailUser = process.env.GMAIL_USER?.trim();
  const gmailAppPassword = process.env.GMAIL_APP_PASSWORD?.replace(/\s/g, "");
  if (!gmailUser || !gmailAppPassword) {
    return NextResponse.json({
      error: "Gmail delivery is not configured yet. Please contact the office directly.",
    }, { status: 503 });
  }
  if (!emailPattern.test(gmailUser)) {
    return NextResponse.json({ error: "The office Gmail account is not configured correctly." }, { status: 500 });
  }

  const transporter = nodemailer.createTransport({
    host: "smtp.gmail.com",
    port: 465,
    secure: true,
    auth: { user: gmailUser, pass: gmailAppPassword },
    connectionTimeout: 10_000,
    greetingTimeout: 10_000,
    socketTimeout: 15_000,
  });

  try {
    const result = await transporter.sendMail({
      from: { name: "Website Contact", address: gmailUser },
      to: contactInfo.email,
      replyTo: submission.email || undefined,
      subject: `Website inquiry from ${submission.name}`,
      text: [
        "New website inquiry",
        "",
        `Name: ${submission.name}`,
        `Phone: ${submission.phone}`,
        `Email: ${submission.email || "Not provided"}`,
        "",
        "Message:",
        submission.message,
      ].join("\n"),
    });

    if (result.accepted.length === 0) {
      console.error("Gmail did not accept the contact inquiry recipient");
      return NextResponse.json({
        error: "Your inquiry could not be sent. Please try again or contact the office directly.",
      }, { status: 502 });
    }

    return NextResponse.json({
      ok: true,
      message: `Your inquiry was sent to ${contactInfo.email}.`,
    });
  } catch (error) {
    const errorCode = isRecord(error) && typeof error.code === "string" ? error.code : "UNKNOWN";
    console.error("Contact inquiry email delivery failed", { errorCode });
    return NextResponse.json({
      error: "Your inquiry could not be sent. Please try again or contact the office directly.",
    }, { status: 502 });
  } finally {
    transporter.close();
  }
}
