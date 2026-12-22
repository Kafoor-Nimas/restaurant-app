interface OrderSummaryCardsProps {
  totalOrders: number;
  activeOrders: number;
  completedOrders: number;
}

export default function OrderSummaryCards({
  totalOrders,
  activeOrders,
  completedOrders,
}: OrderSummaryCardsProps) {
  return (
    <section
      aria-label="Order summary"
      className="grid grid-cols-1 sm:grid-cols-3 gap-5"
    >
      <article className="bg-surface-card rounded-xl border border-outline-variant p-5 shadow-sm flex items-center justify-between gap-4">
        <div className="flex flex-col gap-1">
          <span className="font-label text-label-md text-on-surface-muted uppercase tracking-wider">
            Total Orders
          </span>
          <span className="font-headline text-headline-lg text-on-surface-card tabular-nums">
            {totalOrders}
          </span>
        </div>
        <div className="w-12 h-12 rounded-xl bg-primary-container text-on-primary-container flex items-center justify-center shrink-0">
          <span
            className="material-symbols-outlined text-headline-sm"
            aria-hidden="true"
          >
            receipt_long
          </span>
        </div>
      </article>

      <article className="bg-surface-card rounded-xl border border-outline-variant p-5 shadow-sm flex items-center justify-between gap-4">
        <div className="flex flex-col gap-1">
          <span className="font-label text-label-md text-on-surface-muted uppercase tracking-wider">
            Active Orders
          </span>
          <span className="font-headline text-headline-lg text-primary tabular-nums">
            {activeOrders}
          </span>
        </div>
        <div className="w-12 h-12 rounded-xl bg-primary-container text-on-primary-container flex items-center justify-center shrink-0">
          <span
            className="material-symbols-outlined text-headline-sm"
            aria-hidden="true"
          >
            local_shipping
          </span>
        </div>
      </article>

      <article className="bg-surface-card rounded-xl border border-outline-variant p-5 shadow-sm flex items-center justify-between gap-4">
        <div className="flex flex-col gap-1">
          <span className="font-label text-label-md text-on-surface-muted uppercase tracking-wider">
            Completed Orders
          </span>
          <span className="font-headline text-headline-lg text-on-surface-card tabular-nums">
            {completedOrders}
          </span>
        </div>
        <div className="w-12 h-12 rounded-xl bg-success-container text-on-success-container flex items-center justify-center shrink-0">
          <span
            className="material-symbols-outlined text-headline-sm"
            aria-hidden="true"
          >
            check_circle
          </span>
        </div>
      </article>
    </section>
  );
}
