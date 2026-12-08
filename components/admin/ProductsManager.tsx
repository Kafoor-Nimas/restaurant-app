"use client";

import { useState, useMemo } from "react";
import {
  INITIAL_ADMIN_PRODUCTS,
  AdminProduct,
  ProductCategory,
} from "@/data/adminProductsData";
import ProductFilterBar from "./ProductFilterBar";
import ProductsTable from "./ProductsTable";
import DeleteProductModal from "./DeleteProductModal";

export default function ProductsManager() {
  const [products, setProducts] = useState<AdminProduct[]>(INITIAL_ADMIN_PRODUCTS);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<"All" | ProductCategory>("All");
  const [productToDelete, setProductToDelete] = useState<AdminProduct | null>(null);

  const filteredProducts = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return products.filter((product) => {
      const matchesQuery =
        !query ||
        product.name.toLowerCase().includes(query) ||
        product.category.toLowerCase().includes(query);
      const matchesCategory =
        selectedCategory === "All" || product.category === selectedCategory;
      return matchesQuery && matchesCategory;
    });
  }, [products, searchQuery, selectedCategory]);

  const handleToggleAvailability = (id: string) => {
    setProducts((prev) =>
      prev.map((item) =>
        item.id === id
          ? {
              ...item,
              availability: item.availability === "Available" ? "Sold Out" : "Available",
            }
          : item
      )
    );
  };

  const handleConfirmDelete = () => {
    if (!productToDelete) return;
    setProducts((prev) => prev.filter((item) => item.id !== productToDelete.id));
    setProductToDelete(null);
  };

  return (
    <>
      <ProductFilterBar
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        selectedCategory={selectedCategory}
        onCategoryChange={setSelectedCategory}
      />

      <ProductsTable
        products={filteredProducts}
        onToggleAvailability={handleToggleAvailability}
        onRequestDelete={setProductToDelete}
      />

      <DeleteProductModal
        product={productToDelete}
        onCancel={() => setProductToDelete(null)}
        onConfirm={handleConfirmDelete}
      />
    </>
  );
}