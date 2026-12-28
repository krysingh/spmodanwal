"use client";

import { useState } from "react";
import type { FormEvent } from "react";
import { contactInfo } from "@/contactInfo";

type SubmissionResponse = {
  error?: string;
  message?: string;
};

export default function ContactForm() {
  const [isSending, setIsSending] = useState(false);
  const [status, setStatus] = useState<{ type: "success" | "error"; message: string } | null>(null);

  async function sendInquiry(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const formData = new FormData(form);

    setIsSending(true);
    setStatus(null);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: formData.get("name"),
          phone: formData.get("phone"),
          email: formData.get("email"),
          message: formData.get("message"),
          website: formData.get("website"),
        }),
      });
      const result = await response.json() as SubmissionResponse;

      if (!response.ok) {
        setStatus({
          type: "error",
          message: result.error || "Your inquiry could not be delivered. Please try again or contact the office directly.",
        });
        return;
      }

      form.reset();
      setStatus({
        type: "success",
        message: result.message || "Your inquiry was sent to the office by email.",
      });
    } catch {
      setStatus({
        type: "error",
        message: "We couldn't reach the contact service. Please try again or contact the office directly.",
      });
    } finally {
      setIsSending(false);
    }
  }

  return (
    <form className="contact-form" onSubmit={sendInquiry} aria-busy={isSending}>
      <h2>Send Us an Inquiry</h2>
      <label htmlFor="inquiry-name">Your Name *</label>
      <input id="inquiry-name" name="name" required maxLength={100} placeholder="Enter your name" />
      <label htmlFor="inquiry-phone">Phone Number *</label>
      <input id="inquiry-phone" name="phone" type="tel" required maxLength={25} placeholder="Enter your phone number" />
      <label htmlFor="inquiry-email">Email (Optional)</label>
      <input id="inquiry-email" name="email" type="email" maxLength={254} placeholder="Enter your email" />
      <label htmlFor="inquiry-message">Your Message *</label>
      <textarea id="inquiry-message" name="message" required maxLength={900} rows={5} placeholder="Write your query or case details..." />
      <div className="contact-honeypot" aria-hidden="true">
        <label htmlFor="inquiry-website">Leave this field empty</label>
        <input id="inquiry-website" name="website" tabIndex={-1} autoComplete="off" />
      </div>
      <p className="contact-consent-note">
        Your details will be sent by email to {contactInfo.email} so the office can respond to your inquiry.
      </p>
      {status && (
        <p className={`contact-form-status ${status.type}`} role={status.type === "error" ? "alert" : "status"} aria-live="polite">
          {status.message}
        </p>
      )}
      <button className="btn btn-gold" type="submit" disabled={isSending}>
        {isSending ? "Sending..." : "➤ Send Message"}
      </button>
    </form>
  );
}
