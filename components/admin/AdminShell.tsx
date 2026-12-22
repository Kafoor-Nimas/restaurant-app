"use client";

import {
  Suspense,
  useState,
  useMemo,
  createContext,
  useContext,
  ReactNode,
  Dispatch,
  SetStateAction,
} from "react";
import { usePathname } from "next/navigation";
import AdminTopbar from "./AdminTopbar";
import AdminSidebar from "../layout/AdminSidebar";

interface TopbarOverride {
  title?: string;
  subtitle?: string;
  rightAction?: ReactNode;
}

interface AdminTopbarContextValue {
  setTopbarOverride: Dispatch<SetStateAction<TopbarOverride>>;
}

const AdminTopbarContext = createContext<AdminTopbarContextValue | null>(null);

export function useAdminTopbar() {
  return useContext(AdminTopbarContext);
}

function AdminShellInner({ children }: { children: ReactNode }) {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [topbarOverride, setTopbarOverride] = useState<TopbarOverride>({});
  const pathname = usePathname();

  const contextValue = useMemo(() => ({ setTopbarOverride }), []);

  const isDashboard = pathname === "/admin";
  const isOrders = pathname.startsWith("/admin/orders");
  const isAddProduct = pathname.startsWith("/admin/products/add");
  const isProductsList = pathname === "/admin/products";
  const isCategories = pathname.startsWith("/admin/categories");

  const defaultTitle = isOrders
    ? "Orders"
    : isAddProduct
      ? "Add New Product"
      : isProductsList
        ? "Manage Products"
        : isCategories
          ? "Manage Categories"
          : "Dashboard Overview";

  const defaultSubtitle = isOrders
    ? "View and manage customer orders."
    : undefined;

  return (
    <AdminTopbarContext.Provider value={contextValue}>
      <div className="min-h-screen bg-surface-muted text-on-surface font-body antialiased flex">
        <AdminSidebar
          isOpen={isSidebarOpen}
          onClose={() => setIsSidebarOpen(false)}
        />
        <div className="flex-1 flex flex-col min-w-0">
          <AdminTopbar
            title={topbarOverride.title ?? defaultTitle}
            subtitle={topbarOverride.subtitle ?? defaultSubtitle}
            showSearch={isDashboard}
            showNotifications={!isAddProduct && !isCategories && !isOrders}
            rightAction={topbarOverride.rightAction}
            onOpenMenu={() => setIsSidebarOpen(true)}
          />
          <main
            className={`flex-1 p-6 lg:p-8 flex flex-col gap-6 w-full mx-auto ${
              isAddProduct ? "max-w-[1280px]" : "max-w-[1450px]"
            }`}
          >
            {children}
          </main>
        </div>
      </div>
    </AdminTopbarContext.Provider>
  );
}

export default function AdminShell({ children }: { children: ReactNode }) {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-surface-muted text-on-surface" />
      }
    >
      <AdminShellInner>{children}</AdminShellInner>
    </Suspense>
  );
}
