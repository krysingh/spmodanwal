"use client";

import { useState } from "react";
import { Facebook, Instagram, Mail, Share2, X } from "lucide-react";
import { contactInfo } from "@/contactInfo";

export default function SocialMediaToggle() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className={`social-media-widget${isOpen ? " is-open" : ""}`}>
      <div id="social-media-links" className="social-media-links" aria-hidden={!isOpen}>
        <a
          href="https://www.instagram.com/"
          target="_blank"
          rel="noreferrer"
          aria-label="Visit Instagram"
          title="Instagram"
          tabIndex={isOpen ? 0 : -1}
        >
          <Instagram aria-hidden="true" />
        </a>
        <a
          href="https://www.facebook.com/"
          target="_blank"
          rel="noreferrer"
          aria-label="Visit Facebook"
          title="Facebook"
          tabIndex={isOpen ? 0 : -1}
        >
          <Facebook aria-hidden="true" />
        </a>
        <a
          href={`mailto:${contactInfo.email}`}
          aria-label="Email S. P. Modanwal"
          title="Gmail"
          tabIndex={isOpen ? 0 : -1}
        >
          <Mail aria-hidden="true" />
        </a>
      </div>
      <button
        type="button"
        className="social-media-toggle-button"
        aria-expanded={isOpen}
        aria-controls="social-media-links"
        onClick={() => setIsOpen((open) => !open)}
      >
        <span>Social Media</span>
        {isOpen ? <X aria-hidden="true" /> : <Share2 aria-hidden="true" />}
      </button>
    </div>
  );
}
