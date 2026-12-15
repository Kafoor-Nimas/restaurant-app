import { TrackableOrderStatus } from "@/types/orderTracking";

interface OrderTrackingHeaderProps {
  orderReference: string;
  customerName: string;
  placedAt: string;
  currentStatus: TrackableOrderStatus;
}

const STATUS_BADGE_MAP: Record<
  TrackableOrderStatus,
  { badgeClass: string; icon: string }
> = {
  Pending: {
    badgeClass: "bg-[#FEF3C7] text-[#78350F] border border-[#C58A2A]",
    icon: "schedule",
  },
  Confirmed: {
    badgeClass:
      "bg-primary-container text-on-primary-container border border-primary/30",
    icon: "check_circle",
  },
  Preparing: {
    badgeClass: "bg-[#F3E8FF] text-[#4C1D95] border border-[#8064A2]",
    icon: "skillet",
  },
  "Out for Delivery": {
    badgeClass:
      "bg-primary-container text-on-primary-container border border-primary/30",
    icon: "local_shipping",
  },
  Delivered: {
    badgeClass:
      "bg-success-container text-on-success-container border border-success/30",
    icon: "package_2",
  },
  Cancelled: {
    badgeClass:
      "bg-danger-container text-on-danger-container border border-danger/30",
    icon: "cancel",
  },
};

export default function OrderTrackingHeader({
  orderReference,
  customerName,
  placedAt,
  currentStatus,
}: OrderTrackingHeaderProps) {
  const badge = STATUS_BADGE_MAP[currentStatus] ?? STATUS_BADGE_MAP.Pending;

  return (
    <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-outline-variant pb-6">
      <div className="flex flex-col gap-2">
        <span className="font-label text-label-md text-primary uppercase tracking-widest">
          GUEST ORDER TRACKING
        </span>
        <h1 className="font-display text-headline-lg-mobile lg:text-headline-lg text-on-surface tabular-nums">
          Order {orderReference}
        </h1>
        <p className="font-body text-body-md text-on-surface-muted tabular-nums">
          Placed by {customerName} · {placedAt}
        </p>
      </div>

      <span
        className={`inline-flex items-center gap-2 px-4 py-2 rounded-full font-label text-label-lg self-start sm:self-auto ${badge.badgeClass}`}
      >
        <span
          className="material-symbols-outlined text-title-md"
          aria-hidden="true"
        >
          {badge.icon}
        </span>
        <span>{currentStatus}</span>
      </span>
    </div>
  );
}
