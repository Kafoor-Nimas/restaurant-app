"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";

const HERO_SLIDES = [
  {
    src: "/hero2.jpeg",
    alt: "Beautifully plated SAVORÉ signature restaurant dish",
    caption: "Signature Cuisine",
  },
  {
    src: "/saffron-chicken-bowl2.jpeg",
    alt: "Creamy gourmet pasta with fresh herbs",
    caption: "Chef's Special",
  },
  {
    src: "/heritage-cheeseburger2.jpeg",
    alt: "Elegant restaurant dessert on a ceramic plate",
    caption: "Sweet Creations",
  },
];

export default function Hero() {
  const [activeSlide, setActiveSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section
      aria-label="Welcome to SAVORÉ"
      className="relative overflow-hidden bg-gradient-to-r from-surface to-surface-muted py-9 md:py-12 lg:py-14 lg:min-h-[680px] flex items-center"
    >
      {/* Subtle Botanical Line Art (Top-Right) */}
      <svg
        aria-hidden="true"
        className="hidden lg:block pointer-events-none absolute top-6 right-8 w-44 h-44 text-accent opacity-35"
        viewBox="0 0 200 200"
        fill="none"
      >
        <path
          d="M165 25C130 55 105 95 92 155"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
        <path
          d="M138 56C120 48 106 54 100 68C116 74 130 70 138 56Z"
          stroke="currentColor"
          strokeWidth="1.3"
        />
        <path
          d="M148 78C164 72 174 80 170 96C154 98 144 90 148 78Z"
          stroke="currentColor"
          strokeWidth="1.3"
        />
        <path
          d="M118 96C98 90 86 98 84 114C102 118 114 110 118 96Z"
          stroke="currentColor"
          strokeWidth="1.3"
        />
        <path
          d="M126 118C144 114 154 124 148 138C132 138 122 130 126 118Z"
          stroke="currentColor"
          strokeWidth="1.3"
        />
      </svg>

      <div className="max-w-[1950px] w-full mx-auto px-5 md:px-8 lg:px-[6%] flex flex-col md:grid md:grid-cols-12 gap-8 lg:gap-12 items-center">
        {/* Left Content (45% on desktop -> 5 cols) */}
        <div className="w-full md:col-span-6 lg:col-span-5 flex flex-col items-start hero-reveal">
          {/* Eyebrow */}
          <div className="inline-flex items-center gap-3 mb-5 lg:mb-6">
            <span
              className="material-symbols-outlined text-title-md text-accent"
              aria-hidden="true"
            >
              auto_awesome
            </span>
            <span className="w-8 h-0.5 bg-accent" aria-hidden="true" />
            <span className="font-label text-label-md font-semibold tracking-widest uppercase text-primary">
              WELCOME TO SAVORÉ
            </span>
          </div>

          {/* Editorial Serif Headline */}
          <h1 className="font-display font-semibold text-[40px] md:text-[48px] lg:text-[72px] xl:text-[76px] leading-tight tracking-tight text-primary mb-5 lg:mb-6">
            A Taste Beyond
            <br />
            <span className="italic text-[#9C6329]">the Ordinary.</span>
          </h1>

          {/* Supporting Description */}
          <p className="font-body text-[16px] lg:text-[18px] leading-relaxed text-on-surface-muted max-w-[480px] mb-7 lg:mb-8">
            Discover a world of unforgettable flavors, thoughtfully crafted
            dishes, and culinary experiences made with passion.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-wrap items-center gap-3 lg:gap-4 w-full sm:w-auto">
            <Link
              href="/menu"
              className="min-h-12 lg:h-14 inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-xl bg-primary text-on-primary hover:bg-primary-hover hover:-translate-y-0.5 transition-all duration-200 shadow-md font-body text-body-md font-semibold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2"
            >
              <span>Explore Menu</span>
              <span
                className="material-symbols-outlined text-title-md"
                aria-hidden="true"
              >
                arrow_forward
              </span>
            </Link>

            <Link
              href="/about"
              className="min-h-12 lg:h-14 inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-surface-card text-primary border border-outline-variant hover:bg-surface-muted hover:border-primary transition-all duration-200 font-body text-body-md font-semibold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2"
            >
              <span>About Us</span>
              <span
                className="material-symbols-outlined text-title-md"
                aria-hidden="true"
              >
                north_east
              </span>
            </Link>
          </div>

          {/* Restaurant Highlights (Desktop/Tablet) */}
          <div className="hidden md:flex items-center gap-6 mt-9 lg:mt-10 pt-2">
            <div className="flex items-center gap-3">
              <span
                className="material-symbols-outlined text-headline-sm text-[#9C6329]"
                aria-hidden="true"
              >
                skillet
              </span>
              <div>
                <p className="font-body text-body-sm font-semibold text-primary leading-tight">
                  Chef Crafted
                </p>
                <p className="font-body text-label-md text-on-surface-muted">
                  Signature dishes
                </p>
              </div>
            </div>
            <span className="w-px h-8 bg-outline-variant" aria-hidden="true" />
            <div className="flex items-center gap-3">
              <span
                className="material-symbols-outlined text-headline-sm text-[#9C6329]"
                aria-hidden="true"
              >
                eco
              </span>
              <div>
                <p className="font-body text-body-sm font-semibold text-primary leading-tight">
                  Fresh Ingredients
                </p>
                <p className="font-body text-label-md text-on-surface-muted">
                  Quality first
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Right Visual (55% on desktop -> 7 cols) */}
        <div className="w-full md:col-span-6 lg:col-span-7 relative flex flex-col items-center">
          <div className="relative w-full max-w-[640px]">
            {/* Soft Organic Cream Shape Behind */}
            <div
              aria-hidden="true"
              className="hidden lg:block absolute -inset-4 bg-surface-muted/80 rounded-3xl -rotate-2"
            />

            {/* Golden Rounded Arch Outline */}
            <div
              aria-hidden="true"
              className="hidden lg:block absolute -top-5 -right-5 w-[88%] h-[96%] border border-accent/50 rounded-3xl pointer-events-none"
            />

            {/* Small Golden Sparkle Accent */}
            <span
              aria-hidden="true"
              className="hidden lg:inline-flex absolute -top-3 left-10 text-accent z-20"
            >
              <span className="material-symbols-outlined text-title-lg">
                spark
              </span>
            </span>

            {/* Main Hero Image Container (3-Slide Crossfade) */}
            <div className="relative z-10 w-full h-[320px] md:h-[460px] lg:h-[600px] rounded-3xl border-4 border-surface-card shadow-xl overflow-hidden bg-surface-card group">
              {HERO_SLIDES.map((slide, index) => (
                <Image
                  key={slide.src}
                  src={slide.src}
                  alt={slide.alt}
                  fill
                  priority={index === 0}
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 640px"
                  className={`object-cover transition-all duration-700 group-hover:scale-105 ${
                    activeSlide === index ? "opacity-100" : "opacity-0"
                  }`}
                />
              ))}
            </div>

            {/* Secondary Overlapping Dish Photo (Tablet & Desktop) */}
            <div className="hidden md:block absolute -bottom-5 -left-4 lg:-left-7 z-20 w-[120px] h-[106px] lg:w-[170px] lg:h-[150px] rounded-2xl border-4 border-surface-card shadow-lg -rotate-3 overflow-hidden bg-surface-card transition-transform duration-300 hover:scale-105">
              <Image
                src="/lobster-linguine.jpg"
                alt="Close-up of plated SAVORÉ lobster linguine"
                fill
                sizes="(max-width: 1024px) 120px, 170px"
                className="object-cover"
              />
            </div>

            {/* Floating Feature Card (Desktop) */}
            <div className="hidden lg:flex items-center gap-3.5 absolute bottom-6 -right-4 z-20 bg-surface-card border border-outline-variant rounded-2xl px-5 py-4 shadow-lg">
              <div className="w-11 h-11 rounded-xl bg-surface-muted text-[#9C6329] flex items-center justify-center shrink-0">
                <span
                  className="material-symbols-outlined text-title-lg"
                  aria-hidden="true"
                >
                  restaurant
                </span>
              </div>
              <div>
                <p className="font-body text-title-sm font-semibold text-primary leading-tight">
                  {HERO_SLIDES[activeSlide].caption}
                </p>
                <p className="font-body text-label-md text-on-surface-muted mt-0.5">
                  Crafted with passion
                </p>
              </div>
            </div>
          </div>

          {/* Slideshow Pagination Dots */}
          <div
            className="flex items-center justify-center gap-2.5 mt-7"
            role="tablist"
            aria-label="Featured dish slideshow"
          >
            {HERO_SLIDES.map((slide, index) => (
              <button
                key={slide.caption}
                type="button"
                role="tab"
                aria-selected={activeSlide === index}
                onClick={() => setActiveSlide(index)}
                aria-label={`Show ${slide.caption}`}
                className={`h-2 rounded-full transition-all duration-300 ${
                  activeSlide === index
                    ? "w-6 bg-primary"
                    : "w-2 bg-outline-variant hover:bg-primary"
                }`}
              />
            ))}
          </div>
        </div>

        {/* Mobile-Only Highlights (Below Image) */}
        <div className="flex md:hidden items-center justify-center gap-5 w-full pt-2">
          <div className="flex items-center gap-2">
            <span
              className="material-symbols-outlined text-title-lg text-[#9C6329]"
              aria-hidden="true"
            >
              skillet
            </span>
            <div>
              <p className="font-body text-label-md font-semibold text-primary leading-tight">
                Chef Crafted
              </p>
              <p className="font-body text-label-sm text-on-surface-muted">
                Signature dishes
              </p>
            </div>
          </div>
          <span className="w-px h-7 bg-outline-variant" aria-hidden="true" />
          <div className="flex items-center gap-2">
            <span
              className="material-symbols-outlined text-title-lg text-[#9C6329]"
              aria-hidden="true"
            >
              eco
            </span>
            <div>
              <p className="font-body text-label-md font-semibold text-primary leading-tight">
                Fresh Ingredients
              </p>
              <p className="font-body text-label-sm text-on-surface-muted">
                Quality first
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
