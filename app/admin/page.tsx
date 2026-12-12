import { Suspense } from "react";
import { connection } from "next/server";
import mongoose from "mongoose";
import connectDB from "@/lib/db";
import Product from "@/models/Product";
import Category from "@/models/Category";
import QuickActionsBar from "@/components/admin/QuickActionsBar";
import MetricsGrid from "@/components/admin/MetricsGrid";
import RecentProductsList from "@/components/admin/RecentProductsList";

async function DashboardContent() {
  await connection();
  await connectDB();

  const [
    totalProducts,
    availableProducts,
    totalCategories,
    recentlyAddedDocs,
    recentlyUpdatedDocs,
  ] = await Promise.all([
    Product.countDocuments(),
    Product.countDocuments({ isAvailable: true }),
    Category.countDocuments(),
    Product.find()
      .populate("category", "name")
      .sort({ createdAt: -1 })
      .limit(5)
      .lean(),
    Product.find()
      .populate("category", "name")
      .sort({ updatedAt: -1 })
      .limit(5)
      .lean(),
  ]);

  const formatRecent = (docs: typeof recentlyAddedDocs) =>
    docs.map((p) => {
      const cat = p.category as unknown as {
        _id: mongoose.Types.ObjectId;
        name: string;
      } | null;
      const catName = cat?.name ?? "Uncategorized";
      const priceText = `$${p.price.toFixed(2)}`;

      return {
        id: p._id.toString(),
        name: p.name,
        category: catName,
        price: priceText,
        subtitle: `${catName} • ${priceText}`,
        image: p.image,
        status: p.isAvailable ? ("Available" as const) : ("Sold Out" as const),
      };
    });

  return (
    <>
      <QuickActionsBar />

      <MetricsGrid
        totalProducts={totalProducts}
        availableProducts={availableProducts}
        soldOutProducts={totalProducts - availableProducts}
        totalCategories={totalCategories}
      />

      <section className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch">
        <RecentProductsList
          title="Recently Added Products"
          actionLabel="View all"
          actionHref="/admin/products"
          items={formatRecent(recentlyAddedDocs)}
        />

        <RecentProductsList
          title="Recently Updated Products"
          actionLabel="Manage"
          actionHref="/admin/products"
          items={formatRecent(recentlyUpdatedDocs)}
        />
      </section>
    </>
  );
}

export default function AdminDashboardPage() {
  return (
    <Suspense
      fallback={
        <div className="font-body text-body-md text-on-surface-muted py-8">
          Loading dashboard...
        </div>
      }
    >
      <DashboardContent />
    </Suspense>
  );
}
