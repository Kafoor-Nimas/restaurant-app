"use client";

import { useState, useEffect, useCallback } from "react";
import {
  INITIAL_ADMIN_CATEGORIES,
  DEFAULT_CATEGORY_IMAGE,
  AdminCategoryItem,
} from "@/data/adminCategoriesData";
import { useAdminTopbar } from "./AdminShell";
import CategoryCard from "./CategoryCard";
import CategoryModal from "./CategoryModal";

export default function CategoriesManager() {
  const topbar = useAdminTopbar();

  const [categories, setCategories] = useState<AdminCategoryItem[]>(
    INITIAL_ADMIN_CATEGORIES,
  );
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingCategory, setEditingCategory] =
    useState<AdminCategoryItem | null>(null);

  const openAddModal = useCallback(() => {
    setEditingCategory(null);
    setIsModalOpen(true);
  }, []);

  const openEditModal = (category: AdminCategoryItem) => {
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

  const handleSaveCategory = (name: string) => {
    if (editingCategory) {
      setCategories((prev) =>
        prev.map((cat) =>
          cat.id === editingCategory.id ? { ...cat, name } : cat,
        ),
      );
    } else {
      const newCategory: AdminCategoryItem = {
        id: `${name.toLowerCase().replace(/\s+/g, "-")}-${Date.now()}`,
        name,
        productCount: 0,
        image: DEFAULT_CATEGORY_IMAGE,
      };
      setCategories((prev) => [...prev, newCategory]);
    }
    setIsModalOpen(false);
    setEditingCategory(null);
  };

  const handleDeleteCategory = (id: string) => {
    setCategories((prev) => prev.filter((cat) => cat.id !== id));
  };

  return (
    <>
      <p className="font-body text-body-md text-on-surface-muted">
        Organize menu sections, update category imagery, and track dish counts
        per category.
      </p>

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

      <CategoryModal
        key={isModalOpen ? (editingCategory?.id ?? "new") : "closed"}
        isOpen={isModalOpen}
        editingCategory={editingCategory}
        onClose={() => {
          setIsModalOpen(false);
          setEditingCategory(null);
        }}
        onSave={handleSaveCategory}
      />
    </>
  );
}
