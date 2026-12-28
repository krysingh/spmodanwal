import { NextResponse } from "next/server";
export async function POST(req:Request) {
 const form=await req.formData();
 const username=process.env.ADMIN_USERNAME || "admin";
 const password=process.env.ADMIN_PASSWORD || "change-this-password";
 if(form.get("username")===username && form.get("password")===password) {
   // Add secure session/cookie authentication before deploying.
   return NextResponse.redirect(new URL("/admin/dashboard",req.url));
 }
 return NextResponse.redirect(new URL("/admin/login?error=1",req.url));
}