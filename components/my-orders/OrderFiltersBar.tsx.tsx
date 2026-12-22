import { OrderFilterTab, OrderSortOption } from "@/types/myOrders";

interface OrderFiltersBarProps {
  activeTab: OrderFilterTab;
  searchQuery: string;
  sortOrder: OrderSortOption;
  onTabChange: (tab: OrderFilterTab) => void;
  onSearchChange: (value: string) => void;
  onSortChange: (value: OrderSortOption) => void;
}

const TABS: { label: string; value: OrderFilterTab }[] = [
  { label: "All Orders", value: "All" },
  { label: "Active", value: "Active" },
  { label: "Delivered", value: "Delivered" },
  { label: "Cancelled", value: "Cancelled" },
];

export default function OrderFiltersBar({
  activeTab,
  searchQuery,
  sortOrder,
  onTabChange,
  onSearchChange,
  onSortChange,
}: OrderFiltersBarProps) {
  return (
    <section
      aria-label="Order filters"
      className="bg-surface-card rounded-xl border border-outline-variant p-4 shadow-sm flex flex-col lg:flex-row lg:items-center justify-between gap-4"
    >
      <div
        className="flex items-center gap-2 overflow-x-auto pb-1 lg:pb-0"
        role="tablist"
        aria-label="Filter orders by status"
      >
        {TABS.map((tab) => {
          const isActive = activeTab === tab.value;
          return (
            <button
              key={tab.value}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => onTabChange(tab.value)}
              className={
                isActive
                  ? "px-4 py-2 rounded-full bg-primary text-on-primary font-label text-label-md whitespace-nowrap transition-colors"
                  : "px-4 py-2 rounded-full bg-surface text-on-surface border border-outline-variant hover:border-primary font-label text-label-md whitespace-nowrap transition-colors"
              }
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
        <div className="relative flex-1 sm:w-64">
          <span
            className="material-symbols-outlined text-title-md text-on-surface-muted absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
            aria-hidden="true"
          >
            search
          </span>
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            aria-label="Search by order number"
            placeholder="Search by order number"
            className="w-full min-h-[44px] pl-10 pr-4 py-2 rounded-lg bg-surface border border-outline-variant text-on-surface placeholder:text-on-surface-muted font-body text-body-sm focus:border-primary focus:ring-2 focus:ring-primary/20"
          />
        </div>

        <select
          aria-label="Sort orders"
          value={sortOrder}
          onChange={(e) => onSortChange(e.target.value as OrderSortOption)}
          className="min-h-[44px] px-3.5 py-2 rounded-lg bg-surface border border-outline-variant text-on-surface font-body text-body-sm focus:border-primary focus:ring-2 focus:ring-primary/20"
        >
          <option value="newest">Newest First</option>
          <option value="oldest">Oldest First</option>
        </select>
      </div>
    </section>
  );
}
