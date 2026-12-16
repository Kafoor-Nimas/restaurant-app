import { AdminOrderStatus, ALL_ORDER_STATUSES } from "@/types/adminOrders";

interface OrdersFilterBarProps {
  searchQuery: string;
  selectedStatus: AdminOrderStatus | "All";
  selectedDate: string;
  onSearchChange: (value: string) => void;
  onStatusChange: (value: AdminOrderStatus | "All") => void;
  onDateChange: (value: string) => void;
  onClearFilters: () => void;
}

export default function OrdersFilterBar({
  searchQuery,
  selectedStatus,
  selectedDate,
  onSearchChange,
  onStatusChange,
  onDateChange,
  onClearFilters,
}: OrdersFilterBarProps) {
  return (
    <section
      aria-label="Filter orders"
      className="bg-surface-card rounded-xl border border-outline-variant p-4 sm:p-5 shadow-sm flex flex-col lg:flex-row lg:items-center gap-3"
    >
      <div className="relative flex-1">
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
          aria-label="Search by order ID or customer name"
          placeholder="Search by order ID or customer name..."
          className="w-full min-h-[44px] pl-10 pr-4 py-2 rounded-lg bg-surface border border-outline-variant text-on-surface placeholder:text-on-surface-muted font-body text-body-sm focus:border-primary focus:ring-2 focus:ring-primary/20"
        />
      </div>

      <div className="flex flex-wrap items-center gap-3">
        <select
          value={selectedStatus}
          onChange={(e) =>
            onStatusChange(e.target.value as AdminOrderStatus | "All")
          }
          aria-label="Filter by order status"
          className="min-h-[44px] px-3.5 py-2 rounded-lg bg-surface border border-outline-variant text-on-surface font-body text-body-sm focus:border-primary focus:ring-2 focus:ring-primary/20"
        >
          <option value="All">All Statuses</option>
          {ALL_ORDER_STATUSES.map((status) => (
            <option key={status} value={status}>
              {status}
            </option>
          ))}
        </select>

        <input
          type="date"
          value={selectedDate}
          onChange={(e) => onDateChange(e.target.value)}
          aria-label="Filter by order date"
          className="min-h-[44px] px-3.5 py-2 rounded-lg bg-surface border border-outline-variant text-on-surface font-body text-body-sm focus:border-primary focus:ring-2 focus:ring-primary/20"
        />

        <button
          type="button"
          onClick={onClearFilters}
          className="min-h-[44px] px-4 py-2 rounded-lg border border-outline-variant text-on-surface-muted hover:border-primary hover:text-primary font-label text-label-md transition-colors"
        >
          Clear Filters
        </button>
      </div>
    </section>
  );
}
