import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata = {
  title: "S. P. Modanwal | Advocate | Criminal Law",
  description: "Professional criminal law practitioner at District & Sessions Court, Azamgarh and Allahabad High Court, Prayagraj."
};
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="en"><body>{children}</body></html>;
}