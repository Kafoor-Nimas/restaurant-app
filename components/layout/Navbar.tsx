"use client";

import { useState, useEffect, useRef } from "react";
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
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);
  const [user, setUser] = useState<SessionUser | null>(null);
  const [isAuthLoaded, setIsAuthLoaded] = useState(false);

  const userMenuRef = useRef<HTMLDivElement>(null);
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

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (
        userMenuRef.current &&
        !userMenuRef.current.contains(e.target as Node)
      ) {
        setIsUserMenuOpen(false);
      }
    }

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleLogout = async () => {
    try {
      await fetch("/api/auth/logout", { method: "POST" });
    } finally {
      setUser(null);
      setIsUserMenuOpen(false);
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
    "inline-flex items-center justify-center gap-1.5 h-11 font-label text-label-lg text-primary border border-outline-variant rounded-full px-5 hover:border-primary hover:bg-primary-container/40 transition-colors duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2";

  const mobileActionBtnClass =
    "inline-flex items-center justify-center gap-1.5 h-11 font-label text-label-lg text-primary rounded-full border border-outline-variant bg-surface-card hover:border-primary hover:bg-primary-container/40 transition-colors duration-state-change";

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
          <div className="hidden lg:flex items-center gap-3">
            <Link
              href="/cart"
              aria-label="Shopping cart"
              aria-current={isCartActive ? "page" : undefined}
              className={
                isCartActive
                  ? "relative inline-flex items-center justify-center w-11 h-11 rounded-full bg-primary text-on-primary border border-primary transition-colors duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
                  : "relative inline-flex items-center justify-center w-11 h-11 rounded-full bg-surface-card border border-outline-variant text-primary hover:border-primary hover:bg-primary-container/40 transition-colors duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
              }
            >
              <span
                className="material-symbols-outlined text-title-lg"
                aria-hidden="true"
              >
                shopping_cart
              </span>
              {totalItems > 0 && (
                <span className="absolute -top-1 -right-1 min-w-[20px] h-5 px-1 rounded-full bg-accent text-on-accent font-label text-label-sm flex items-center justify-center tabular-nums">
                  {totalItems}
                </span>
              )}
            </Link>

            {/* Auth Control (User Dropdown when logged in, Login button when logged out) */}
            {isAuthLoaded && user ? (
              <div ref={userMenuRef} className="relative">
                <button
                  type="button"
                  aria-label="User account menu"
                  aria-expanded={isUserMenuOpen}
                  aria-haspopup="menu"
                  onClick={() => setIsUserMenuOpen((prev) => !prev)}
                  className="inline-flex items-center justify-center gap-1 h-11 pl-2 pr-2.5 rounded-full bg-surface-card border border-outline-variant text-primary hover:border-primary hover:bg-primary-container/40 transition-colors duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
                >
                  <span className="w-7 h-7 rounded-full bg-primary-container/60 text-primary flex items-center justify-center">
                    <span
                      className="material-symbols-outlined text-title-md"
                      aria-hidden="true"
                    >
                      person
                    </span>
                  </span>
                  <span
                    className={`material-symbols-outlined text-title-md text-on-surface-muted transition-transform duration-state-change ${
                      isUserMenuOpen ? "rotate-180" : ""
                    }`}
                    aria-hidden="true"
                  >
                    keyboard_arrow_down
                  </span>
                </button>

                {isUserMenuOpen && (
                  <div
                    role="menu"
                    className="absolute right-0 mt-2 w-52 bg-surface-card rounded-xl border border-outline-variant shadow-xl py-2 z-50"
                  >
                    {isAdmin && (
                      <Link
                        href="/admin"
                        role="menuitem"
                        onClick={() => setIsUserMenuOpen(false)}
                        className="flex items-center gap-3 px-4 py-2.5 font-label text-label-lg text-on-surface-card hover:bg-surface-muted hover:text-primary transition-colors"
                      >
                        <span
                          className="material-symbols-outlined text-title-md text-primary"
                          aria-hidden="true"
                        >
                          admin_panel_settings
                        </span>
                        <span>Admin Panel</span>
                      </Link>
                    )}

                    {/* <Link
                      href="/order"
                      role="menuitem"
                      onClick={() => setIsUserMenuOpen(false)}
                      className="flex items-center gap-3 px-4 py-2.5 font-label text-label-lg text-on-surface-card hover:bg-surface-muted hover:text-primary transition-colors"
                    >
                      <span
                        className="material-symbols-outlined text-title-md text-primary"
                        aria-hidden="true"
                      >
                        receipt_long
                      </span>
                      <span>My Orders</span>
                    </Link> */}

                    <div className="my-1.5 border-t border-outline-variant" />

                    <button
                      type="button"
                      role="menuitem"
                      onClick={handleLogout}
                      className="w-full flex items-center gap-3 px-4 py-2.5 font-label text-label-lg text-on-danger-container hover:bg-danger-container transition-colors"
                    >
                      <span
                        className="material-symbols-outlined text-title-md"
                        aria-hidden="true"
                      >
                        logout
                      </span>
                      <span>Logout</span>
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <Link href="/login" className={desktopActionBtnClass}>
                Login
              </Link>
            )}

            <Link
              href="/menu"
              className="group inline-flex items-center justify-center gap-2 h-11 px-6 rounded-full bg-primary text-on-primary shadow-sm hover:bg-primary-hover hover:shadow-md active:scale-[0.98] whitespace-nowrap transition-all duration-state-change ease-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
            >
              <span className="font-label text-label-lg font-medium tracking-wide">
                Order Now
              </span>
              <span
                className="material-symbols-outlined text-[18px] transition-transform duration-state-change ease-state-change group-hover:translate-x-0.5"
                aria-hidden="true"
              >
                arrow_forward
              </span>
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
                  ? "relative inline-flex items-center justify-center w-11 h-11 rounded-full bg-primary text-on-primary border border-primary"
                  : "relative inline-flex items-center justify-center w-11 h-11 rounded-full bg-surface-card border border-outline-variant text-primary"
              }
            >
              <span
                className="material-symbols-outlined text-title-lg"
                aria-hidden="true"
              >
                shopping_cart
              </span>
              {totalItems > 0 && (
                <span className="absolute -top-1 -right-1 min-w-[20px] h-5 px-1 rounded-full bg-accent text-on-accent font-label text-label-sm flex items-center justify-center tabular-nums">
                  {totalItems}
                </span>
              )}
            </Link>

            <button
              type="button"
              onClick={() => setIsDrawerOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={isDrawerOpen}
              className="inline-flex items-center justify-center w-11 h-11 rounded-full bg-surface-card border border-outline-variant text-on-surface"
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
                className="inline-flex items-center justify-center w-11 h-11 rounded-full bg-surface-card border border-outline-variant text-on-surface"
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
            <div className="pt-4 border-t border-outline-variant flex flex-col gap-2.5">
              {isAuthLoaded && user ? (
                <>
                  {isAdmin && (
                    <Link
                      href="/admin"
                      onClick={closeDrawer}
                      className="inline-flex items-center gap-2.5 font-label text-label-lg text-on-surface py-2 px-3 rounded-lg bg-surface-card border border-outline-variant"
                    >
                      <span
                        className="material-symbols-outlined text-title-md text-primary"
                        aria-hidden="true"
                      >
                        admin_panel_settings
                      </span>
                      <span>Admin Panel</span>
                    </Link>
                  )}
                  <Link
                    href="/order"
                    onClick={closeDrawer}
                    className="inline-flex items-center gap-2.5 font-label text-label-lg text-on-surface py-2 px-3 rounded-lg bg-surface-card border border-outline-variant"
                  >
                    <span
                      className="material-symbols-outlined text-title-md text-primary"
                      aria-hidden="true"
                    >
                      receipt_long
                    </span>
                    <span>My Orders</span>
                  </Link>
                  <button
                    type="button"
                    onClick={handleLogout}
                    className="inline-flex items-center gap-2.5 font-label text-label-lg text-on-danger-container py-2 px-3 rounded-lg bg-danger-container"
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
                className="group mt-1 inline-flex items-center justify-center gap-2 h-12 rounded-full bg-primary text-on-primary shadow-sm hover:bg-primary-hover active:scale-[0.98] font-label text-label-lg font-medium tracking-wide transition-all duration-state-change"
              >
                <span>Order Now</span>
                <span
                  className="material-symbols-outlined text-[18px] transition-transform duration-state-change group-hover:translate-x-0.5"
                  aria-hidden="true"
                >
                  arrow_forward
                </span>
              </Link>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
