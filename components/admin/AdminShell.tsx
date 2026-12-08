"use client";

import { useState, ReactNode } from "react";
import { usePathname } from "next/navigation";
import AdminTopbar from "./AdminTopbar";
import AdminSidebar from "../layout/AdminSidebar";

export default function AdminShell({ children }: { children: ReactNode }) {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const pathname = usePathname();

  const isProductsPage = pathname.startsWith("/admin/products");
  const pageTitle = isProductsPage ? "Manage Products" : "Dashboard Overview";

  return (
    <div className="min-h-screen bg-surface-muted text-on-surface font-body antialiased flex">
      <AdminSidebar isOpen={isSidebarOpen} onClose={() => setIsSidebarOpen(false)} />
      <div className="flex-1 flex flex-col min-w-0">
        <AdminTopbar
          title={pageTitle}
          showSearch={!isProductsPage}
          onOpenMenu={() => setIsSidebarOpen(true)}
        />
        <main className="flex-1 p-6 lg:p-8 flex flex-col gap-6 max-w-[1280px] w-full mx-auto">
          {children}
        </main>
      </div>
    </div>
  );
}