import type { Metadata } from "next";
import ProductsManager from "@/components/admin/ProductsManager";

export const metadata: Metadata = {
  title: "SAVORÉ ADMIN — Manage Products",
  description:
    "Search, filter, update availability, and manage SAVORÉ menu items.",
};

export default function AdminProductsPage() {
  return <ProductsManager />;
}
