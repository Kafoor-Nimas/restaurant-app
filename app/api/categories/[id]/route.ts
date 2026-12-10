import { NextResponse } from "next/server";
import  connectDB  from "@/lib/db";
import Category from "@/models/Category";
import Product from "@/models/Product";
import { getSession } from "@/lib/auth";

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
    const { name, description, image, isActive } = await req.json();

    const updates: Record<string, unknown> = {};
    if (name?.trim()) {
      updates.name = name.trim();
      updates.slug = name
        .trim()
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/(^-|-$)/g, "");
    }
    if (description !== undefined) updates.description = description.trim();
    if (image !== undefined) updates.image = image;
    if (isActive !== undefined) updates.isActive = Boolean(isActive);

    const updated = await Category.findByIdAndUpdate(id, updates, { new: true });
    if (!updated) {
      return NextResponse.json({ error: "Category not found." }, { status: 404 });
    }

    return NextResponse.json({
      category: {
        id: updated._id.toString(),
        name: updated.name,
        slug: updated.slug,
        description: updated.description ?? "",
        image: updated.image ?? "",
        isActive: updated.isActive,
      },
    });
  } catch (error) {
    console.error("PATCH /api/categories/[id] error:", error);
    return NextResponse.json({ error: "Failed to update category." }, { status: 500 });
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

    const linkedProducts = await Product.countDocuments({ category: id });
    if (linkedProducts > 0) {
      return NextResponse.json(
        { error: `Cannot delete category with ${linkedProducts} assigned product(s).` },
        { status: 400 }
      );
    }

    const deleted = await Category.findByIdAndDelete(id);
    if (!deleted) {
      return NextResponse.json({ error: "Category not found." }, { status: 404 });
    }

    return NextResponse.json({ message: "Category deleted." });
  } catch (error) {
    console.error("DELETE /api/categories/[id] error:", error);
    return NextResponse.json({ error: "Failed to delete category." }, { status: 500 });
  }
}
