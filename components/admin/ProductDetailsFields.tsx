"use client";

import { CategoryOption } from "./ProductForm";

interface ProductDetailsFieldsProps {
  name: string;
  onNameChange: (value: string) => void;
  price: string;
  onPriceChange: (value: string) => void;
  category: string;
  categories: CategoryOption[];
  onCategoryChange: (value: string) => void;
  description: string;
  onDescriptionChange: (value: string) => void;
  isAvailable: boolean;
  onAvailableChange: (checked: boolean) => void;
  isFeatured?: boolean;
  onFeaturedChange?: (checked: boolean) => void;
}

export default function ProductDetailsFields({
  name,
  onNameChange,
  price,
  onPriceChange,
  category,
  categories,
  onCategoryChange,
  description,
  onDescriptionChange,
  isAvailable,
  onAvailableChange,
  isFeatured = false,
  onFeaturedChange,
}: ProductDetailsFieldsProps) {
  return (
    <div className="lg:col-span-7 flex flex-col gap-5">
      <div className="flex flex-col gap-1.5">
        <label htmlFor="prod-name" className="font-label text-label-lg text-on-surface-card">
          Product name
        </label>
        <input
          id="prod-name"
          type="text"
          required
          value={name}
          onChange={(e) => onNameChange(e.target.value)}
          placeholder="e.g., Truffle Wagyu Burger"
          className="w-full px-3.5 py-2.5 rounded bg-surface border border-outline-variant text-on-surface placeholder:text-on-surface-muted focus:border-primary focus:ring-2 focus:ring-primary/20 font-body text-body-md outline-none"
        />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="flex flex-col gap-1.5">
          <label htmlFor="prod-price" className="font-label text-label-lg text-on-surface-card">
            Price ($)
          </label>
          <input
            id="prod-price"
            type="number"
            step="0.01"
            min="0"
            required
            value={price}
            onChange={(e) => onPriceChange(e.target.value)}
            placeholder="22.00"
            className="w-full px-3.5 py-2.5 rounded bg-surface border border-outline-variant text-on-surface placeholder:text-on-surface-muted focus:border-primary focus:ring-2 focus:ring-primary/20 font-body text-body-md tabular-nums outline-none"
          />
        </div>

        <div className="flex flex-col gap-1.5">
          <label htmlFor="prod-category" className="font-label text-label-lg text-on-surface-card">
            Category
          </label>
          <select
            id="prod-category"
            required
            value={category}
            onChange={(e) => onCategoryChange(e.target.value)}
            className="w-full px-3.5 py-2.5 rounded bg-surface border border-outline-variant text-on-surface focus:border-primary focus:ring-2 focus:ring-primary/20 font-body text-body-md outline-none"
          >
            {categories.length === 0 ? (
              <option value="">No active categories</option>
            ) : (
              categories.map((cat) => (
                <option key={cat.id} value={cat.id}>
                  {cat.name}
                </option>
              ))
            )}
          </select>
        </div>
      </div>

      <div className="flex flex-col gap-1.5">
        <label htmlFor="prod-desc" className="font-label text-label-lg text-on-surface-card">
          Description
        </label>
        <textarea
          id="prod-desc"
          rows={4}
          required
          value={description}
          onChange={(e) => onDescriptionChange(e.target.value)}
          placeholder="Describe key ingredients, preparation, and flavor notes..."
          className="w-full px-3.5 py-2.5 rounded bg-surface border border-outline-variant text-on-surface placeholder:text-on-surface-muted focus:border-primary focus:ring-2 focus:ring-primary/20 font-body text-body-md outline-none"
        />
      </div>

      {/* Availability Toggle */}
      <div className="flex items-center justify-between p-4 rounded-lg bg-surface border border-outline-variant">
        <div>
          <p className="font-label text-label-lg text-on-surface-card">Availability</p>
          <p className="font-body text-body-sm text-on-surface-muted">
            Show this dish as available on the customer menu.
          </p>
        </div>
        <label className="inline-flex items-center gap-2.5 cursor-pointer">
          <input
            id="prod-avail"
            type="checkbox"
            checked={isAvailable}
            onChange={(e) => onAvailableChange(e.target.checked)}
            className="rounded border-outline text-primary focus:ring-primary w-5 h-5"
          />
          <span className="font-label text-label-md text-primary">
            {isAvailable ? "Available" : "Sold Out"}
          </span>
        </label>
      </div>

      {/* Featured Toggle */}
      {onFeaturedChange && (
        <div className="flex items-center justify-between p-4 rounded-lg bg-surface border border-outline-variant">
          <div>
            <p className="font-label text-label-lg text-on-surface-card">Featured Dish</p>
            <p className="font-body text-body-sm text-on-surface-muted">
              Highlight this dish in the featured signature section on the homepage.
            </p>
          </div>
          <label className="inline-flex items-center gap-2.5 cursor-pointer">
            <input
              id="prod-featured"
              type="checkbox"
              checked={isFeatured}
              onChange={(e) => onFeaturedChange(e.target.checked)}
              className="rounded border-outline text-primary focus:ring-primary w-5 h-5"
            />
            <span className="font-label text-label-md text-primary">
              {isFeatured ? "Featured" : "Standard"}
            </span>
          </label>
        </div>
      )}
    </div>
  );
}
