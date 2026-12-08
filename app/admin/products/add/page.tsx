import ProductForm from "@/components/admin/ProductForm";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "SAVORÉ ADMIN — Add New Product",
  description: "Add or update dishes in the SAVORÉ live menu catalog.",
};

export default function AdminAddProductPage() {
  return <ProductForm />;
}