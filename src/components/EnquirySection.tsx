"use client";

import { FormEvent, useEffect, useState } from "react";
import { COMPANY_INFO, ROSE_EV_MODELS } from "@/data/roseEvModels";
import "./EnquirySection.css";

interface EnquirySectionProps {
  selectedModelName?: string;
}

export default function EnquirySection({
  selectedModelName,
}: EnquirySectionProps) {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [model, setModel] = useState(
    selectedModelName || ROSE_EV_MODELS[0].name
  );
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    if (selectedModelName) {
      setModel(selectedModelName);
    }
  }, [selectedModelName]);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim()) {
      setError("Please enter your name and mobile number.");
      return;
    }
    setError("");
    const text = `Hello ${COMPANY_INFO.name},%0AName: ${encodeURIComponent(
      name.trim()
    )}%0APhone: ${encodeURIComponent(
      phone.trim()
    )}%0AModel: ${encodeURIComponent(model)}%0AMessage: ${encodeURIComponent(
      message.trim() || "Interested in a test ride / quotation."
    )}`;
    window.open(
      `https://wa.me/${COMPANY_INFO.whatsappNumber}?text=${text}`,
      "_blank",
      "noopener,noreferrer"
    );
  };

  return (
    <section
      id="enquiry"
      className="enquiry-section"
      aria-label="Customer Enquiry and Showroom Contact"
    >
      <div className="container">
        <div className="enquiry-grid">
          <div className="enquiry-info-card">
            <span className="ampere-eyebrow">Customer Enquiry & Showroom</span>
            <h2 className="ampere-title">Book a Test Ride or Enquire</h2>
            <p className="ampere-subtitle">
              Visit <strong>{COMPANY_INFO.name}</strong> ({COMPANY_INFO.dealershipName})
              to experience the Magnus Grand Max, Magnus Grand, Nexus EX,
              Reo-80, and X-Vyb in person.
            </p>

            <div className="enquiry-contact-list">
              <div>
                <strong>Showroom Address:</strong>
                <br />
                {COMPANY_INFO.address}
              </div>
              <div>
                <strong>Direct Phone / WhatsApp:</strong>
              </div>
            </div>

            <div className="enquiry-phone-row">
              {COMPANY_INFO.phones.map((num) => (
                <a
                  key={num}
                  href={`tel:+91${num}`}
                  className="enquiry-phone-pill"
                >
                  Call {num}
                </a>
              ))}
            </div>
          </div>

          <form className="enquiry-form" onSubmit={handleSubmit} noValidate>
            <div className="enquiry-field">
              <label htmlFor="enq-name" className="enquiry-label">
                Your Name
              </label>
              <input
                id="enq-name"
                type="text"
                className="enquiry-input"
                placeholder="Enter your full name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />
            </div>

            <div className="enquiry-field">
              <label htmlFor="enq-phone" className="enquiry-label">
                Mobile Number
              </label>
              <input
                id="enq-phone"
                type="tel"
                inputMode="tel"
                className="enquiry-input"
                placeholder="Enter 10-digit mobile number"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                required
              />
            </div>

            <div className="enquiry-field">
              <label htmlFor="enq-model" className="enquiry-label">
                Select EV Model
              </label>
              <select
                id="enq-model"
                className="enquiry-select"
                value={model}
                onChange={(e) => setModel(e.target.value)}
              >
                {ROSE_EV_MODELS.map((m) => (
                  <option key={m.id} value={m.name}>
                    {m.name} — {m.subtitle}
                  </option>
                ))}
              </select>
            </div>

            <div className="enquiry-field">
              <label htmlFor="enq-msg" className="enquiry-label">
                Message (Optional)
              </label>
              <textarea
                id="enq-msg"
                className="enquiry-textarea"
                placeholder="Ask about test ride, on-road price, or financing options..."
                value={message}
                onChange={(e) => setMessage(e.target.value)}
              />
            </div>

            {error && <p className="enquiry-error">{error}</p>}

            <div className="enquiry-submit-row">
              <button type="submit" className="enquiry-submit-btn">
                Send WhatsApp Enquiry
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
