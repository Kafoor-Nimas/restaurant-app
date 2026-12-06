"use client";

import { useState, FormEvent } from "react";
import Link from "next/link";

export default function Footer() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail("");
  };

  return (
    <footer className="bg-primary text-on-primary border-t border-primary-hover pt-14 pb-8">
      <div className="max-w-[1600px] mx-auto px-6 flex flex-col gap-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand & Description */}
          <div className="flex flex-col gap-4">
            <div className="inline-flex items-center gap-2.5">
              <span className="w-8 h-8 rounded-full bg-accent text-on-accent flex items-center justify-center">
                <span
                  className="material-symbols-outlined text-title-md"
                  aria-hidden="true"
                >
                  restaurant
                </span>
              </span>
              <span className="font-display text-headline-sm text-on-primary">
                SAVORÉ
              </span>
            </div>
            <p className="font-body text-body-sm text-primary-container">
              Good Food. Great Moments. Handcrafted dishes made daily with fresh
              seasonal ingredients.
            </p>
            <div className="flex items-center gap-3 pt-1">
              <Link
                href="#instagram"
                aria-label="Instagram"
                className="w-9 h-9 rounded-full bg-primary-hover text-on-primary flex items-center justify-center hover:bg-accent hover:text-on-accent transition-colors"
              >
                <span
                  className="material-symbols-outlined text-title-md"
                  aria-hidden="true"
                >
                  photo_camera
                </span>
              </Link>
              <Link
                href="#facebook"
                aria-label="Facebook"
                className="w-9 h-9 rounded-full bg-primary-hover text-on-primary flex items-center justify-center hover:bg-accent hover:text-on-accent transition-colors"
              >
                <span
                  className="material-symbols-outlined text-title-md"
                  aria-hidden="true"
                >
                  public
                </span>
              </Link>
              <Link
                href="#mail"
                aria-label="Email"
                className="w-9 h-9 rounded-full bg-primary-hover text-on-primary flex items-center justify-center hover:bg-accent hover:text-on-accent transition-colors"
              >
                <span
                  className="material-symbols-outlined text-title-md"
                  aria-hidden="true"
                >
                  mail
                </span>
              </Link>
            </div>
          </div>

          {/* Quick Links */}
          <div className="flex flex-col gap-3">
            <h3 className="font-title text-title-md text-on-primary">
              Quick Links
            </h3>
            <ul className="flex flex-col gap-2.5">
              <li>
                <Link
                  href="#top"
                  className="font-body text-body-sm text-primary-container hover:text-on-primary"
                >
                  Home
                </Link>
              </li>
              <li>
                <Link
                  href="#popular-menu"
                  className="font-body text-body-sm text-primary-container hover:text-on-primary"
                >
                  Digital Menu
                </Link>
              </li>
              <li>
                <Link
                  href="#why-choose-us"
                  className="font-body text-body-sm text-primary-container hover:text-on-primary"
                >
                  Our Services
                </Link>
              </li>
              <li>
                <Link
                  href="#about-preview"
                  className="font-body text-body-sm text-primary-container hover:text-on-primary"
                >
                  About Us
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact & Opening Hours */}
          <div className="flex flex-col gap-3">
            <h3 className="font-title text-title-md text-on-primary">
              Visit &amp; Hours
            </h3>
            <p className="font-body text-body-sm text-primary-container">
              418 Main Street, Colombo 10
              <br />
              hello@savorebistro.com
              <br />
              (+94) 0778945679
            </p>
            <p className="font-body text-body-sm text-primary-container">
              Mon–Thu: 11:30 AM – 10:00 PM
              <br />
              Fri–Sun: 1:00 PM – 11:00 PM
            </p>
          </div>

          {/* Newsletter */}
          <div className="flex flex-col gap-3">
            <h3 className="font-title text-title-md text-on-primary">
              Seasonal Updates
            </h3>
            <p className="font-body text-body-sm text-primary-container">
              Receive seasonal menu previews and chef tasting invitations.
            </p>
            <form onSubmit={handleSubmit} className="flex flex-col gap-2.5">
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                aria-label="Email address"
                placeholder="Enter your email"
                className="w-full px-3.5 py-2.5 rounded bg-surface-card text-on-surface-card placeholder:text-on-surface-muted border-0 focus:ring-2 focus:ring-accent font-body text-body-sm"
              />
              <button
                type="submit"
                className="w-full px-4 py-2.5 rounded bg-accent text-on-accent font-label text-label-lg hover:opacity-90 transition-opacity"
              >
                Subscribe
              </button>
            </form>
            {subscribed && (
              <p className="font-body text-body-sm text-primary-container">
                Thank you for subscribing to SAVORÉ.
              </p>
            )}
          </div>
        </div>

        <div className="pt-6 border-t border-primary-hover flex flex-col sm:flex-row items-center justify-between gap-4 text-primary-container">
          <p className="font-body text-body-sm">
            © 2026 SAVORÉ Restaurant. All rights reserved.
          </p>
          <p className="font-body text-body-sm">
            Crafted with fresh ingredients &amp; warm hospitality.
          </p>
        </div>
      </div>
    </footer>
  );
}
