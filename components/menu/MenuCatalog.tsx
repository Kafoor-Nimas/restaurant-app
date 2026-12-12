"use client";

import { useState, useMemo } from "react";
import { MenuDish } from "@/data/fullMenuData";
import MenuFilterBar from "./MenuFilterBar";
import MenuGrid from "./MenuGrid";
import DishModal from "./DishModal";

interface MenuCatalogProps {
  initialDishes: MenuDish[];
  categories: string[];
  defaultCategory?: string;
}

export default function MenuCatalog({
  initialDishes,
  categories,
  defaultCategory = "All",
}: MenuCatalogProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState<string>(
    categories.includes(defaultCategory) ? defaultCategory : "All",
  );
  const [selectedDish, setSelectedDish] = useState<MenuDish | null>(null);

  const filteredDishes = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    return initialDishes.filter((dish) => {
      const matchesCategory =
        activeCategory === "All" || dish.category === activeCategory;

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
