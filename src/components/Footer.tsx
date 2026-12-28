import Link from "next/link";
import {
  BriefcaseBusiness,
  Facebook,
  FileCheck2,
  Gavel,
  House,
  Instagram,
  Mail,
  MapPin,
  Phone,
  RotateCcw,
  Scale,
  ShieldCheck
} from "lucide-react";
import { contactInfo } from "@/contactInfo";
export default function Footer() {
 return <footer className="footer"><div className="footer-main">
  <div className="footer-brand"><div className="brand"><Scale size={30}/><span><b>S. P. MODANWAL</b><small>ADVOCATE · CRIMINAL LAW</small></span></div><p>Professional legal guidance and representation with integrity, dedication and commitment to justice.</p><div className="footer-socials" aria-label="Social media"><a href="https://www.instagram.com/" target="_blank" rel="noreferrer" aria-label="Instagram"><Instagram aria-hidden="true"/></a><a href="https://www.facebook.com/" target="_blank" rel="noreferrer" aria-label="Facebook"><Facebook aria-hidden="true"/></a><a href={`mailto:${contactInfo.email}`} aria-label="Gmail"><Mail aria-hidden="true"/></a></div></div>
  <div className="footer-menu"><h4>Quick Links</h4><Link href="/"><House aria-hidden="true"/><span>Home</span></Link><Link href="/about"><Scale aria-hidden="true"/><span>About Us</span></Link><Link href="/services"><BriefcaseBusiness aria-hidden="true"/><span>Legal Services</span></Link><Link href="/contact"><Phone aria-hidden="true"/><span>Contact</span></Link></div>
  <div className="footer-menu footer-practice"><h4>Practice Areas</h4><p><Gavel aria-hidden="true"/>Criminal Law</p><p><ShieldCheck aria-hidden="true"/>Bail Applications</p><p><FileCheck2 aria-hidden="true"/>Criminal Appeals</p><p><RotateCcw aria-hidden="true"/>Criminal Revisions</p></div>
  <div className="footer-menu footer-contact"><h4>Contact Us</h4><p><Phone aria-hidden="true"/>{contactInfo.phoneLabel}</p><p><Mail aria-hidden="true"/>{contactInfo.email}</p><p><MapPin aria-hidden="true"/>Azamgarh, Uttar Pradesh</p></div>
 </div><div className="copyright">© 2026 S. P. Modanwal. All Rights Reserved.</div></footer>;
}