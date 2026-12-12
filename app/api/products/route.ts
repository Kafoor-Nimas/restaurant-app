import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import mongoose from "mongoose";
import connectDB from "@/lib/db";
import Product from "@/models/Product";
import Category from "@/models/Category";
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
    const categoryParam = searchParams.get("category");
    const search = searchParams.get("search")?.trim();
    const featured = searchParams.get("featured");
    const availableOnly = searchParams.get("availableOnly");

    const filter: Record<string, unknown> = {};

    if (categoryParam && categoryParam !== "All") {
      if (mongoose.Types.ObjectId.isValid(categoryParam)) {
        filter.category = categoryParam;
      } else {
        const catDoc = await Category.findOne({
          $or: [{ slug: categoryParam.toLowerCase() }, { name: categoryParam }],
        }).lean();
        if (catDoc) {
          filter.category = catDoc._id;
        } else {
          return NextResponse.json({ products: [] });
        }
      }
    }

    if (featured === "true") filter.isFeatured = true;
    if (availableOnly === "true") filter.isAvailable = true;

    if (search) {
      filter.$or = [
        { name: { $regex: search, $options: "i" } },
        { description: { $regex: search, $options: "i" } },
      ];
    }

    const products = await Product.find(filter)
      .populate("category", "name slug")
      .sort({ createdAt: -1 })
      .lean();

    const formatted = products.map((p) => {
      const cat = p.category as unknown as {
        _id: mongoose.Types.ObjectId;
        name: string;
        slug: string;
      } | null;
      return {
        id: p._id.toString(),
        name: p.name,
        slug: p.slug,
        description: p.description,
        price: p.price,
        category: cat?.name ?? "Uncategorized",
        categoryId: cat?._id?.toString() ?? "",
        categorySlug: cat?.slug ?? "",
        image: p.image,
        cloudinaryPublicId: p.cloudinaryPublicId,
        isAvailable: p.isAvailable,
        availability: p.isAvailable ? "Available" : "Sold Out",
        isFeatured: p.isFeatured,
        createdDate: p.createdAt
          ? new Date(p.createdAt).toLocaleDateString("en-US", {
              month: "short",
              day: "2-digit",
              year: "numeric",
            })
          : "",
      };
    });

    return NextResponse.json({ products: formatted });
  } catch (error) {
    console.error("GET /api/products error:", error);
    return NextResponse.json(
      { error: "Failed to fetch products." },
      { status: 500 },
    );
  }
}

export async function POST(req: Request) {
  try {
    const session = await getSession();
    if (!session || session.role !== "admin") {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    await connectDB();
    const body = await req.json();
    const {
      name,
      description,
      price,
      category,
      image,
      cloudinaryPublicId,
      isAvailable,
      availability,
      isFeatured,
    } = body;

    if (
      !name ||
      !description ||
      price === undefined ||
      !category ||
      !image ||
      !cloudinaryPublicId
    ) {
      return NextResponse.json(
        {
          error:
            "name, description, price, category, image, and cloudinaryPublicId are required.",
        },
        { status: 400 },
      );
    }

    // Resolve category by ObjectId, name, or slug
    const categoryDoc = mongoose.Types.ObjectId.isValid(category)
      ? await Category.findById(category)
      : await Category.findOne({
          $or: [{ name: category }, { slug: toSlug(category) }],
        });

    if (!categoryDoc) {
      return NextResponse.json(
        { error: "Selected category does not exist." },
        { status: 400 },
      );
    }

    // Ensure unique slug
    let slug = toSlug(name);
    const existingSlug = await Product.findOne({ slug });
    if (existingSlug) {
      slug = `${slug}-${Date.now().toString(36)}`;
    }

    const resolvedAvailability =
      isAvailable !== undefined
        ? Boolean(isAvailable)
        : availability === "Sold Out"
          ? false
          : true;

    const created = await Product.create({
      name: name.trim(),
      slug,
      description: description.trim(),
      price: Number(price),
      category: categoryDoc._id,
      image,
      cloudinaryPublicId,
      isAvailable: resolvedAvailability,
      isFeatured: Boolean(isFeatured),
    });

    revalidatePath("/admin/products");
    revalidatePath("/admin");
    revalidatePath("/menu");

    return NextResponse.json(
      {
        product: {
          id: created._id.toString(),
          name: created.name,
          slug: created.slug,
          description: created.description,
          price: created.price,
          category: categoryDoc.name,
          categoryId: categoryDoc._id.toString(),
          image: created.image,
          cloudinaryPublicId: created.cloudinaryPublicId,
          isAvailable: created.isAvailable,
          availability: created.isAvailable ? "Available" : "Sold Out",
          isFeatured: created.isFeatured,
        },
      },
      { status: 201 },
    );
  } catch (error) {
    console.error("POST /api/products error:", error);
    return NextResponse.json(
      { error: "Failed to create product." },
      { status: 500 },
    );
  }
}
