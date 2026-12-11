import { NextResponse } from "next/server";
import mongoose from "mongoose";
import  connectDB  from "@/lib/db";
import Product from "@/models/Product";
import Category from "@/models/Category";
import cloudinary from "@/lib/cloudinary";
import { getSession } from "@/lib/auth";

export async function GET(
  _req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    await connectDB();
    const { id } = await params;

    const query = mongoose.Types.ObjectId.isValid(id) ? { _id: id } : { slug: id };
    const product = await Product.findOne(query).populate("category", "name slug").lean();

    if (!product) {
      return NextResponse.json({ error: "Product not found." }, { status: 404 });
    }

    const cat = product.category as unknown as {
      _id: mongoose.Types.ObjectId;
      name: string;
      slug: string;
    } | null;

    return NextResponse.json({
      product: {
        id: product._id.toString(),
        name: product.name,
        slug: product.slug,
        description: product.description,
        price: product.price,
        category: cat?.name ?? "",
        categoryId: cat?._id?.toString() ?? "",
        image: product.image,
        cloudinaryPublicId: product.cloudinaryPublicId,
        isAvailable: product.isAvailable,
        availability: product.isAvailable ? "Available" : "Sold Out",
        isFeatured: product.isFeatured,
      },
    });
  } catch (error) {
    console.error("GET /api/products/[id] error:", error);
    return NextResponse.json({ error: "Failed to fetch product." }, { status: 500 });
  }
}

export async function PATCH(
  req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const session = await getSession();
    if (!session || session.role !== "admin") {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    await connectDB();
    const { id } = await params;
    const body = await req.json();

    const existing = await Product.findById(id);
    if (!existing) {
      return NextResponse.json({ error: "Product not found." }, { status: 404 });
    }

    const updates: Record<string, unknown> = {};

    if (body.name !== undefined) {
      updates.name = body.name.trim();
      updates.slug = body.name
        .trim()
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/(^-|-$)/g, "");
    }
    if (body.description !== undefined) updates.description = body.description.trim();
    if (body.price !== undefined) updates.price = Number(body.price);
    if (body.isFeatured !== undefined) updates.isFeatured = Boolean(body.isFeatured);

    if (body.isAvailable !== undefined) {
      updates.isAvailable = Boolean(body.isAvailable);
    } else if (body.availability !== undefined) {
      updates.isAvailable = body.availability === "Available";
    }

    if (body.category !== undefined) {
      const categoryDoc = mongoose.Types.ObjectId.isValid(body.category)
        ? await Category.findById(body.category)
        : await Category.findOne({ name: body.category });

      if (!categoryDoc) {
        return NextResponse.json({ error: "Selected category does not exist." }, { status: 400 });
      }
      updates.category = categoryDoc._id;
    }

    // If a new image was uploaded, delete the old Cloudinary asset
    if (
      body.image !== undefined &&
      body.cloudinaryPublicId !== undefined &&
      body.cloudinaryPublicId !== existing.cloudinaryPublicId
    ) {
      if (existing.cloudinaryPublicId) {
        await cloudinary.uploader.destroy(existing.cloudinaryPublicId).catch(() => null);
      }
      updates.image = body.image;
      updates.cloudinaryPublicId = body.cloudinaryPublicId;
    }

    const updated = await Product.findByIdAndUpdate(id, updates, { new: true }).populate(
      "category",
      "name slug"
    );

    const cat = updated!.category as unknown as {
      _id: mongoose.Types.ObjectId;
      name: string;
    } | null;

    return NextResponse.json({
      product: {
        id: updated!._id.toString(),
        name: updated!.name,
        slug: updated!.slug,
        description: updated!.description,
        price: updated!.price,
        category: cat?.name ?? "",
        categoryId: cat?._id?.toString() ?? "",
        image: updated!.image,
        cloudinaryPublicId: updated!.cloudinaryPublicId,
        isAvailable: updated!.isAvailable,
        availability: updated!.isAvailable ? "Available" : "Sold Out",
        isFeatured: updated!.isFeatured,
      },
    });
  } catch (error) {
    console.error("PATCH /api/products/[id] error:", error);
    return NextResponse.json({ error: "Failed to update product." }, { status: 500 });
  }
}

export async function DELETE(
  _req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const session = await getSession();
    if (!session || session.role !== "admin") {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    await connectDB();
    const { id } = await params;

    const deleted = await Product.findByIdAndDelete(id);
    if (!deleted) {
      return NextResponse.json({ error: "Product not found." }, { status: 404 });
    }

    if (deleted.cloudinaryPublicId) {
      await cloudinary.uploader.destroy(deleted.cloudinaryPublicId).catch(() => null);
    }

    return NextResponse.json({ message: "Product deleted." });
  } catch (error) {
    console.error("DELETE /api/products/[id] error:", error);
    return NextResponse.json({ error: "Failed to delete product." }, { status: 500 });
  }
}
