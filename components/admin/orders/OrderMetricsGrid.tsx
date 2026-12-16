interface OrderMetricsGridProps {
  totalOrders: number;
  pendingOrders: number;
  confirmedOrders: number;
  completedOrders: number;
}

export default function OrderMetricsGrid({
  totalOrders,
  pendingOrders,
  confirmedOrders,
  completedOrders,
}: OrderMetricsGridProps) {
  return (
    <section
      aria-label="Order metrics"
      className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5"
    >
      <article className="bg-surface-card text-on-surface-card rounded-xl border border-outline-variant p-5 shadow-sm flex items-start justify-between gap-3">
        <div className="flex flex-col gap-1">
          <span className="font-label text-label-md text-on-surface-muted uppercase tracking-wider">
            Total Orders
          </span>
          <span className="font-headline text-headline-lg text-on-surface-card tabular-nums">
            {totalOrders}
          </span>
          <span className="font-body text-body-sm text-on-surface-muted">
            All recorded orders
          </span>
        </div>
        <div className="w-10 h-10 rounded-lg bg-primary-container text-on-primary-container flex items-center justify-center shrink-0">
          <span
            className="material-symbols-outlined text-title-lg"
            aria-hidden="true"
          >
            receipt_long
          </span>
        </div>
      </article>

      <article className="bg-surface-card text-on-surface-card rounded-xl border border-outline-variant p-5 shadow-sm flex items-start justify-between gap-3">
        <div className="flex flex-col gap-1">
          <span className="font-label text-label-md text-on-surface-muted uppercase tracking-wider">
            Pending Orders
          </span>
          <span className="font-headline text-headline-lg text-on-surface-card tabular-nums">
            {pendingOrders}
          </span>
          <span className="font-body text-body-sm text-on-surface-muted">
            Waiting for confirmation
          </span>
        </div>
        <div className="w-10 h-10 rounded-lg bg-[#FEF3C7] text-[#78350F] flex items-center justify-center shrink-0">
          <span
            className="material-symbols-outlined text-title-lg"
            aria-hidden="true"
          >
            schedule
          </span>
        </div>
      </article>

      <article className="bg-surface-card text-on-surface-card rounded-xl border border-outline-variant p-5 shadow-sm flex items-start justify-between gap-3">
        <div className="flex flex-col gap-1">
          <span className="font-label text-label-md text-on-surface-muted uppercase tracking-wider">
            Confirmed Orders
          </span>
          <span className="font-headline text-headline-lg text-on-surface-card tabular-nums">
            {confirmedOrders}
          </span>
          <span className="font-body text-body-sm text-on-surface-muted">
            Accepted by restaurant
          </span>
        </div>
        <div className="w-10 h-10 rounded-lg bg-[#E0F2FE] text-[#0C4A6E] flex items-center justify-center shrink-0">
          <span
            className="material-symbols-outlined text-title-lg"
            aria-hidden="true"
          >
            thumb_up
          </span>
        </div>
      </article>

      <article className="bg-surface-card text-on-surface-card rounded-xl border border-outline-variant p-5 shadow-sm flex items-start justify-between gap-3">
        <div className="flex flex-col gap-1">
          <span className="font-label text-label-md text-on-surface-muted uppercase tracking-wider">
            Completed Orders
          </span>
          <span className="font-headline text-headline-lg text-primary tabular-nums">
            {completedOrders}
          </span>
          <span className="font-body text-body-sm text-on-surface-muted">
            Successfully delivered
          </span>
        </div>
        <div className="w-10 h-10 rounded-lg bg-success-container text-on-success-container flex items-center justify-center shrink-0">
          <span
            className="material-symbols-outlined text-title-lg"
            aria-hidden="true"
          >
            check_circle
          </span>
        </div>
      </article>
    </section>
  );
}
