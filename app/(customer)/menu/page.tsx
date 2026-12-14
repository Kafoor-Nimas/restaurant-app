import { Suspense } from "react";
import type { Metadata } from "next";
import { connection } from "next/server";
import mongoose from "mongoose";
import connectDB from "@/lib/db";
import Product from "@/models/Product";
import Category from "@/models/Category";
import { MenuDish } from "@/data/fullMenuData";
import MenuHeader from "@/components/menu/MenuHeader";
import MenuCatalog from "@/components/menu/MenuCatalog";

export const metadata: Metadata = {
  title: "SAVORÉ — Full Menu",
  description:
    "Explore SAVORÉ's full menu of gourmet burgers, wood-fired pizza, handmade pasta, rice meals, desserts, and craft beverages.",
};

interface MenuPageProps {
  searchParams: Promise<{ category?: string }>;
}

async function MenuContent({
  searchParams,
}: {
  searchParams: Promise<{ category?: string }>;
}) {
  await connection();
  await connectDB();

  const [resolvedParams, products, categoryDocs] = await Promise.all([
    searchParams,
    Product.find()
      .populate("category", "name")
      .sort({ isFeatured: -1, createdAt: -1 })
      .lean(),
    Category.find().sort({ name: 1 }).lean(),
  ]);

  const initialDishes: MenuDish[] = products.map((p) => {
    const cat = p.category as unknown as {
      _id: mongoose.Types.ObjectId;
      name: string;
    } | null;

        return {
      id: p._id.toString(),
      name: p.name,
      alt: p.name,
      category: (cat?.name ?? "Uncategorized") as MenuDish["category"],
      price: `$${p.price.toFixed(2)}`,
      numericPrice: p.price,
      shortDescription: p.description,
      fullDescription: p.description,
      image: p.image,
      available: p.isAvailable,
      featured: p.isFeatured,
    };

  });

  const categories = ["All", ...categoryDocs.map((c) => c.name)];

  return (
    <MenuCatalog
      initialDishes={initialDishes}
      categories={categories}
      defaultCategory={resolvedParams?.category ?? "All"}
    />
  );
}

export default function MenuPage({ searchParams }: MenuPageProps) {
  return (
    <>
      <MenuHeader />
      <Suspense
        fallback={
          <div className="max-w-[1600px] mx-auto px-6 py-16 font-body text-body-md text-on-surface-muted">
            Loading menu...
          </div>
        }
      >
        <MenuContent searchParams={searchParams} />
      </Suspense>
    </>
  );
}
