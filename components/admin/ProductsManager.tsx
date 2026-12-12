"use client";

import { useState, useMemo, useOptimistic, startTransition } from "react";
import { useRouter } from "next/navigation";
import { AdminProduct } from "@/data/adminProductsData";
import ProductFilterBar from "./ProductFilterBar";
import ProductsTable from "./ProductsTable";
import DeleteProductModal from "./DeleteProductModal";

interface ProductsManagerProps {
  initialProducts: AdminProduct[];
  categoryNames: string[];
}

type OptimisticAction =
  | { type: "toggle"; id: string; availability: AdminProduct["availability"] }
  | { type: "delete"; id: string };

export default function ProductsManager({
  initialProducts,
  categoryNames,
}: ProductsManagerProps) {
  const router = useRouter();
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [productToDelete, setProductToDelete] = useState<AdminProduct | null>(
    null,
  );
  const [errorMessage, setErrorMessage] = useState("");

  const [optimisticProducts, applyOptimistic] = useOptimistic(
    initialProducts,
    (state: AdminProduct[], action: OptimisticAction) => {
      if (action.type === "toggle") {
        return state.map((item) =>
          item.id === action.id
            ? { ...item, availability: action.availability }
            : item,
        );
      }
      if (action.type === "delete") {
        return state.filter((item) => item.id !== action.id);
      }
      return state;
    },
  );

  const filteredProducts = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return optimisticProducts.filter((product) => {
      const matchesQuery =
        !query ||
        product.name.toLowerCase().includes(query) ||
        product.category.toLowerCase().includes(query);
      const matchesCategory =
        selectedCategory === "All" || product.category === selectedCategory;
      return matchesQuery && matchesCategory;
    });
  }, [optimisticProducts, searchQuery, selectedCategory]);

  const handleToggleAvailability = async (id: string) => {
    setErrorMessage("");
    const target = optimisticProducts.find((item) => item.id === id);
    if (!target) return;

    const nextAvailable = target.availability !== "Available";
    const nextLabel: AdminProduct["availability"] = nextAvailable
      ? "Available"
      : "Sold Out";

    startTransition(() => {
      applyOptimistic({ type: "toggle", id, availability: nextLabel });
    });

    try {
      const res = await fetch(`/api/products/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ isAvailable: nextAvailable }),
      });

      if (!res.ok) {
        const data = await res.json();
        setErrorMessage(data.error || "Failed to update availability.");
      }

      router.refresh();
    } catch {
      setErrorMessage("Network error while updating product.");
      router.refresh();
    }
  };

  const handleConfirmDelete = async () => {
    if (!productToDelete) return;
    setErrorMessage("");
    const targetId = productToDelete.id;
    setProductToDelete(null);

    startTransition(() => {
      applyOptimistic({ type: "delete", id: targetId });
    });

    try {
      const res = await fetch(`/api/products/${targetId}`, {
        method: "DELETE",
      });

      const data = await res.json();
      if (!res.ok) {
        setErrorMessage(data.error || "Failed to delete product.");
      }

      router.refresh();
    } catch {
      setErrorMessage("Network error while deleting product.");
      router.refresh();
    }
  };

  return (
    <>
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

      <ProductFilterBar
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        selectedCategory={selectedCategory}
        onCategoryChange={setSelectedCategory}
        categories={categoryNames}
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
