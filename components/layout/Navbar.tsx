"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useCart } from "@/context/CartContext";

const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "Menu", href: "/menu" },
  { label: "Services", href: "/services" },
  { label: "About Us", href: "/about" },
];

interface SessionUser {
  id: string;
  name?: string;
  email: string;
  role: "admin" | "user" | string;
}

export default function Navbar() {
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [user, setUser] = useState<SessionUser | null>(null);
  const [isAuthLoaded, setIsAuthLoaded] = useState(false);

  const { totalItems } = useCart();
  const pathname = usePathname();
  const router = useRouter();
  const closeDrawer = () => setIsDrawerOpen(false);

  useEffect(() => {
    let active = true;

    fetch("/api/auth/me", { cache: "no-store" })
      .then((res) => (res.ok ? res.json() : { user: null }))
      .then((data) => {
        if (!active) return;
        setUser(data.user ?? null);
        setIsAuthLoaded(true);
      })
      .catch(() => {
        if (!active) return;
        setUser(null);
        setIsAuthLoaded(true);
      });

    return () => {
      active = false;
    };
  }, [pathname]);

  const handleLogout = async () => {
    try {
      await fetch("/api/auth/logout", { method: "POST" });
    } finally {
      setUser(null);
      closeDrawer();
      router.push("/");
      router.refresh();
    }
  };

  const isLinkActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname.startsWith(href);
  };

  const isAdmin = user?.role === "admin";
  const isCartActive = pathname === "/cart";

  const desktopActionBtnClass =
    "inline-flex items-center justify-center gap-1.5 font-label text-label-lg text-primary border border-primary rounded px-4 py-2 hover:bg-primary hover:text-on-primary transition-colors duration-state-change";

  const mobileActionBtnClass =
    "inline-flex items-center justify-center gap-1.5 font-label text-label-lg text-primary py-2.5 rounded border border-primary bg-surface-card hover:bg-primary hover:text-on-primary transition-colors duration-state-change";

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

          {/* Desktop Actions */}
          <div className="hidden lg:flex items-center gap-4">
            {isAuthLoaded && user ? (
              <>
                {isAdmin && (
                  <Link href="/admin" className={desktopActionBtnClass}>
                    <span
                      className="material-symbols-outlined text-title-md"
                      aria-hidden="true"
                    >
                      admin_panel_settings
                    </span>
                    <span>Admin Panel</span>
                  </Link>
                )}
                <button
                  type="button"
                  onClick={handleLogout}
                  className={desktopActionBtnClass}
                >
                  <span
                    className="material-symbols-outlined text-title-md"
                    aria-hidden="true"
                  >
                    logout
                  </span>
                  <span>Logout</span>
                </button>
              </>
            ) : (
              <Link href="/login" className={desktopActionBtnClass}>
                Login
              </Link>
            )}

            <Link
              href="/cart"
              aria-label="Shopping cart"
              aria-current={isCartActive ? "page" : undefined}
              className={
                isCartActive
                  ? "relative inline-flex items-center justify-center w-11 h-11 rounded bg-primary text-on-primary border border-primary transition-colors duration-state-change"
                  : "relative inline-flex items-center justify-center w-11 h-11 rounded bg-surface-card border border-primary text-primary hover:bg-primary hover:text-on-primary transition-colors duration-state-change"
              }
            >
              <span
                className="material-symbols-outlined text-title-lg"
                aria-hidden="true"
              >
                shopping_cart
              </span>
              {totalItems > 0 && (
                <span className="absolute -top-1.5 -right-1.5 min-w-[20px] h-5 px-1 rounded-full bg-accent text-on-accent font-label text-label-sm flex items-center justify-center tabular-nums">
                  {totalItems}
                </span>
              )}
            </Link>

            <Link
              href="/menu"
              className="inline-flex items-center justify-center px-6 py-3 rounded bg-primary text-on-primary hover:bg-primary-hover transition-colors duration-state-change ease-state-change"
            >
              <span className="font-label text-label-lg">Order Now</span>
            </Link>
          </div>

          {/* Mobile Actions (Cart + Hamburger) */}
          <div className="lg:hidden flex items-center gap-2.5">
            <Link
              href="/cart"
              aria-label="Shopping cart"
              aria-current={isCartActive ? "page" : undefined}
              className={
                isCartActive
                  ? "relative inline-flex items-center justify-center w-11 h-11 rounded bg-primary text-on-primary border border-primary"
                  : "relative inline-flex items-center justify-center w-11 h-11 rounded bg-surface-card border border-primary text-primary"
              }
            >
              <span
                className="material-symbols-outlined text-title-lg"
                aria-hidden="true"
              >
                shopping_cart
              </span>
              {totalItems > 0 && (
                <span className="absolute -top-1.5 -right-1.5 min-w-[20px] h-5 px-1 rounded-full bg-accent text-on-accent font-label text-label-sm flex items-center justify-center tabular-nums">
                  {totalItems}
                </span>
              )}
            </Link>

            <button
              type="button"
              onClick={() => setIsDrawerOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={isDrawerOpen}
              className="inline-flex items-center justify-center w-11 h-11 rounded bg-surface-card border border-outline-variant text-on-surface"
            >
              <span
                className="material-symbols-outlined text-headline-sm"
                aria-hidden="true"
              >
                menu
              </span>
            </button>
          </div>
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
                className="inline-flex items-center justify-center w-11 h-11 rounded bg-surface-card border border-outline-variant text-on-surface"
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
              {isAuthLoaded && user ? (
                <>
                  {isAdmin && (
                    <Link
                      href="/admin"
                      onClick={closeDrawer}
                      className={mobileActionBtnClass}
                    >
                      <span
                        className="material-symbols-outlined text-title-md"
                        aria-hidden="true"
                      >
                        admin_panel_settings
                      </span>
                      <span>Admin Panel</span>
                    </Link>
                  )}
                  <button
                    type="button"
                    onClick={handleLogout}
                    className={mobileActionBtnClass}
                  >
                    <span
                      className="material-symbols-outlined text-title-md"
                      aria-hidden="true"
                    >
                      logout
                    </span>
                    <span>Logout</span>
                  </button>
                </>
              ) : (
                <Link
                  href="/login"
                  onClick={closeDrawer}
                  className={mobileActionBtnClass}
                >
                  Login
                </Link>
              )}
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
