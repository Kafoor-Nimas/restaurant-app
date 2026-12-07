"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "Menu", href: "/menu" },
  { label: "Services", href: "/services" },
  { label: "About Us", href: "/#about-preview" },
];

export default function Navbar() {
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const pathname = usePathname();
  const closeDrawer = () => setIsDrawerOpen(false);

  const isLinkActive = (href: string) => {
    if (href === "/") return pathname === "/";
    if (href.startsWith("/#")) return false;
    return pathname.startsWith(href);
  };

  return (
    <>
      <header className="sticky top-0 z-40 h-20 bg-surface border-b border-outline-variant">
        <div className="max-w-[1600px] mx-auto px-6 h-full flex items-center justify-between gap-6">
          <Link
            href="/"
            className="inline-flex items-center gap-2.5 text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-sm"
          >
            <span className="w-9 h-9 rounded-full bg-primary text-on-primary flex items-center justify-center">
              <span
                className="material-symbols-outlined text-title-lg"
                aria-hidden="true"
              >
                restaurant
              </span>
            </span>
            <span className="font-display text-headline-sm tracking-tight text-primary">
              SAVORÉ
            </span>
          </Link>

          <nav
            aria-label="Primary"
            className="hidden lg:flex items-center gap-8"
          >
            {NAV_LINKS.map((link) => {
              const active = isLinkActive(link.href);
              return (
                <Link
                  key={link.label}
                  href={link.href}
                  className={
                    active
                      ? "font-label text-label-lg text-primary border-b-2 border-primary pb-1"
                      : "font-label text-label-lg text-on-surface-muted hover:text-primary transition-colors duration-state-change"
                  }
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>

          <div className="hidden lg:flex items-center gap-4">
            <Link
              href="#login"
              className="font-label text-label-lg text-on-surface hover:text-primary px-3 py-2 transition-colors duration-state-change"
            >
              Login
            </Link>
            <Link
              href="#register"
              className="font-label text-label-lg text-primary border border-primary rounded px-4 py-2 hover:bg-primary hover:text-on-primary transition-colors duration-state-change"
            >
              Register
            </Link>
            <Link
              href="/menu"
              className="inline-flex items-center justify-center px-6 py-3 rounded bg-primary text-on-primary hover:bg-primary-hover transition-colors duration-state-change ease-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2"
            >
              <span className="font-label text-label-lg">Order Now</span>
            </Link>
          </div>

          <button
            type="button"
            onClick={() => setIsDrawerOpen(true)}
            aria-label="Open navigation menu"
            aria-expanded={isDrawerOpen}
            className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded bg-surface-card border border-outline-variant text-on-surface hover:bg-surface-muted transition-colors"
          >
            <span
              className="material-symbols-outlined text-headline-sm"
              aria-hidden="true"
            >
              menu
            </span>
          </button>
        </div>
      </header>

      {/* Mobile Navigation Drawer */}
      {isDrawerOpen && (
        <div
          className="fixed inset-0 z-50 lg:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation"
        >
          <div
            onClick={closeDrawer}
            className="fixed inset-0 bg-on-surface/40"
          />
          <div className="relative ml-auto w-72 max-w-full min-h-screen bg-surface p-6 flex flex-col gap-6 shadow-xl">
            <div className="flex items-center justify-between">
              <span className="font-display text-headline-sm text-primary">
                SAVORÉ
              </span>
              <button
                type="button"
                onClick={closeDrawer}
                aria-label="Close navigation menu"
                className="inline-flex items-center justify-center w-10 h-10 rounded bg-surface-card border border-outline-variant text-on-surface"
              >
                <span className="material-symbols-outlined" aria-hidden="true">
                  close
                </span>
              </button>
            </div>
            <nav className="flex flex-col gap-4">
              {NAV_LINKS.map((link) => {
                const active = isLinkActive(link.href);
                return (
                  <Link
                    key={link.label}
                    href={link.href}
                    onClick={closeDrawer}
                    className={
                      active
                        ? "font-label text-label-lg text-primary py-1"
                        : "font-label text-label-lg text-on-surface-muted py-1"
                    }
                  >
                    {link.label}
                  </Link>
                );
              })}
            </nav>
            <div className="pt-4 border-t border-outline-variant flex flex-col gap-3">
              <Link
                href="#login"
                onClick={closeDrawer}
                className="text-center font-label text-label-lg text-on-surface py-2.5 rounded border border-outline-variant bg-surface-card"
              >
                Login
              </Link>
              <Link
                href="#register"
                onClick={closeDrawer}
                className="text-center font-label text-label-lg text-primary py-2.5 rounded border border-primary"
              >
                Register
              </Link>
              <Link
                href="/menu"
                onClick={closeDrawer}
                className="text-center font-label text-label-lg bg-primary text-on-primary py-3 rounded"
              >
                Order Now
              </Link>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
