import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Link from "next/link";
import type { ReactNode } from "react";
import { Scale, Target, Eye, Award, Handshake, ShieldCheck, Briefcase, GraduationCap, BookOpen } from "lucide-react";

const education = [
  ["LL.B.", "VBSPU, Jaunpur", "2021"],
  ["M.Com.", "VBSPU, Jaunpur", "2018"],
  ["B.Com.", "VBSPU, Jaunpur", "2016"],
  ["Intermediate", "UP Board", "2013"],
  ["High School", "UP Board", "2011"],
];

export default function About() {
  return <><Header/><main>
    <div className="page-banner"><h1>About the Advocate</h1><p><Link href="/">Home</Link>　›　About Us</p></div>
    <section className="about-intro section">
      <div className="profile-placeholder"><img src="/sp-modanwal.png" alt="S. P. Modanwal, Advocate" /></div>
      <div className="about-copy">
        <span className="eyebrow">ADVOCATE · CRIMINAL LAW PRACTITIONER</span>
        <h2>S. P. Modanwal<br/><span>Surya Prakash Modanwal</span></h2><div className="gold-line"/>
        <p>S. P. Modanwal is an Advocate practicing in Criminal Law and Criminal Litigation. With an academic background in Commerce and Law, he brings knowledge of legal procedures, statutory provisions, legal documentation and court proceedings.</p>
        <p>His professional interests include criminal case representation, regular and anticipatory bail, criminal appeals, revisions and trial court proceedings.</p>
        <Info icon={<GraduationCap/>} title="Legal Qualification" desc="LL.B. · VBSPU, Jaunpur · 2021"/>
        <Info icon={<Scale/>} title="Court Practice" desc="District & Sessions Court, Azamgarh · Allahabad High Court, Prayagraj"/>
        <Info icon={<ShieldCheck/>} title="Professional Approach" desc="Dedicated legal guidance · Case preparation · Representation"/>
      </div>
    </section>
    <section className="section credentials">
      <SectionTitle title="Education & Qualifications"/>
      <div className="credentials-grid">
        <article className="credential-card"><h3><BookOpen/> Academic Education</h3><div className="education-table">{education.map(([qualification, school, year])=><div className="education-row" key={qualification}><b>{qualification}</b><span>{school}</span><small>{year}</small></div>)}</div></article>
        <article className="credential-card"><h3><Briefcase/> Professional Experience</h3><p>Legal education and exposure to criminal law during LL.B., followed by professional involvement in legal practice and criminal litigation.</p><p>Previously worked for eight years with V.S.P. Associates, Chartered Accountants Firm, with experience in accounts, income tax, GST, financial documentation and taxation-related work.</p><h4>Additional Qualifications</h4><p>CCC · DCA · CCCA · Tally ERP 9 · Advanced Tally · Computer and Internet Applications</p></article>
      </div>
    </section>
    <section className="section beige mission-section"><SectionTitle title="Our Mission & Vision"/><div className="mission-grid"><article><Target/><h3>Our Mission</h3><p>To provide professional legal services with dedication and integrity, and assist clients with appropriate legal guidance and effective case preparation.</p></article><article><Eye/><h3>Our Vision</h3><p>To uphold the principles of justice and the rule of law through responsible legal practice and clear guidance.</p></article></div></section>
    <section className="section practice-section"><SectionTitle title="Areas of Practice"/><div className="why-grid practice-grid">{[["Criminal Law","Criminal litigation and trial court proceedings."],["Bail Matters","Regular and anticipatory bail applications."],["Appeals & Revisions","Criminal appeals, revisions and related proceedings."],["Legal Documentation","Legal drafting, case preparation and statutory research."]].map(([title,desc], i)=><article key={title}>{i===0?<Scale/>:i===1?<ShieldCheck/>:i===2?<Award/>:<Handshake/>}<h3>{title}</h3><p>{desc}</p></article>)}</div></section>
    <div className="cta-banner"><div><h2>Let's Discuss Your Case</h2><p>Contact S. P. Modanwal for legal consultation.</p></div><Link href="/contact" className="btn btn-gold">Book a Consultation →</Link></div>
  </main><Footer/></>;
}

function Info({icon,title,desc}:{icon:ReactNode,title:string,desc:string}) {
  return <div className="info-row">{icon}<div><b>{title}</b><p>{desc}</p></div></div>;
}
function SectionTitle({title}:{title:string}) {
  return <div className="section-title"><span/><h2>{title}</h2><span/></div>;
}
