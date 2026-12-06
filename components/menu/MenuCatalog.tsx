"use client";

import { useState, useMemo } from "react";
import { FULL_MENU_DISHES, MenuCategory, MenuDish } from "@/data/fullMenuData";
import MenuFilterBar from "./MenuFilterBar";
import MenuGrid from "./MenuGrid";
import DishModal from "./DishModal";

export default function MenuCatalog() {
  const [searchQuery, setSearchQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState<MenuCategory>("All");
  const [selectedDish, setSelectedDish] = useState<MenuDish | null>(null);

  const filteredDishes = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    return FULL_MENU_DISHES.filter((dish) => {
      const matchesCategory =
        activeCategory === "All" || dish.category === activeCategory;

      const matchesSearch =
        !query ||
        dish.name.toLowerCase().includes(query) ||
        dish.category.toLowerCase().includes(query);

      return matchesCategory && matchesSearch;
    });
  }, [searchQuery, activeCategory]);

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