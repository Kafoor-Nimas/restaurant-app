import { Suspense } from "react";
import type { Metadata } from "next";
import { connection } from "next/server";
import mongoose from "mongoose";
import connectDB from "@/lib/db";
import Product from "@/models/Product";
import Category from "@/models/Category";
import { AdminProduct } from "@/data/adminProductsData";
import ProductsManager from "@/components/admin/ProductsManager";

export const metadata: Metadata = {
  title: "SAVORÉ ADMIN — Manage Products",
  description: "View, search, toggle availability, or remove SAVORÉ menu items.",
};

async function ProductsContent() {
  await connection();
  await connectDB();

  const [products, categories] = await Promise.all([
    Product.find().populate("category", "name").sort({ createdAt: -1 }).lean(),
    Category.find().sort({ name: 1 }).lean(),
  ]);

  const initialProducts: AdminProduct[] = products.map((p) => {
    const cat = p.category as unknown as {
      _id: mongoose.Types.ObjectId;
      name: string;
    } | null;

    return {
      id: p._id.toString(),
      name: p.name,
      category: (cat?.name ?? "Uncategorized") as AdminProduct["category"],
      price: p.price,
      availability: p.isAvailable ? "Available" : "Sold Out",
      image: p.image,
      createdDate: p.createdAt
        ? new Date(p.createdAt).toLocaleDateString("en-US", {
            month: "short",
            day: "2-digit",
            year: "numeric",
          })
        : "",
    };
  });

  const categoryNames = categories.map((c) => c.name);

  return (
    <ProductsManager
      initialProducts={initialProducts}
      categoryNames={categoryNames}
    />
  );
}

export default function AdminProductsPage() {
  return (
    <Suspense
      fallback={
        <div className="font-body text-body-md text-on-surface-muted py-8">
          Loading products...
        </div>
      }
    >
      <ProductsContent />
    </Suspense>
  );
}
