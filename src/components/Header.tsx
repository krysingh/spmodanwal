import Link from "next/link";
import { Scale, CalendarDays } from "lucide-react";
import SocialMediaToggle from "./SocialMediaToggle";
import WhatsAppButton from "./WhatsAppButton";
export default function Header() {
  return <><header className="header">
    <Link href="/" className="brand"><span className="brand-icon"><Scale size={28}/></span><span><b>S. P. MODANWAL</b><small>ADVOCATE · CRIMINAL LAW</small></span></Link>
    <nav><Link href="/">Home</Link><Link href="/about">About Us</Link><Link className="nav-drop" href="/services">Legal Services</Link><Link href="/contact">Contact</Link></nav>
    <Link className="btn btn-gold header-cta" href="/contact"><CalendarDays size={13} aria-hidden="true"/>Book Consultation</Link>
  </header><SocialMediaToggle/><WhatsAppButton/></>;
}