"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";

interface AdminSidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

const ADMIN_NAV_ITEMS = [
  { label: "Dashboard", href: "/admin", icon: "dashboard" },
  { label: "Orders", href: "/admin/orders", icon: "receipt_long" },
  { label: "Products", href: "/admin/products", icon: "inventory_2" },
  { label: "Categories", href: "/admin/categories", icon: "category" },
  { label: "Add Product", href: "/admin/products/add", icon: "add_circle" },
];

export default function AdminSidebar({ isOpen, onClose }: AdminSidebarProps) {
  const pathname = usePathname();
  const router = useRouter();
  const [isLoggingOut, setIsLoggingOut] = useState(false);

  const isActive = (href: string) => {
    if (href === "/admin") return pathname === "/admin";
    if (href === "/admin/products") {
      return pathname === "/admin/products";
    }
    return pathname.startsWith(href);
  };

  const handleLogout = async () => {
    if (isLoggingOut) return;
    setIsLoggingOut(true);

    try {
      await fetch("/api/auth/logout", { method: "POST" });
      onClose();
      router.push("/login");
      router.refresh();
    } catch (error) {
      console.error("Logout failed:", error);
    } finally {
      setIsLoggingOut(false);
    }
  };

  return (
    <>
      {/* Desktop Sticky Sidebar */}
      <aside className="hidden lg:flex lg:w-64 lg:shrink-0 sticky top-0 h-screen bg-primary text-on-primary flex-col justify-between border-r border-primary-hover overflow-y-auto">
        <div className="p-6 flex flex-col gap-8">
          <Link
            href="/admin"
            className="inline-flex items-center gap-2.5 text-on-primary"
          >
            <span className="w-9 h-9 rounded-full bg-accent text-on-accent flex items-center justify-center shrink-0">
              <span
                className="material-symbols-outlined text-title-lg"
                aria-hidden="true"
              >
                restaurant
              </span>
            </span>
            <span className="font-display text-title-lg tracking-wide text-on-primary">
              SAVORÉ ADMIN
            </span>
          </Link>

          <nav aria-label="Admin Navigation" className="flex flex-col gap-1.5">
            {ADMIN_NAV_ITEMS.map((item) => {
              const active = isActive(item.href);
              return (
                <Link
                  key={item.label}
                  href={item.href}
                  className={
                    active
                      ? "flex items-center gap-3 px-3.5 py-2.5 rounded bg-primary-hover text-on-primary font-label text-label-lg"
                      : "flex items-center gap-3 px-3.5 py-2.5 rounded text-primary-container hover:bg-primary-hover hover:text-on-primary font-label text-label-lg transition-colors"
                  }
                >
                  <span
                    className="material-symbols-outlined text-title-lg"
                    aria-hidden="true"
                  >
                    {item.icon}
                  </span>
                  <span>{item.label}</span>
                </Link>
              );
            })}
          </nav>
        </div>

        <div className="p-6 border-t border-primary-hover flex flex-col gap-1.5">
          <Link
            href="/"
            className="flex items-center gap-3 px-3.5 py-2.5 rounded text-primary-container hover:bg-primary-hover hover:text-on-primary font-label text-label-lg transition-colors"
          >
            <span
              className="material-symbols-outlined text-title-lg"
              aria-hidden="true"
            >
              public
            </span>
            <span>Website</span>
          </Link>
          <button
            type="button"
            onClick={handleLogout}
            disabled={isLoggingOut}
            className="w-full text-left flex items-center gap-3 px-3.5 py-2.5 rounded text-primary-container hover:bg-primary-hover hover:text-on-primary disabled:opacity-60 font-label text-label-lg transition-colors cursor-pointer"
          >
            <span
              className="material-symbols-outlined text-title-lg"
              aria-hidden="true"
            >
              logout
            </span>
            <span>{isLoggingOut ? "Logging out..." : "Logout"}</span>
          </button>
        </div>
      </aside>

      {/* Mobile Sidebar Drawer */}
      {isOpen && (
        <div
          className="fixed inset-0 z-50 lg:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Admin Navigation"
        >
          <div onClick={onClose} className="fixed inset-0 bg-on-surface/40" />
          <aside className="relative w-64 max-w-full h-full overflow-y-auto bg-primary text-on-primary p-6 flex flex-col justify-between shadow-xl">
            <div className="flex flex-col gap-8">
              <div className="flex items-center justify-between">
                <span className="font-display text-title-lg text-on-primary">
                  SAVORÉ ADMIN
                </span>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close sidebar"
                  className="w-9 h-9 rounded bg-primary-hover text-on-primary flex items-center justify-center"
                >
                  <span
                    className="material-symbols-outlined"
                    aria-hidden="true"
                  >
                    close
                  </span>
                </button>
              </div>

              <nav className="flex flex-col gap-1.5">
                {ADMIN_NAV_ITEMS.map((item) => {
                  const active = isActive(item.href);
                  return (
                    <Link
                      key={item.label}
                      href={item.href}
                      onClick={onClose}
                      className={
                        active
                          ? "flex items-center gap-3 px-3.5 py-2.5 rounded bg-primary-hover text-on-primary font-label text-label-lg"
                          : "flex items-center gap-3 px-3.5 py-2.5 rounded text-primary-container font-label text-label-lg"
                      }
                    >
                      <span
                        className="material-symbols-outlined text-title-lg"
                        aria-hidden="true"
                      >
                        {item.icon}
                      </span>
                      <span>{item.label}</span>
                    </Link>
                  );
                })}
              </nav>
            </div>

            <div className="pt-4 border-t border-primary-hover flex flex-col gap-1.5">
              <Link
                href="/"
                onClick={onClose}
                className="flex items-center gap-3 px-3.5 py-2.5 rounded text-primary-container font-label text-label-lg"
              >
                <span
                  className="material-symbols-outlined text-title-lg"
                  aria-hidden="true"
                >
                  public
                </span>
                <span>Website</span>
              </Link>
              <button
                type="button"
                onClick={handleLogout}
                disabled={isLoggingOut}
                className="w-full text-left flex items-center gap-3 px-3.5 py-2.5 rounded text-primary-container hover:bg-primary-hover hover:text-on-primary disabled:opacity-60 font-label text-label-lg cursor-pointer"
              >
                <span
                  className="material-symbols-outlined text-title-lg"
                  aria-hidden="true"
                >
                  logout
                </span>
                <span>{isLoggingOut ? "Logging out..." : "Logout"}</span>
              </button>
            </div>
          </aside>
        </div>
      )}
    </>
  );
}
