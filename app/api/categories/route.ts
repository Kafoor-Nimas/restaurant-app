import { NextResponse } from "next/server";
import  connectDB  from "@/lib/db";
import Category from "@/models/Category";
import Product from "@/models/Product";
import { getSession } from "@/lib/auth";

function toSlug(text: string): string {
  return text
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

export async function GET(req: Request) {
  try {
    await connectDB();
    const { searchParams } = new URL(req.url);
    const activeOnly = searchParams.get("activeOnly") === "true";

    const filter = activeOnly ? { isActive: true } : {};
    const categories = await Category.find(filter).sort({ createdAt: 1 }).lean();

    const counts = await Product.aggregate([
      { $group: { _id: "$category", count: { $sum: 1 } } },
    ]);
    const countMap = new Map(counts.map((c) => [c._id.toString(), c.count]));

    const formatted = categories.map((cat) => ({
      id: cat._id.toString(),
      name: cat.name,
      slug: cat.slug,
      description: cat.description ?? "",
      image: cat.image ?? "",
      isActive: cat.isActive,
      productCount: countMap.get(cat._id.toString()) ?? 0,
    }));

    return NextResponse.json({ categories: formatted });
  } catch (error) {
    console.error("GET /api/categories error:", error);
    return NextResponse.json({ error: "Failed to fetch categories." }, { status: 500 });
  }
}

export async function POST(req: Request) {
  try {
    const session = await getSession();
    if (!session || session.role !== "admin") {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    await connectDB();
    const { name, description, image, isActive } = await req.json();

    if (!name?.trim()) {
      return NextResponse.json({ error: "Category name is required." }, { status: 400 });
    }

    const slug = toSlug(name);
    const created = await Category.create({
      name: name.trim(),
      slug,
      description: description?.trim() ?? "",
      image: image ?? "",
      isActive: isActive !== undefined ? Boolean(isActive) : true,
    });

    return NextResponse.json(
      {
        category: {
          id: created._id.toString(),
          name: created.name,
          slug: created.slug,
          description: created.description ?? "",
          image: created.image ?? "",
          isActive: created.isActive,
          productCount: 0,
        },
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("POST /api/categories error:", error);
    return NextResponse.json({ error: "Failed to create category." }, { status: 500 });
  }
}
