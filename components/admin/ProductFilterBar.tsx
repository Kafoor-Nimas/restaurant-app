"use client";

import Link from "next/link";
import { ADMIN_PRODUCT_CATEGORIES, ProductCategory } from "@/data/adminProductsData";

interface ProductFilterBarProps {
  searchQuery: string;
  onSearchChange: (value: string) => void;
  selectedCategory: "All" | ProductCategory;
  onCategoryChange: (category: "All" | ProductCategory) => void;
}

export default function ProductFilterBar({
  searchQuery,
  onSearchChange,
  selectedCategory,
  onCategoryChange,
}: ProductFilterBarProps) {
  return (
    <div className="bg-surface-card rounded-lg border border-outline-variant p-4 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4">
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 flex-1">
        <div className="relative flex-1 max-w-xs">
          <span
            className="material-symbols-outlined text-title-md text-on-surface-muted absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
            aria-hidden="true"
          >
            search
          </span>
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            aria-label="Search products"
            placeholder="Search products..."
            className="w-full pl-9 pr-3 py-2 rounded-lg bg-surface border border-outline-variant text-on-surface placeholder:text-on-surface-muted font-body text-body-sm focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none"
          />
        </div>

        <select
          value={selectedCategory}
          onChange={(e) => onCategoryChange(e.target.value as "All" | ProductCategory)}
          aria-label="Filter by category"
          className="px-3.5 pr-7 py-2 rounded-lg bg-surface border border-outline-variant text-on-surface font-body text-body-sm focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none"
        >
          {ADMIN_PRODUCT_CATEGORIES.map((category) => (
            <option key={category} value={category}>
              {category === "All" ? "All Categories" : category}
            </option>
          ))}
        </select>
      </div>

      <Link
        href="#add"
        className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded bg-primary text-on-primary hover:bg-primary-hover font-label text-label-lg transition-colors"
      >
        <span className="material-symbols-outlined text-title-md" aria-hidden="true">
          add
        </span>
        <span>Add New Product</span>
      </Link>
    </div>
  );
}