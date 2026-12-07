"use client";

import { useState, useEffect, FormEvent } from "react";

interface ContactModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function ContactModal({ isOpen, onClose }: ContactModalProps) {
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitted(true);
    e.currentTarget.reset();
  };

  const handleClose = () => {
    setSubmitted(false);
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="contact-modal-title"
    >
      <div onClick={handleClose} className="fixed inset-0 bg-on-surface/50" />
      <div className="relative z-10 w-full max-w-md bg-surface-card text-on-surface-card rounded-xl p-6 shadow-xl border border-outline-variant flex flex-col gap-4">
        <div className="flex items-center justify-between">
          <h3 id="contact-modal-title" className="font-headline text-headline-md text-on-surface-card">
            Contact SAVORÉ
          </h3>
          <button
            onClick={handleClose}
            type="button"
            aria-label="Close contact dialog"
            className="w-9 h-9 rounded-full bg-surface text-on-surface flex items-center justify-center hover:bg-surface-muted"
          >
            <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
              close
            </span>
          </button>
        </div>

        <p className="font-body text-body-sm text-on-surface-muted">
          Tell us about your dining or event inquiry and our hospitality team will reply shortly.
        </p>

        <form onSubmit={handleSubmit} className="flex flex-col gap-3">
          <input
            type="text"
            required
            aria-label="Your name"
            placeholder="Your name"
            className="w-full px-3.5 py-2.5 rounded bg-surface border border-outline-variant text-on-surface font-body text-body-sm focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none"
          />
          <input
            type="email"
            required
            aria-label="Email address"
            placeholder="Email address"
            className="w-full px-3.5 py-2.5 rounded bg-surface border border-outline-variant text-on-surface font-body text-body-sm focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none"
          />
          <select
            aria-label="Service type"
            className="w-full px-3.5 py-2.5 rounded bg-surface border border-outline-variant text-on-surface font-body text-body-sm focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none"
          >
            <option>Dine In Reservation</option>
            <option>Takeaway Order</option>
            <option>Food Delivery</option>
            <option>Special Events &amp; Catering</option>
          </select>
          <textarea
            rows={3}
            required
            aria-label="Message"
            placeholder="Share preferred date, guest count, or questions..."
            className="w-full px-3.5 py-2.5 rounded bg-surface border border-outline-variant text-on-surface font-body text-body-sm focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none"
          />
          <button
            type="submit"
            className="w-full px-5 py-3 rounded bg-primary text-on-primary font-label text-label-lg hover:bg-primary-hover transition-colors"
          >
            Send Inquiry
          </button>
        </form>

        {submitted && (
          <p className="font-body text-body-sm text-primary">
            Inquiry received! Our team will reach out within 24 hours.
          </p>
        )}
      </div>
    </div>
  );
}