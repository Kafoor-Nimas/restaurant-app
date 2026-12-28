"use client";

import { useState, useMemo, useEffect } from "react";
import { MenuDish } from "@/data/fullMenuData";
import MenuFilterBar from "./MenuFilterBar";
import MenuGrid from "./MenuGrid";
import DishModal from "./DishModal";

interface MenuCatalogProps {
  initialDishes: MenuDish[];
  categories: string[];
  defaultCategory?: string;
}

function resolveCategory(
  rawCategory: string | undefined,
  categories: string[],
): string {
  if (!rawCategory) return "All";
  const normalized = rawCategory.trim().toLowerCase();
  const match = categories.find((c) => c.trim().toLowerCase() === normalized);
  return match ?? "All";
}

export default function MenuCatalog({
  initialDishes,
  categories,
  defaultCategory = "All",
}: MenuCatalogProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState<string>(() =>
    resolveCategory(defaultCategory, categories),
  );
  const [prevDefault, setPrevDefault] = useState(defaultCategory);
  const [selectedDish, setSelectedDish] = useState<MenuDish | null>(null);

  // Sync when defaultCategory prop changes (no useEffect, ESLint-safe)
  if (defaultCategory !== prevDefault) {
    setPrevDefault(defaultCategory);
    setActiveCategory(resolveCategory(defaultCategory, categories));
  }

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [defaultCategory]);

  const filteredDishes = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    const activeNormalized = activeCategory.trim().toLowerCase();

    return initialDishes.filter((dish) => {
      const matchesCategory =
        activeNormalized === "all" ||
        dish.category.trim().toLowerCase() === activeNormalized;

      const matchesSearch =
        !query ||
        dish.name.toLowerCase().includes(query) ||
        dish.category.toLowerCase().includes(query) ||
        dish.shortDescription.toLowerCase().includes(query);

      return matchesCategory && matchesSearch;
    });
  }, [initialDishes, searchQuery, activeCategory]);

  const handleResetFilters = () => {
    setSearchQuery("");
    setActiveCategory("All");
  };

  return (
    <>
      <MenuFilterBar
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        activeCategory={activeCategory}
        onCategoryChange={setActiveCategory}
        resultsCount={filteredDishes.length}
        categories={categories}
      />
      <MenuGrid
        dishes={filteredDishes}
        onSelectDish={setSelectedDish}
        onResetFilters={handleResetFilters}
      />
      <DishModal dish={selectedDish} onClose={() => setSelectedDish(null)} />
    </>
  );
}
