"use client";

import { useState, useEffect, useRef, FormEvent, ChangeEvent } from "react";
import Image from "next/image";
import { AdminCategoryItem, DEFAULT_CATEGORY_IMAGE } from "@/data/adminCategoriesData";

export interface CategoryFormPayload {
  name: string;
  description: string;
  image: string;
  isActive: boolean;
}

interface CategoryModalProps {
  isOpen: boolean;
  editingCategory: AdminCategoryItem | null;
  isSaving?: boolean;
  onClose: () => void;
  onSave: (payload: CategoryFormPayload) => void;
}

export default function CategoryModal({
  isOpen,
  editingCategory,
  isSaving = false,
  onClose,
  onSave,
}: CategoryModalProps) {
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const [name, setName] = useState(editingCategory ? editingCategory.name : "");
  const [description, setDescription] = useState(
    editingCategory?.description ?? ""
  );
  const [image, setImage] = useState(
    editingCategory?.image || DEFAULT_CATEGORY_IMAGE
  );
  const [isActive, setIsActive] = useState(
    editingCategory ? editingCategory.isActive : true
  );
  const [isUploading, setIsUploading] = useState(false);
  const [uploadError, setUploadError] = useState("");

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && !isSaving && !isUploading) onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, isSaving, isUploading, onClose]);

  if (!isOpen) return null;

  const handleFileChange = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploadError("");
    setIsUploading(true);

    try {
      const formData = new FormData();
      formData.append("file", file);

      const res = await fetch("/api/upload", {
        method: "POST",
        body: formData,
      });

      const data = await res.json();
      if (!res.ok) {
        setUploadError(data.error || "Failed to upload image.");
        return;
      }

      setImage(data.url);
    } catch {
      setUploadError("Network error while uploading image.");
    } finally {
      setIsUploading(false);
    }
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const trimmed = name.trim();
    if (!trimmed || isUploading || isSaving) return;

    onSave({
      name: trimmed,
      description: description.trim(),
      image: image || DEFAULT_CATEGORY_IMAGE,
      isActive,
    });
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="cat-modal-title"
    >
      <div
        onClick={() => {
          if (!isSaving && !isUploading) onClose();
        }}
        className="fixed inset-0 bg-on-surface/50"
      />
      <div className="relative z-10 w-full max-w-lg max-h-[90vh] overflow-y-auto bg-surface-card text-on-surface-card rounded-xl p-6 shadow-xl border border-outline-variant flex flex-col gap-4">
        <div className="flex items-center justify-between">
          <h2 id="cat-modal-title" className="font-headline text-headline-sm text-on-surface-card">
            {editingCategory ? "Edit Category" : "Add Category"}
          </h2>
          <button
            type="button"
            onClick={onClose}
            disabled={isSaving || isUploading}
            aria-label="Close modal"
            className="w-9 h-9 rounded-full bg-surface text-on-surface flex items-center justify-center hover:bg-surface-muted disabled:opacity-50"
          >
            <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
              close
            </span>
          </button>
        </div>

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          {/* Category Image Upload */}
          <div className="flex flex-col gap-1.5">
            <span className="font-label text-label-lg text-on-surface-card">
              Category image
            </span>
            <div className="relative aspect-[16/9] w-full rounded-lg overflow-hidden border border-outline-variant bg-surface-muted">
              <Image
                src={image || DEFAULT_CATEGORY_IMAGE}
                alt={name || "Category preview"}
                fill
                sizes="(max-width: 640px) 100vw, 480px"
                className="object-cover"
              />
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                disabled={isUploading}
                className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 px-3 py-1.5 rounded bg-surface-card/95 text-on-surface-card border border-outline-variant shadow-sm hover:bg-surface font-label text-label-md disabled:opacity-60"
              >
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  photo_camera
                </span>
                <span>{isUploading ? "Uploading..." : "Change Image"}</span>
              </button>
            </div>
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              onChange={handleFileChange}
              className="hidden"
            />
            {uploadError && (
              <p className="font-body text-body-sm text-on-danger-container bg-danger-container px-2.5 py-1 rounded">
                {uploadError}
              </p>
            )}
          </div>

          {/* Category Name */}
          <div className="flex flex-col gap-1.5">
            <label htmlFor="cat-name-input" className="font-label text-label-lg text-on-surface-card">
              Category name
            </label>
            <input
              id="cat-name-input"
              type="text"
              required
              autoFocus
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g., Seasonal Specials"
              className="w-full px-3.5 py-2.5 rounded bg-surface border border-outline-variant text-on-surface font-body text-body-md focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none"
            />
          </div>

          {/* Description */}
          <div className="flex flex-col gap-1.5">
            <label htmlFor="cat-desc-input" className="font-label text-label-lg text-on-surface-card">
              Description <span className="text-on-surface-muted font-body">(optional)</span>
            </label>
            <textarea
              id="cat-desc-input"
              rows={3}
              maxLength={500}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Short summary shown for this menu section..."
              className="w-full px-3.5 py-2.5 rounded bg-surface border border-outline-variant text-on-surface font-body text-body-md focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none resize-none"
            />
          </div>

          {/* Active Visibility */}
          <label className="inline-flex items-center gap-2.5 cursor-pointer pt-1">
            <input
              type="checkbox"
              checked={isActive}
              onChange={(e) => setIsActive(e.target.checked)}
              className="rounded border-outline text-primary focus:ring-primary"
            />
            <span className="font-body text-body-sm text-on-surface-card">
              Active (visible on the customer menu)
            </span>
          </label>

          <div className="flex justify-end gap-3 pt-2">
            <button
              type="button"
              onClick={onClose}
              disabled={isSaving || isUploading}
              className="px-4 py-2 rounded border border-outline-variant text-on-surface font-label text-label-lg hover:bg-surface-muted disabled:opacity-50"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={isSaving || isUploading}
              className="px-5 py-2 rounded bg-primary text-on-primary font-label text-label-lg hover:bg-primary-hover disabled:opacity-60"
            >
              {isSaving ? "Saving..." : "Save Category"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
