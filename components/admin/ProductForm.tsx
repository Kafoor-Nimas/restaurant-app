"use client";

import { useState, useEffect, FormEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useAdminTopbar } from "./AdminShell";
import ProductDetailsFields from "./ProductDetailsFields";
import ProductImageUploader from "./ProductImageUploader";

export interface CategoryOption {
  id: string;
  name: string;
}

export interface EditableProductData {
  id: string;
  name: string;
  price: string;
  categoryId: string;
  description: string;
  isAvailable: boolean;
  isFeatured: boolean;
  image: string;
  cloudinaryPublicId: string;
}

interface ProductFormProps {
  categories: CategoryOption[];
  initialProduct?: EditableProductData | null;
}

export default function ProductForm({
  categories,
  initialProduct = null,
}: ProductFormProps) {
  const topbar = useAdminTopbar();
  const router = useRouter();
  const isEditMode = Boolean(initialProduct);

  const [name, setName] = useState(initialProduct?.name ?? "");
  const [price, setPrice] = useState(initialProduct?.price ?? "");
  const [categoryId, setCategoryId] = useState(
    initialProduct?.categoryId ?? categories[0]?.id ?? "",
  );
  const [description, setDescription] = useState(
    initialProduct?.description ?? "",
  );
  const [isAvailable, setIsAvailable] = useState(
    initialProduct?.isAvailable ?? true,
  );
  const [isFeatured, setIsFeatured] = useState(
    initialProduct?.isFeatured ?? false,
  );

  const [imageUrl, setImageUrl] = useState<string | null>(
    initialProduct?.image ?? null,
  );
  const [cloudinaryPublicId, setCloudinaryPublicId] = useState(
    initialProduct?.cloudinaryPublicId ?? "",
  );
  const [filename, setFilename] = useState(
    initialProduct ? "Current dish image" : "",
  );
  const [isUploading, setIsUploading] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const setTopbarOverride = topbar?.setTopbarOverride;

  useEffect(() => {
    if (!setTopbarOverride) return;
    setTopbarOverride({
      title: isEditMode ? "Update Product" : "Add New Product",
    });

    return () => {
      setTopbarOverride({});
    };
  }, [setTopbarOverride, isEditMode]);

  const handleSelectFile = async (file: File) => {
    setErrorMessage("");
    setIsUploading(true);
    setFilename(file.name);

    try {
      const formData = new FormData();
      formData.append("file", file);

      const res = await fetch("/api/upload", {
        method: "POST",
        body: formData,
      });

      const data = await res.json();
      if (!res.ok) {
        setErrorMessage(data.error || "Image upload failed.");
        setFilename("");
        return;
      }

      setImageUrl(data.url);
      setCloudinaryPublicId(data.cloudinaryPublicId);
    } catch {
      setErrorMessage("Network error while uploading image.");
      setFilename("");
    } finally {
      setIsUploading(false);
    }
  };

  const handleRemoveImage = () => {
    setImageUrl(null);
    setCloudinaryPublicId("");
    setFilename("");
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (isSubmitting || isUploading) return;
    setErrorMessage("");

    if (!name.trim() || !price || !categoryId || !description.trim()) {
      setErrorMessage("Please fill in all required dish details.");
      return;
    }

    if (!imageUrl || !cloudinaryPublicId) {
      setErrorMessage("Please upload a dish image before saving.");
      return;
    }

    setIsSubmitting(true);
    try {
      const endpoint = initialProduct
        ? `/api/products/${initialProduct.id}`
        : "/api/products";
      const method = initialProduct ? "PATCH" : "POST";

      const res = await fetch(endpoint, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name.trim(),
          price: Number(price),
          category: categoryId,
          description: description.trim(),
          isAvailable,
          isFeatured,
          image: imageUrl,
          cloudinaryPublicId,
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        setErrorMessage(data.error || "Failed to save product.");
        return;
      }

      router.refresh();
      router.push("/admin/products");
    } catch {
      setErrorMessage("Network error. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <>
      {errorMessage && (
        <div
          className="rounded-lg bg-danger-container text-on-danger-container px-5 py-3.5 flex items-center gap-3"
          role="alert"
        >
          <span
            className="material-symbols-outlined text-title-lg"
            aria-hidden="true"
          >
            error
          </span>
          <span className="font-body text-body-md">{errorMessage}</span>
        </div>
      )}

      <form
        onSubmit={handleSubmit}
        className="bg-surface-card text-on-surface-card rounded-xl border border-outline-variant p-6 sm:p-8 shadow-sm grid grid-cols-1 lg:grid-cols-12 gap-8"
      >
        <ProductDetailsFields
          name={name}
          onNameChange={setName}
          price={price}
          onPriceChange={setPrice}
          category={categoryId}
          categories={categories}
          onCategoryChange={setCategoryId}
          description={description}
          onDescriptionChange={setDescription}
          isAvailable={isAvailable}
          onAvailableChange={setIsAvailable}
          isFeatured={isFeatured}
          onFeaturedChange={setIsFeatured}
        />

        <ProductImageUploader
          imageUrl={imageUrl}
          filename={filename}
          showUploadProgress={isUploading}
          onSelectFile={handleSelectFile}
          onRemoveImage={handleRemoveImage}
        />

        {/* Form Footer Actions */}
        <div className="lg:col-span-12 pt-6 border-t border-outline-variant flex flex-wrap items-center justify-end gap-3">
          <Link
            href="/admin/products"
            className="px-5 py-2.5 rounded border border-outline-variant text-on-surface font-label text-label-lg hover:bg-surface-muted transition-colors"
          >
            Cancel
          </Link>
          <button
            type="submit"
            disabled={isSubmitting || isUploading}
            className="px-6 py-2.5 rounded bg-primary text-on-primary font-label text-label-lg hover:bg-primary-hover disabled:opacity-60 transition-colors"
          >
            {isSubmitting
              ? "Saving..."
              : isEditMode
                ? "Save Changes"
                : "Save Product"}
          </button>
        </div>
      </form>
    </>
  );
}
