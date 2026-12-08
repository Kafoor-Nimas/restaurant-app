import type { Metadata } from "next";
import AdminShell from "@/components/admin/AdminShell";

export const metadata: Metadata = {
  title: "SAVORÉ ADMIN — Dashboard Overview",
  description: "Manage SAVORÉ's live menu catalog, dish availability, and categories.",
};

export default function AdminLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return <AdminShell>{children}</AdminShell>;
}