"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { POPULAR_DISHES, Dish } from "@/data/menuData";
import DishModal from "./DishModal";

interface PopularMenuProps {
  dishes?: Dish[];
}

export default function PopularMenu({
  dishes = POPULAR_DISHES,
}: PopularMenuProps) {
  const [selectedDish, setSelectedDish] = useState<Dish | null>(null);

  return (
    <section id="popular-menu" className="bg-surface py-16 lg:py-24">
      <div className="max-w-[1600px] mx-auto px-6 flex flex-col gap-10">
        <div className="text-center max-w-2xl mx-auto flex flex-col gap-3">
          <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-on-surface">
            Our Customer Favorites
          </h2>
          <p className="font-body text-body-md text-on-surface-muted">
            Taste the dishes everyone loves.
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
          {dishes.map((dish) => (
            <article
              key={dish.id}
              className="group bg-surface-card text-on-surface-card rounded-lg border border-outline-variant shadow-sm overflow-hidden flex flex-col h-full transition-transform duration-card-hover ease-card-hover hover:-translate-y-1"
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-surface-muted">
                <Image
                  src={dish.image}
                  alt={dish.modalTitle}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  className="object-cover transition-transform duration-card-hover ease-card-hover group-hover:scale-105"
                />
                {dish.available && (
                  <span className="absolute top-3 right-3 px-2.5 py-1 rounded-full bg-success-container text-on-success-container">
                    <span className="font-label text-label-md">Available</span>
                  </span>
                )}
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
                  <h3 className="font-title text-title-lg text-on-surface-card">
                    {dish.title}
                  </h3>
                </header>

                <p className="font-body text-body-sm text-on-surface-muted flex-1 line-clamp-3 sm:line-clamp-none">
  {dish.shortDescription}
</p>


                <footer className="pt-2">
                  <button
                    type="button"
                    onClick={() => setSelectedDish(dish)}
                    className="w-full inline-flex items-center justify-center px-4 py-2.5 rounded border border-primary text-primary hover:bg-primary hover:text-on-primary transition-colors duration-state-change ease-state-change"
                  >
                    <span className="font-label text-label-lg">
                      View Details
                    </span>
                  </button>
                </footer>
              </div>
            </article>
          ))}
        </div>

        <div className="flex justify-center pt-2">
          <Link
            href="/menu"
            className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded bg-primary text-on-primary hover:bg-primary-hover transition-colors duration-state-change ease-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2"
          >
            <span
              className="material-symbols-outlined text-title-lg"
              aria-hidden="true"
            >
              restaurant_menu
            </span>
            <span className="font-label text-label-lg">Explore Full Menu</span>
          </Link>
        </div>
      </div>

      <DishModal dish={selectedDish} onClose={() => setSelectedDish(null)} />
    </section>
  );
}
