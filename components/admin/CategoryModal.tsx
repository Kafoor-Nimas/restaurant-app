"use client";

import { useState, useEffect, FormEvent } from "react";
import { AdminCategoryItem } from "@/data/adminCategoriesData";

interface CategoryModalProps {
  isOpen: boolean;
  editingCategory: AdminCategoryItem | null;
  onClose: () => void;
  onSave: (name: string) => void;
}

export default function CategoryModal({
  isOpen,
  editingCategory,
  onClose,
  onSave,
}: CategoryModalProps) {
  const [name, setName] = useState("");

  useEffect(() => {
    setName(editingCategory ? editingCategory.name : "");
  }, [editingCategory, isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const trimmed = name.trim();
    if (!trimmed) return;
    onSave(trimmed);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="cat-modal-title"
    >
      <div onClick={onClose} className="fixed inset-0 bg-on-surface/50" />
      <div className="relative z-10 w-full max-w-md bg-surface-card text-on-surface-card rounded-xl p-6 shadow-xl border border-outline-variant flex flex-col gap-4">
        <div className="flex items-center justify-between">
          <h2 id="cat-modal-title" className="font-headline text-headline-sm text-on-surface-card">
            {editingCategory ? "Edit Category" : "Add Category"}
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="w-9 h-9 rounded-full bg-surface text-on-surface flex items-center justify-center hover:bg-surface-muted"
          >
            <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
              close
            </span>
          </button>
        </div>

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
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

          <div className="flex justify-end gap-3 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded border border-outline-variant text-on-surface font-label text-label-lg hover:bg-surface-muted"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-5 py-2 rounded bg-primary text-on-primary font-label text-label-lg hover:bg-primary-hover"
            >
              Save Category
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}