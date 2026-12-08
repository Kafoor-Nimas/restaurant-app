"use client";

import { useEffect } from "react";
import { AdminProduct } from "@/data/adminProductsData";

interface DeleteProductModalProps {
  product: AdminProduct | null;
  onCancel: () => void;
  onConfirm: () => void;
}

export default function DeleteProductModal({
  product,
  onCancel,
  onConfirm,
}: DeleteProductModalProps) {
  useEffect(() => {
    if (!product) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onCancel();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [product, onCancel]);

  if (!product) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="delete-modal-title"
    >
      <div onClick={onCancel} className="fixed inset-0 bg-on-surface/50" />
      <div className="relative z-10 w-full max-w-md bg-surface-card text-on-surface-card rounded-xl p-6 shadow-xl border border-outline-variant flex flex-col gap-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-danger-container text-on-danger-container flex items-center justify-center shrink-0">
            <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
              warning
            </span>
          </div>
          <h2 id="delete-modal-title" className="font-headline text-headline-sm text-on-surface-card">
            Delete Product
          </h2>
        </div>

        <p className="font-body text-body-md text-on-surface-muted">
          Are you sure you want to remove{" "}
          <strong className="text-on-surface-card">{product.name}</strong> from the menu? This
          action cannot be undone.
        </p>

        <div className="flex items-center justify-end gap-3 pt-2">
          <button
            type="button"
            onClick={onCancel}
            className="px-4 py-2 rounded border border-outline-variant text-on-surface font-label text-label-lg hover:bg-surface-muted"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={onConfirm}
            className="px-4 py-2 rounded bg-danger text-on-danger font-label text-label-lg hover:opacity-90"
          >
            Delete Product
          </button>
        </div>
      </div>
    </div>
  );
}