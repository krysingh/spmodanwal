import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ContactForm from "@/components/ContactForm";
import Link from "next/link";
import type { ReactNode } from "react";
import { Phone, Mail, MapPin, Clock, Landmark } from "lucide-react";
import { contactInfo } from "@/contactInfo";

export default function Contact() {
  return <><Header/><main>
    <div className="page-banner"><h1>Contact Us</h1><p><Link href="/">Home</Link>　›　Contact Us</p></div>
    <section className="contact-layout contact-section section">
      <div className="contact-details">
        <h2>Get in Touch</h2>
        <p className="muted">Contact for criminal law consultation, bail matters, appeals, revisions and legal documentation.</p>
        <ContactInfo icon={<Phone/>} title="Phone" text={contactInfo.phoneLabel} href={`tel:${contactInfo.phoneTel}`}/>
        <ContactInfo icon={<Mail/>} title="Email" text={contactInfo.email} href={`mailto:${contactInfo.email}`}/>
        <ContactInfo icon={<MapPin/>} title="Office Address" text="Village & Post – Shahgarh, District – Azamgarh, Uttar Pradesh – 276001"/>
        <ContactInfo icon={<Clock/>} title="Working Hours" text="Mon – Sat: 10:00 AM – 5:00 PM"/>
        <div className="court-photo"><Landmark/><b>District & Sessions Court</b><small>Azamgarh, Uttar Pradesh</small></div>
      </div>
      <ContactForm/>
    </section>
    <section className="section location"><h2>Our Location</h2><div className="map-box"><div className="map-pattern"><MapPin size={42}/><b>District Court Azamgarh</b></div><div><h3>Find Us Here</h3><p>District & Sessions Court, Azamgarh<br/>Allahabad High Court, Prayagraj</p><a className="btn btn-dark" target="_blank" rel="noreferrer" href="https://maps.google.com/?q=District+Sessions+Court+Azamgarh">View on Google Maps →</a></div></div></section>
  </main><Footer/></>;
}

function ContactInfo({icon,title,text,href}:{icon:ReactNode,title:string,text:string,href?:string}) {
  return <div className="contact-info">{icon}<div><b>{title}</b><p>{href?<a href={href}>{text}</a>:text}</p></div></div>;
}
