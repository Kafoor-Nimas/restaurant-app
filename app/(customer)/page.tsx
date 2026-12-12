import { Suspense } from "react";
import { connection } from "next/server";
import mongoose from "mongoose";
import connectDB from "@/lib/db";
import Product from "@/models/Product";
import CategoryModel from "@/models/Category";
import { CATEGORIES, Category, Dish } from "@/data/menuData";
import AboutPreview from "@/components/home/AboutPreview";
import CallToAction2 from "@/components/home/CallToAction";
import Categories from "@/components/home/Categories";
import Hero from "@/components/home/Hero";
import PopularMenu from "@/components/home/PopularMenu";
import WhyChooseUs from "@/components/home/WhyChooseUs";

async function HomeMenuSections() {
  await connection();
  await connectDB();

  const [categoryDocs, featuredProducts, allProducts] = await Promise.all([
    CategoryModel.find().sort({ createdAt: 1 }).lean(),
    Product.find({ isAvailable: true, isFeatured: true })
      .populate("category", "name")
      .sort({ createdAt: -1 })
      .limit(4)
      .lean(),
    Product.find({ isAvailable: true })
      .populate("category", "name")
      .sort({ createdAt: -1 })
      .lean(),
  ]);

  const fallbackImageMap = new Map(
    CATEGORIES.map((c) => [c.name.toLowerCase(), c.image]),
  );

  const liveCategories: Category[] = categoryDocs.map((cat) => {
    const matchingProduct = allProducts.find((p) => {
      const pCat = p.category as unknown as {
        _id: mongoose.Types.ObjectId;
      } | null;
      return pCat?._id?.toString() === cat._id.toString();
    });

    return {
      name: cat.name,
      alt: cat.name,
      image:
        fallbackImageMap.get(cat.name.toLowerCase()) ??
        matchingProduct?.image ??
        "/c1.jpg",
    };
  });

  const displaySource =
    featuredProducts.length > 0 ? featuredProducts : allProducts.slice(0, 4);

  const liveDishes: Dish[] = displaySource.map((p) => {
    const cat = p.category as unknown as {
      _id: mongoose.Types.ObjectId;
      name: string;
    } | null;

    return {
      id: p._id.toString(),
      title: p.name,
      modalTitle: p.name,
      category: cat?.name ?? "Uncategorized",
      price: `$${p.price.toFixed(2)}`,
      shortDescription: p.description,
      fullDescription: p.description,
      image: p.image,
      available: p.isAvailable,
      featured: p.isFeatured,
    };
  });

  return (
    <>
      <Categories
        categories={liveCategories.length > 0 ? liveCategories : undefined}
      />
      <PopularMenu dishes={liveDishes.length > 0 ? liveDishes : undefined} />
    </>
  );
}

export default function HomePage() {
  return (
    <>
      <Hero />
      <Suspense
        fallback={
          <>
            <Categories />
            <PopularMenu />
          </>
        }
      >
        <HomeMenuSections />
      </Suspense>
      <WhyChooseUs />
      <AboutPreview />
      <CallToAction2 />
    </>
  );
}
