import { Suspense } from "react";
import type { Metadata } from "next";
import { connection } from "next/server";
import mongoose from "mongoose";
import connectDB from "@/lib/db";
import Category from "@/models/Category";
import Product from "@/models/Product";
import ProductForm, {
  CategoryOption,
  EditableProductData,
} from "@/components/admin/ProductForm";

export const metadata: Metadata = {
  title: "SAVORÉ ADMIN — Add or Edit Product",
  description: "Add or update dishes in the SAVORÉ live menu catalog.",
};

async function ProductFormContent({
  searchParams,
}: {
  searchParams: Promise<{ id?: string }>;
}) {
  await connection();
  await connectDB();

  const { id } = await searchParams;

  const categories = await Category.find({ isActive: true })
    .sort({ name: 1 })
    .lean();

  const categoryOptions: CategoryOption[] = categories.map((cat) => ({
    id: cat._id.toString(),
    name: cat.name,
  }));

  let initialProduct: EditableProductData | null = null;

  if (id && mongoose.Types.ObjectId.isValid(id)) {
    const doc = await Product.findById(id).lean();
    if (doc) {
      initialProduct = {
        id: doc._id.toString(),
        name: doc.name,
        price: doc.price.toFixed(2),
        categoryId: doc.category.toString(),
        description: doc.description,
        isAvailable: doc.isAvailable,
        isFeatured: doc.isFeatured,
        image: doc.image,
        cloudinaryPublicId: doc.cloudinaryPublicId,
      };
    }
  }

  return (
    <ProductForm
      key={initialProduct?.id ?? "new"}
      categories={categoryOptions}
      initialProduct={initialProduct}
    />
  );
}

export default function AdminAddProductPage({
  searchParams,
}: {
  searchParams: Promise<{ id?: string }>;
}) {
  return (
    <Suspense
      fallback={
        <div className="font-body text-body-md text-on-surface-muted py-8">
          Loading product form...
        </div>
      }
    >
      <ProductFormContent searchParams={searchParams} />
    </Suspense>
  );
}
