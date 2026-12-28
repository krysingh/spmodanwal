import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Check, Scale } from "lucide-react";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import { legalServices } from "@/legalServices";

export const metadata: Metadata = {
  title: "Legal Services | S. P. Modanwal, Advocate",
  description: "Explore legal guidance and representation for criminal law, bail applications, family law, property matters, consultations and related legal matters.",
};

export default function ServicesPage() {
  return (
    <>
      <Header />
      <main>
        <section className="page-banner services-page-banner">
          <span className="eyebrow">LEGAL GUIDANCE · CLIENT-FOCUSED SUPPORT</span>
          <h1>Our Legal Services</h1>
          <p>Explore the areas where S. P. Modanwal provides legal guidance and representation.</p>
          <div className="services-breadcrumb">
            <Link href="/">Home</Link>
            <span aria-hidden="true">›</span>
            <span>Legal Services</span>
          </div>
        </section>
        <section className="section services-overview">
          <div className="section-title">
            <span />
            <h2>How We Can Assist</h2>
            <span />
            <p>Clear guidance, careful preparation, and support suited to your legal matter.</p>
          </div>
          <div className="services-detail-grid">
            {legalServices.map(({ id, title, description, details, focus, icon: Icon, image, alt }, index) => (
              <article className="legal-service-card" id={id} key={id}>
                <div className="legal-service-image">
                  <img src={image} alt={alt} loading="lazy" />
                  <span className="legal-service-number">{String(index + 1).padStart(2, "0")}</span>
                </div>
                <div className="legal-service-content">
                  <div className="legal-service-heading">
                    <span className="legal-service-icon"><Icon aria-hidden="true" /></span>
                    <h2>{title}</h2>
                  </div>
                  <p className="legal-service-summary">{description}</p>
                  <p className="legal-service-details">{details}</p>
                  <ul>
                    {focus.map((item) => (
                      <li key={item}><Check aria-hidden="true" />{item}</li>
                    ))}
                  </ul>
                  <Link className="legal-service-link" href="/contact">
                    Discuss your matter <ArrowRight aria-hidden="true" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </section>
        <section className="services-page-cta">
          <div className="services-page-cta-icon"><Scale aria-hidden="true" /></div>
          <div>
            <span>Need legal guidance?</span>
            <h2>Let’s discuss your matter</h2>
            <p>Contact the office to arrange a consultation and discuss appropriate next steps.</p>
          </div>
          <Link className="btn btn-gold" href="/contact">Contact Us <ArrowRight aria-hidden="true" /></Link>
        </section>
      </main>
      <Footer />
    </>
  );
}
