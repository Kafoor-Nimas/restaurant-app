import { Suspense } from "react";
import type { Metadata } from "next";
import { connection } from "next/server";
import connectDB from "@/lib/db";
import Category from "@/models/Category";
import Product from "@/models/Product";
import {
  DEFAULT_CATEGORY_IMAGE,
  AdminCategoryItem,
} from "@/data/adminCategoriesData";
import CategoriesManager from "@/components/admin/CategoriesManager";

export const metadata: Metadata = {
  title: "SAVORÉ ADMIN — Manage Categories",
  description:
    "Organize menu sections, update category imagery, and track dish counts per category.",
};

async function CategoriesContent() {
  await connection();
  await connectDB();

  const [categories, counts] = await Promise.all([
    Category.find().sort({ createdAt: 1 }).lean(),
    Product.aggregate([{ $group: { _id: "$category", count: { $sum: 1 } } }]),
  ]);

  const countMap = new Map(counts.map((c) => [c._id.toString(), c.count]));

  const initialCategories: AdminCategoryItem[] = categories.map((cat) => ({
    id: cat._id.toString(),
    name: cat.name,
    description: cat.description ?? "",
    image: cat.image || DEFAULT_CATEGORY_IMAGE,
    isActive: cat.isActive ?? true,
    productCount: countMap.get(cat._id.toString()) ?? 0,
  }));

  return <CategoriesManager initialCategories={initialCategories} />;
}

export default function AdminCategoriesPage() {
  return (
    <Suspense
      fallback={
        <div className="font-body text-body-md text-on-surface-muted py-8">
          Loading categories...
        </div>
      }
    >
      <CategoriesContent />
    </Suspense>
  );
}
