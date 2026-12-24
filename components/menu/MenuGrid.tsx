"use client";

import { useState } from "react";
import Image from "next/image";
import { MenuDish } from "@/data/fullMenuData";
import { useCart } from "@/context/CartContext";

interface MenuGridProps {
  dishes: MenuDish[];
  onSelectDish: (dish: MenuDish) => void;
  onResetFilters: () => void;
}

function parseDishPrice(dish: MenuDish): number {
  if (typeof dish.numericPrice === "number") return dish.numericPrice;
  const cleaned = dish.price.replace(/[^0-9.]/g, "");
  return parseFloat(cleaned) || 0;
}

export default function MenuGrid({
  dishes,
  onSelectDish,
  onResetFilters,
}: MenuGridProps) {
  const { addItem } = useCart();
  const [quantities, setQuantities] = useState<Record<string, number>>({});
  const [addedIds, setAddedIds] = useState<Record<string, boolean>>({});

  const getQty = (id: string) => quantities[id] ?? 1;

  const stepQty = (id: string, delta: number) => {
    setQuantities((prev) => ({
      ...prev,
      [id]: Math.max(1, (prev[id] ?? 1) + delta),
    }));
  };

  const handleAddToCart = (dish: MenuDish) => {
    if (!dish.available) return;
    const qty = getQty(dish.id);

    addItem(
      {
        id: dish.id,
        name: dish.name,
        description: dish.shortDescription,
        price: parseDishPrice(dish),
        image: dish.image,
      },
      qty,
    );

    setQuantities((prev) => ({ ...prev, [dish.id]: 1 }));
    setAddedIds((prev) => ({ ...prev, [dish.id]: true }));
    setTimeout(() => {
      setAddedIds((prev) => ({ ...prev, [dish.id]: false }));
    }, 1200);
  };

  return (
    <section className="bg-surface py-12 lg:py-16">
      <div className="max-w-[1600px] mx-auto px-6">
        {dishes.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
            {dishes.map((dish) => {
              const qty = getQty(dish.id);
              const isAdded = Boolean(addedIds[dish.id]);

              return (
                <article
                  key={dish.id}
                  className="group bg-surface-card text-on-surface-card rounded-lg border border-outline-variant shadow-sm overflow-hidden flex flex-col h-full transition-transform duration-card-hover ease-card-hover hover:-translate-y-1"
                >
                  <div className="relative aspect-[4/3] w-full overflow-hidden bg-surface-muted">
                    <Image
                      src={dish.image}
                      alt={dish.alt}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                      className="object-cover transition-transform duration-card-hover ease-card-hover group-hover:scale-105"
                    />
                    <span
                      className={
                        dish.available
                          ? "absolute top-3 right-3 z-10 px-2.5 py-1 rounded-full bg-success-container text-on-success-container"
                          : "absolute top-3 right-3 z-10 px-2.5 py-1 rounded-full bg-danger-container text-on-danger-container"
                      }
                    >
                      <span className="font-label text-label-md">
                        {dish.available ? "Available" : "Sold Out"}
                      </span>
                    </span>
                  </div>

                  <div className="p-5 flex flex-col flex-1 gap-3">
                    <header className="flex flex-col gap-1">
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-label text-label-md text-on-surface-muted uppercase tracking-wider">
                          {dish.category}
                        </span>
                        <span className="font-title text-title-md text-primary tabular-nums">
                          {dish.price}
                        </span>
                      </div>
                      <h2 className="font-title text-title-lg text-on-surface-card">
                        {dish.name}
                      </h2>
                    </header>

                    <p className="font-body text-body-sm text-on-surface-muted flex-1 ">
                      {dish.shortDescription}
                    </p>

                    <footer className="pt-2 flex flex-col gap-2">
                      {/* Quantity Stepper + Add to Cart */}
                      <div className="flex items-center gap-2">
                        <div className="inline-flex items-center border border-outline-variant rounded bg-surface h-11 shrink-0">
                          <button
                            type="button"
                            aria-label="Decrease quantity"
                            disabled={!dish.available || qty <= 1}
                            onClick={() => stepQty(dish.id, -1)}
                            className="w-9 h-full flex items-center justify-center text-on-surface hover:text-primary disabled:opacity-40 transition-colors"
                          >
                            <span
                              className="material-symbols-outlined text-title-md"
                              aria-hidden="true"
                            >
                              remove
                            </span>
                          </button>
                          <span className="w-7 text-center font-label text-label-lg text-on-surface tabular-nums">
                            {qty}
                          </span>
                          <button
                            type="button"
                            aria-label="Increase quantity"
                            disabled={!dish.available}
                            onClick={() => stepQty(dish.id, 1)}
                            className="w-9 h-full flex items-center justify-center text-on-surface hover:text-primary disabled:opacity-40 transition-colors"
                          >
                            <span
                              className="material-symbols-outlined text-title-md"
                              aria-hidden="true"
                            >
                              add
                            </span>
                          </button>
                        </div>

                        <button
                          type="button"
                          disabled={!dish.available}
                          onClick={() => handleAddToCart(dish)}
                          className="flex-1 h-11 inline-flex items-center justify-center gap-1.5 px-3 rounded bg-primary text-on-primary hover:bg-primary-hover disabled:opacity-50 transition-colors duration-state-change"
                        >
                          <span
                            className="material-symbols-outlined text-title-md"
                            aria-hidden="true"
                          >
                            {isAdded ? "check" : "add_shopping_cart"}
                          </span>
                          <span className="font-label text-label-lg">
                            {isAdded ? "Added" : "Add to Cart"}
                          </span>
                        </button>
                      </div>

                      {/* View Details */}
                      <button
                        type="button"
                        onClick={() => onSelectDish(dish)}
                        className="w-full inline-flex items-center justify-center px-4 py-2 rounded border border-outline-variant text-on-surface-muted hover:border-primary hover:text-primary transition-colors duration-state-change"
                      >
                        <span className="font-label text-label-md">
                          View Details
                        </span>
                      </button>
                    </footer>
                  </div>
                </article>
              );
            })}
          </div>
        ) : (
          <div className="py-16 text-center flex flex-col items-center gap-4">
            <div className="w-14 h-14 rounded-full bg-surface-muted text-on-surface-muted flex items-center justify-center">
              <span
                className="material-symbols-outlined text-headline-md"
                aria-hidden="true"
              >
                search_off
              </span>
            </div>
            <p className="font-body text-body-lg text-on-surface-muted">
              No food items found. Try another category or search.
            </p>
            <button
              type="button"
              onClick={onResetFilters}
              className="px-5 py-2.5 rounded border border-primary text-primary font-label text-label-lg hover:bg-primary hover:text-on-primary transition-colors"
            >
              Reset Filters
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
