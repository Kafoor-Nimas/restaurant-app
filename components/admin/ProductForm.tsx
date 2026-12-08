"use client";

import { useState, useEffect, useCallback, FormEvent } from "react";
import Link from "next/link";
import { ProductCategory } from "@/data/adminProductsData";
import { useAdminTopbar } from "./AdminShell";
import ProductDetailsFields from "./ProductDetailsFields";
import ProductImageUploader from "./ProductImageUploader";

const SAMPLE_EDIT_IMAGE =
  "https://lh3.googleusercontent.com/aida/ALJJyrCAPKRx62JLOoIQQ13Nz7KM4l8jWqVBIQT7yNBffd7N8aDAVQ1yM4rgX15Lx-Ffygn1iq6NnnQYf_rUjf7fA59NY4LB9NvkzxNT5CW2DhYCqw9cp-hxwcDIzFSU-hbbL7Mwupj0GLFxbP2yems6CUyJIATPiWRCggX1RROIBlrA_unx8i16PnNDZzb_LEV9RsArHAGFpPmKciGsKo2JBaxLSEqR6kRioth4gS2-us1sT29Kr8TgbPKackmT8dk";

export default function ProductForm() {
  const topbar = useAdminTopbar();

  const [isEditMode, setIsEditMode] = useState(false);
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [category, setCategory] = useState<ProductCategory>("Burgers");
  const [description, setDescription] = useState("");
  const [isAvailable, setIsAvailable] = useState(true);

  const [imageUrl, setImageUrl] = useState<string | null>(null);
  const [filename, setFilename] = useState("");
  const [showUploadProgress, setShowUploadProgress] = useState(false);
  const [isSaved, setIsSaved] = useState(false);

  const toggleEditMode = useCallback(() => {
    setIsSaved(false);
    setIsEditMode((prev) => {
      const next = !prev;
      if (next) {
        setName("Truffle Wagyu Burger");
        setPrice("22.00");
        setCategory("Burgers");
        setDescription(
          "Seared wagyu beef, aged gruyere, caramelized shallots, and black truffle aioli on brioche.",
        );
        setIsAvailable(true);
        setImageUrl(SAMPLE_EDIT_IMAGE);
        setFilename("dish_truffle_burger.jpg");
        setShowUploadProgress(false);
      } else {
        setName("");
        setPrice("");
        setCategory("Burgers");
        setDescription("");
        setIsAvailable(true);
        setImageUrl(null);
        setFilename("");
        setShowUploadProgress(false);
      }
      return next;
    });
  }, []);

  const setTopbarOverride = topbar?.setTopbarOverride;

  useEffect(() => {
    if (!setTopbarOverride) return;
    setTopbarOverride({
      title: isEditMode ? "Update Product" : "Add New Product",
      rightAction: (
        <button
          type="button"
          onClick={toggleEditMode}
          className="px-3.5 py-2 rounded border border-outline-variant bg-surface text-on-surface font-label text-label-md hover:border-primary transition-colors"
        >
          {isEditMode ? "Switch to Add Mode" : "Preview Edit Mode"}
        </button>
      ),
    });

    return () => {
      setTopbarOverride({});
    };
  }, [setTopbarOverride, isEditMode, toggleEditMode]);
  const handleSelectFile = (file: File) => {
    const objectUrl = URL.createObjectURL(file);
    setImageUrl(objectUrl);
    setFilename(file.name);
    setShowUploadProgress(true);
  };

  const handleRemoveImage = () => {
    if (imageUrl?.startsWith("blob:")) {
      URL.revokeObjectURL(imageUrl);
    }
    setImageUrl(null);
    setFilename("");
    setShowUploadProgress(false);
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSaved(true);
  };

  return (
    <>
      {isSaved && (
        <div
          className="rounded-lg bg-success-container text-on-success-container px-5 py-3.5 flex items-center gap-3"
          role="status"
        >
          <span
            className="material-symbols-outlined text-title-lg"
            aria-hidden="true"
          >
            check_circle
          </span>
          <span className="font-body text-body-md">
            {isEditMode
              ? "Product changes saved to SAVORÉ menu catalog."
              : "New product added to SAVORÉ menu catalog."}
          </span>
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
          category={category}
          onCategoryChange={setCategory}
          description={description}
          onDescriptionChange={setDescription}
          isAvailable={isAvailable}
          onAvailableChange={setIsAvailable}
        />

        <ProductImageUploader
          imageUrl={imageUrl}
          filename={filename}
          showUploadProgress={showUploadProgress}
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
            className="px-6 py-2.5 rounded bg-primary text-on-primary font-label text-label-lg hover:bg-primary-hover transition-colors"
          >
            {isEditMode ? "Save Changes" : "Save Product"}
          </button>
        </div>
      </form>
    </>
  );
}
