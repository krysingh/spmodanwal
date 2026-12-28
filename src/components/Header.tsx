"use client";

import { useState } from "react";
import Link from "next/link";
import { Scale, CalendarDays, Menu, X } from "lucide-react";
import SocialMediaToggle from "./SocialMediaToggle";
import WhatsAppButton from "./WhatsAppButton";
export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  return <><header className="header">
    <Link href="/" className="brand"><span className="brand-icon"><Scale size={28}/></span><span><b>S. P. MODANWAL</b><small>ADVOCATE · CRIMINAL LAW</small></span></Link>
    <button
      type="button"
      className="mobile-menu-button"
      aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
      aria-expanded={menuOpen}
      aria-controls="main-navigation"
      onClick={() => setMenuOpen((open) => !open)}
    >
      {menuOpen ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
    </button>
    <nav id="main-navigation" className={menuOpen ? "is-open" : ""} onClick={() => setMenuOpen(false)}>
      <Link href="/">Home</Link>
      <Link href="/about">About Us</Link>
      <Link className="nav-drop" href="/services">Legal Services</Link>
      <Link href="/contact">Contact</Link>
      <Link className="btn btn-gold mobile-nav-cta" href="/contact"><CalendarDays size={13} aria-hidden="true"/>Book Consultation</Link>
    </nav>
    <Link className="btn btn-gold header-cta" href="/contact"><CalendarDays size={13} aria-hidden="true"/>Book Consultation</Link>
  </header><SocialMediaToggle/><WhatsAppButton/></>;
}