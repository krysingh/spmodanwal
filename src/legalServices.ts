import { FileText, Gavel, House, Landmark, Scale, Users } from "lucide-react";
import type { LucideIcon } from "lucide-react";

type LegalService = {
  id: string;
  title: string;
  description: string;
  details: string;
  focus: readonly string[];
  icon: LucideIcon;
  image: string;
  alt: string;
};

export const legalServices = [
  {
    id: "criminal-law",
    title: "Criminal Law",
    description: "Criminal case representation, trial proceedings, appeals and revisions.",
    details: "Legal guidance and representation for criminal matters, with careful case preparation and support through court proceedings.",
    focus: ["Criminal case representation", "Trial-court proceedings", "Appeals and revisions"],
    icon: Gavel,
    image: "/services/criminal-law.png",
    alt: "Criminal law gavel with scales of justice",
  },
  {
    id: "bail-applications",
    title: "Bail Applications",
    description: "Regular and anticipatory bail matters.",
    details: "Guidance for regular and anticipatory bail applications, including preparation and representation based on the circumstances of the case.",
    focus: ["Regular bail applications", "Anticipatory bail matters", "Application preparation"],
    icon: Scale,
    image: "/services/bail-matters.png",
    alt: "Golden scales of justice in front of law books",
  },
  {
    id: "family-law",
    title: "Family Law",
    description: "Legal guidance for family-related matters and proceedings.",
    details: "Consultation and legal guidance for family-related concerns, relevant documentation, and appropriate proceedings.",
    focus: ["Family-related legal guidance", "Documentation support", "Proceeding-related consultation"],
    icon: Users,
    image: "/services/family-law.png",
    alt: "Family figures with law books and a judge's gavel",
  },
  {
    id: "property-matters",
    title: "Property Matters",
    description: "Property disputes, documentation and related legal matters.",
    details: "Assistance with property-related disputes, review and preparation of relevant documents, and guidance on related legal proceedings.",
    focus: ["Property dispute guidance", "Documentation matters", "Related proceedings"],
    icon: House,
    image: "/services/property-matters.png",
    alt: "House, property law book and scales of justice",
  },
  {
    id: "legal-consultation",
    title: "Legal Consultation",
    description: "Case consultation, legal research and documentation.",
    details: "Discuss your case circumstances, understand relevant legal considerations, and identify useful documentation and next steps.",
    focus: ["Case consultation", "Legal research", "Documentation support"],
    icon: FileText,
    image: "/services/legal-consultation.png",
    alt: "Advocate consulting a client about legal documents",
  },
  {
    id: "other-legal-matters",
    title: "Other Legal Matters",
    description: "Legal guidance for related matters and proceedings.",
    details: "For related legal concerns, discuss the issue and available next steps through a consultation.",
    focus: ["Initial issue discussion", "Related legal guidance", "Next-step consultation"],
    icon: Landmark,
    image: "/services/other-legal-matters.png",
    alt: "Courthouse with columns and Lady Justice",
  },
] satisfies readonly LegalService[];
