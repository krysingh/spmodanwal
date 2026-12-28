import { MessageCircle, Phone } from "lucide-react";
import { contactInfo } from "@/contactInfo";

export default function WhatsAppButton() {
  return (
    <a
      className="whatsapp-float"
      href={`https://wa.me/${contactInfo.whatsapp}`}
      target="_blank"
      rel="noreferrer"
      aria-label="Chat with S. P. Modanwal on WhatsApp"
      title="Chat on WhatsApp"
    >
      <MessageCircle aria-hidden="true" />
      <Phone className="whatsapp-float-phone" aria-hidden="true" />
    </a>
  );
}
