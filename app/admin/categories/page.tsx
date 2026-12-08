import type { Metadata } from "next";
import CategoriesManager from "@/components/admin/CategoriesManager";

export const metadata: Metadata = {
  title: "SAVORÉ ADMIN — Manage Categories",
  description: "Organize menu sections, update category imagery, and track dish counts per category.",
};

export default function AdminCategoriesPage() {
  return <CategoriesManager />;
}