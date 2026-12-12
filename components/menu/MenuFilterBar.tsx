import { MENU_CATEGORIES } from "@/data/fullMenuData";

interface MenuFilterBarProps {
  searchQuery: string;
  onSearchChange: (value: string) => void;
  activeCategory: string;
  onCategoryChange: (category: string) => void;
  resultsCount: number;
  categories?: string[];
}

export default function MenuFilterBar({
  searchQuery,
  onSearchChange,
  activeCategory,
  onCategoryChange,
  resultsCount,
  categories = [...MENU_CATEGORIES],
}: MenuFilterBarProps) {
  return (
    <section
      id="menu-catalog"
      className="bg-surface-card border-b border-outline-variant py-6"
    >
      <div className="max-w-[1600px] mx-auto px-6 flex flex-col gap-5">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          {/* Search Input */}
          <div className="relative w-full md:max-w-sm">
            <span
              className="material-symbols-outlined text-title-lg text-on-surface-muted absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            >
              search
            </span>
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              aria-label="Search dishes by name or category"
              placeholder="Search dishes or categories..."
              className="w-full pl-11 pr-4 py-2.5 rounded-lg bg-surface text-on-surface placeholder:text-on-surface-muted border border-outline-variant focus:border-primary focus:ring-2 focus:ring-primary/20 font-body text-body-md outline-none"
            />
          </div>

          {/* Results Count */}
          <p className="font-body text-body-sm text-on-surface-muted tabular-nums">
            Showing {resultsCount} {resultsCount === 1 ? "dish" : "dishes"}
          </p>
        </div>

        {/* Category Filter Chips */}
        <div
          role="tablist"
          aria-label="Filter menu by category"
          className="flex flex-wrap items-center gap-2.5"
        >
          {categories.map((category) => {
            const isSelected = activeCategory === category;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => onCategoryChange(category)}
                className={
                  isSelected
                    ? "px-4 py-2 rounded-full font-label text-label-lg bg-primary text-on-primary border border-transparent transition-colors duration-state-change"
                    : "px-4 py-2 rounded-full font-label text-label-lg bg-surface text-on-surface border border-outline-variant hover:border-primary transition-colors duration-state-change"
                }
              >
                {category}
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
