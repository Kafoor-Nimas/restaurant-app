import { OrderStatus } from "@/types/orderConfirmation";

interface OrderReferenceCardProps {
  orderReference: string;
  placedAt: string;
  status: OrderStatus;
}

const STATUS_STYLES: Record<
  OrderStatus,
  { badgeClass: string; icon: string }
> = {
  Pending: {
    badgeClass: "bg-[#FEF3C7] text-[#78350F] border border-[#C58A2A]",
    icon: "schedule",
  },
  Confirmed: {
    badgeClass: "bg-primary-container text-on-primary-container border border-primary/30",
    icon: "check_circle",
  },
  Preparing: {
    badgeClass: "bg-accent-soft text-on-accent border border-accent",
    icon: "skillet",
  },
  "Out for Delivery": {
    badgeClass: "bg-primary-container text-on-primary-container border border-primary/30",
    icon: "local_shipping",
  },
  Delivered: {
    badgeClass: "bg-success-container text-on-success-container border border-success/30",
    icon: "task_alt",
  },
  Cancelled: {
    badgeClass: "bg-danger-container text-on-danger-container border border-danger/30",
    icon: "cancel",
  },
};

export default function OrderReferenceCard({
  orderReference,
  placedAt,
  status,
}: OrderReferenceCardProps) {
  const currentStyle = STATUS_STYLES[status] ?? STATUS_STYLES.Pending;

  return (
    <section className="rounded-xl bg-surface border border-outline-variant p-5 flex flex-wrap items-center justify-between gap-4">
      <div className="flex flex-col gap-1">
        <span className="font-label text-label-md text-on-surface-muted uppercase tracking-wider">
          Order Reference
        </span>
        <span className="font-headline text-headline-sm text-on-surface tabular-nums">
          {orderReference}
        </span>
        <span className="font-body text-body-sm text-on-surface-muted tabular-nums">
          Placed on {placedAt}
        </span>
      </div>

      <div className="flex flex-col items-start sm:items-end gap-1">
        <span className="font-label text-label-md text-on-surface-muted uppercase tracking-wider">
          Current Status
        </span>
        <span
          className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full font-label text-label-lg ${currentStyle.badgeClass}`}
        >
          <span
            className="material-symbols-outlined text-title-md"
            aria-hidden="true"
          >
            {currentStyle.icon}
          </span>
          <span>{status}</span>
        </span>
      </div>
    </section>
  );
}
