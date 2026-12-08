"use client";

import Image from "next/image";
import { AdminCategoryItem } from "@/data/adminCategoriesData";

interface CategoryCardProps {
  category: AdminCategoryItem;
  onEdit: (category: AdminCategoryItem) => void;
  onDelete: (id: string) => void;
}

export default function CategoryCard({ category, onEdit, onDelete }: CategoryCardProps) {
  return (
    <article className="bg-surface-card text-on-surface-card rounded-xl border border-outline-variant shadow-sm overflow-hidden flex flex-col">
      <div className="relative aspect-[16/10] bg-surface-muted overflow-hidden">
        <Image
          src={category.image}
          alt={category.name}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="object-cover"
        />
      </div>

      <div className="p-5 flex items-center justify-between gap-4">
        <div>
          <h2 className="font-headline text-headline-sm text-on-surface-card">{category.name}</h2>
          <p className="font-body text-body-sm text-on-surface-muted tabular-nums">
            {category.productCount} {category.productCount === 1 ? "product" : "products"}
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => onEdit(category)}
            aria-label={`Edit ${category.name}`}
            className="w-9 h-9 rounded border border-outline-variant text-primary hover:bg-primary-container flex items-center justify-center transition-colors"
          >
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">
              edit
            </span>
          </button>
          <button
            type="button"
            onClick={() => onDelete(category.id)}
            aria-label={`Delete ${category.name}`}
            className="w-9 h-9 rounded border border-outline-variant text-on-danger-container hover:bg-danger-container flex items-center justify-center transition-colors"
          >
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">
              delete
            </span>
          </button>
        </div>
      </div>
    </article>
  );
}