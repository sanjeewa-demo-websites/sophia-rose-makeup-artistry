"use client";

import { useState, type FormEvent } from "react";
import { Arrow } from "@/components/ui/arrow";
import { services } from "@/content/home";

export function Booking() {
  const [submitted, setSubmitted] = useState(false);

  function previewInquiry(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitted(true);
  }

  return (
    <section id="contact" tabIndex={-1} className="booking-section" aria-labelledby="booking-heading">
      <div className="booking-inner">
        <div className="booking-copy">
          <div className="eyebrow"><span /> Let&apos;s connect</div>
          <h2 id="booking-heading">Let&apos;s create something <em>beautiful.</em></h2>
          <p>Tell me a little about your occasion, the look you&apos;re dreaming of and the details that matter to you.</p>
          <p className="booking-aside">Your moment. Your beauty. Your story.</p>
        </div>
        <form className="booking-form" aria-labelledby="inquiry-title" aria-describedby="inquiry-disclaimer" autoComplete="off" onSubmit={previewInquiry} onChange={() => setSubmitted(false)}>
          <div className="booking-form-intro"><h3 id="inquiry-title">Start your inquiry</h3><p id="inquiry-disclaimer">Demo preview — this form does not send or save personal information. Use sample details. Name, email and service are required.</p></div>
          <div className="booking-field-row">
            <label htmlFor="inquiry-name">Your name<input id="inquiry-name" type="text" placeholder="e.g. Alex" required maxLength={100} /></label>
            <label htmlFor="inquiry-email">Email address<input id="inquiry-email" type="email" placeholder="alex@example.com" required maxLength={200} /></label>
          </div>
          <div className="booking-field-row">
            <label htmlFor="inquiry-service">Service<select id="inquiry-service" defaultValue="" required><option value="" disabled>Select service</option>{services.map((service) => <option key={service.id} value={service.id}>{service.name}</option>)}<option value="other">Other / not sure</option></select></label>
            <label htmlFor="inquiry-date"><span>Event date <span className="optional">(optional)</span></span><input type="date" id="inquiry-date" /></label>
          </div>
          <label htmlFor="inquiry-message"><span>Tell me a little more <span className="optional">(optional)</span></span><textarea id="inquiry-message" placeholder="Location, occasion, or the look you have in mind..." rows={3} maxLength={1000} /></label>
          <button className="booking-submit" type="submit">Preview inquiry <Arrow diagonal /></button>
          {submitted && <p className="booking-feedback" role="status">Your sample inquiry is ready. This is a demo; nothing was sent or stored.</p>}
        </form>
      </div>
    </section>
  );
}
