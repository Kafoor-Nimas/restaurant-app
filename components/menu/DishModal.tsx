"use client";

import { useEffect } from "react";
import Image from "next/image";
import { MenuDish } from "@/data/fullMenuData";

interface DishModalProps {
  dish: MenuDish | null;
  onClose: () => void;
}

export default function DishModal({ dish, onClose }: DishModalProps) {
  useEffect(() => {
    if (!dish) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [dish, onClose]);

  if (!dish) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-dish-title"
    >
      <div onClick={onClose} className="fixed inset-0 bg-on-surface/50" />
      <div className="relative z-10 w-full max-w-lg bg-surface-card text-on-surface-card rounded-xl overflow-hidden shadow-xl border border-outline-variant">
        <div className="relative aspect-[16/10] w-full bg-surface-muted">
          <Image
            src={dish.image}
            alt={dish.name}
            fill
            sizes="(max-width: 512px) 100vw, 512px"
            className="object-cover"
          />
          <button
            onClick={onClose}
            type="button"
            aria-label="Close dish details"
            className="absolute top-3 right-3 z-10 w-9 h-9 rounded-full bg-surface-card text-on-surface-card flex items-center justify-center shadow-sm hover:bg-surface-muted"
          >
            <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
              close
            </span>
          </button>
        </div>

        <div className="p-6 flex flex-col gap-3">
          <div className="flex items-start justify-between gap-4">
            <div>
              <div className="flex items-center gap-2">
                <span className="font-label text-label-md text-on-surface-muted uppercase tracking-wider">
                  {dish.category}
                </span>
                <span
                  className={
                    dish.available
                      ? "px-2.5 py-0.5 rounded-full font-label text-label-md bg-success-container text-on-success-container"
                      : "px-2.5 py-0.5 rounded-full font-label text-label-md bg-danger-container text-on-danger-container"
                  }
                >
                  {dish.available ? "Available" : "Sold Out"}
                </span>
              </div>
              <h3
                id="modal-dish-title"
                className="font-headline text-headline-md text-on-surface-card mt-1"
              >
                {dish.name}
              </h3>
            </div>
            <span className="font-title text-title-lg text-primary tabular-nums">
              {dish.price}
            </span>
          </div>

          <p className="font-body text-body-md text-on-surface-muted">
            {dish.fullDescription}
          </p>

          <div className="pt-3 flex justify-end">
            <button
              onClick={onClose}
              type="button"
              className="px-5 py-2.5 rounded bg-primary text-on-primary font-label text-label-lg hover:bg-primary-hover transition-colors"
            >
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}