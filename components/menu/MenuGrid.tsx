import Image from "next/image";
import { MenuDish } from "@/data/fullMenuData";

interface MenuGridProps {
  dishes: MenuDish[];
  onSelectDish: (dish: MenuDish) => void;
  onResetFilters: () => void;
}

export default function MenuGrid({
  dishes,
  onSelectDish,
  onResetFilters,
}: MenuGridProps) {
  return (
    <section className="bg-surface py-12 lg:py-16">
      <div className="max-w-[1600px] mx-auto px-6">
        {dishes.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
            {dishes.map((dish) => (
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

                  <p className="font-body text-body-sm text-on-surface-muted flex-1">
                    {dish.shortDescription}
                  </p>

                  <footer className="pt-2">
                    <button
                      type="button"
                      onClick={() => onSelectDish(dish)}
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
