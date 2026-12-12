"use client";

import { useState, useEffect, useCallback } from "react";
import { useRouter } from "next/navigation";
import {
  DEFAULT_CATEGORY_IMAGE,
  AdminCategoryItem,
} from "@/data/adminCategoriesData";
import { useAdminTopbar } from "./AdminShell";
import CategoryCard from "./CategoryCard";
import CategoryModal, { CategoryFormPayload } from "./CategoryModal";

interface CategoriesManagerProps {
  initialCategories: AdminCategoryItem[];
}

export default function CategoriesManager({
  initialCategories,
}: CategoriesManagerProps) {
  const topbar = useAdminTopbar();
  const router = useRouter();

  const [categories, setCategories] =
    useState<AdminCategoryItem[]>(initialCategories);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingCategory, setEditingCategory] =
    useState<AdminCategoryItem | null>(null);
  const [errorMessage, setErrorMessage] = useState("");
  const [isSaving, setIsSaving] = useState(false);

  const openAddModal = useCallback(() => {
    setErrorMessage("");
    setEditingCategory(null);
    setIsModalOpen(true);
  }, []);

  const openEditModal = (category: AdminCategoryItem) => {
    setErrorMessage("");
    setEditingCategory(category);
    setIsModalOpen(true);
  };

  const setTopbarOverride = topbar?.setTopbarOverride;

  useEffect(() => {
    if (!setTopbarOverride) return;
    setTopbarOverride({
      title: "Manage Categories",
      rightAction: (
        <button
          type="button"
          onClick={openAddModal}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded bg-primary text-on-primary hover:bg-primary-hover font-label text-label-lg transition-colors"
        >
          <span
            className="material-symbols-outlined text-title-md"
            aria-hidden="true"
          >
            add
          </span>
          <span>Add Category</span>
        </button>
      ),
    });

    return () => {
      setTopbarOverride({});
    };
  }, [setTopbarOverride, openAddModal]);

  const handleSaveCategory = async (payload: CategoryFormPayload) => {
    if (isSaving) return;
    setErrorMessage("");
    setIsSaving(true);

    try {
      if (editingCategory) {
        const res = await fetch(`/api/categories/${editingCategory.id}`, {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        });

        const data = await res.json();
        if (!res.ok) {
          setErrorMessage(data.error || "Failed to update category.");
          return;
        }

        setCategories((prev) =>
          prev.map((cat) =>
            cat.id === editingCategory.id
              ? {
                  ...cat,
                  name: data.category.name,
                  description: data.category.description ?? "",
                  image: data.category.image || DEFAULT_CATEGORY_IMAGE,
                  isActive: data.category.isActive,
                }
              : cat,
          ),
        );
      } else {
        const res = await fetch("/api/categories", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        });

        const data = await res.json();
        if (!res.ok) {
          setErrorMessage(data.error || "Failed to create category.");
          return;
        }

        const created: AdminCategoryItem = {
          id: data.category.id,
          name: data.category.name,
          description: data.category.description ?? "",
          image: data.category.image || DEFAULT_CATEGORY_IMAGE,
          isActive: data.category.isActive ?? true,
          productCount: data.category.productCount ?? 0,
        };

        setCategories((prev) => [...prev, created]);
      }

      setIsModalOpen(false);
      setEditingCategory(null);
      router.refresh();
    } catch {
      setErrorMessage("Network error. Please try again.");
    } finally {
      setIsSaving(false);
    }
  };

  const handleDeleteCategory = async (id: string) => {
    setErrorMessage("");
    try {
      const res = await fetch(`/api/categories/${id}`, {
        method: "DELETE",
      });

      const data = await res.json();
      if (!res.ok) {
        setErrorMessage(data.error || "Failed to delete category.");
        return;
      }

      setCategories((prev) => prev.filter((cat) => cat.id !== id));
      router.refresh();
    } catch {
      setErrorMessage("Network error. Please try again.");
    }
  };

  return (
    <>
      <p className="font-body text-body-md text-on-surface-muted">
        Organize menu sections, update category imagery, and track dish counts
        per category.
      </p>

      {errorMessage && (
        <div
          className="rounded bg-danger-container text-on-danger-container px-4 py-3 flex items-center gap-2.5"
          role="alert"
        >
          <span
            className="material-symbols-outlined text-title-lg shrink-0"
            aria-hidden="true"
          >
            error
          </span>
          <span className="font-body text-body-sm">{errorMessage}</span>
        </div>
      )}

      {categories.length === 0 ? (
        <div className="rounded-lg border border-outline-variant bg-surface-card p-10 text-center flex flex-col items-center gap-3">
          <p className="font-body text-body-md text-on-surface-muted">
            No categories yet. Create your first menu section to start adding
            dishes.
          </p>
          <button
            type="button"
            onClick={openAddModal}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded bg-primary text-on-primary hover:bg-primary-hover font-label text-label-lg transition-colors"
          >
            <span
              className="material-symbols-outlined text-title-md"
              aria-hidden="true"
            >
              add
            </span>
            <span>Add Category</span>
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
          {categories.map((category) => (
            <CategoryCard
              key={category.id}
              category={category}
              onEdit={openEditModal}
              onDelete={handleDeleteCategory}
            />
          ))}
        </div>
      )}

      <CategoryModal
        key={isModalOpen ? (editingCategory?.id ?? "new") : "closed"}
        isOpen={isModalOpen}
        editingCategory={editingCategory}
        isSaving={isSaving}
        onClose={() => {
          setIsModalOpen(false);
          setEditingCategory(null);
        }}
        onSave={handleSaveCategory}
      />
    </>
  );
}
