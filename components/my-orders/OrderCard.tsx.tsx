import Image from "next/image";
import Link from "next/link";
import { CustomerOrderRecord, CustomerOrderStatus } from "@/types/myOrders";
import { formatCurrency } from "@/lib/currency";
import OrderProgressTracker from "./OrderProgressTracker.tsx";

interface OrderCardProps {
  order: CustomerOrderRecord;
  showTracker?: boolean;
  onReorder?: (order: CustomerOrderRecord) => void;
}

const STATUS_BADGE_MAP: Record<
  CustomerOrderStatus,
  { className: string; icon: string }
> = {
  Pending: {
    className: "bg-surface-muted text-on-surface",
    icon: "schedule",
  },
  Confirmed: {
    className: "bg-primary-container text-on-primary-container",
    icon: "check_circle",
  },
  Preparing: {
    className: "bg-[#FFEDD5] text-[#7C2D12]",
    icon: "skillet",
  },
  "Out for Delivery": {
    className: "bg-accent-soft text-on-accent",
    icon: "local_shipping",
  },
  Delivered: {
    className: "bg-[#DCFCE7] text-[#166534]",
    icon: "package_2",
  },
  Cancelled: {
    className: "bg-[#FEE2E2] text-[#B91C1C]",
    icon: "cancel",
  },
};

export default function OrderCard({
  order,
  showTracker = false,
  onReorder,
}: OrderCardProps) {
  const badge = STATUS_BADGE_MAP[order.status];
  const isActive =
    order.status !== "Delivered" && order.status !== "Cancelled";

  return (
    <article className="bg-surface-card rounded-xl border border-outline-variant p-6 shadow-sm flex flex-col gap-5">
      {/* Card Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-outline-variant">
        <div className="flex flex-col gap-0.5">
          <span className="font-title text-title-lg text-on-surface-card tabular-nums">
            Order #{order.orderNumber}
          </span>
          <span className="font-body text-body-sm text-on-surface-muted tabular-nums">
            {order.placedAt}
          </span>
        </div>

        <span
          className={`${badge.className} inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full font-label text-label-md self-start sm:self-auto`}
        >
          <span
            className="material-symbols-outlined text-title-md"
            aria-hidden="true"
          >
            {badge.icon}
          </span>
          <span>{order.status}</span>
        </span>
      </div>

      {/* Food Items Preview */}
      <div className="flex flex-col gap-3">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {order.items.map((item) => (
            <div
              key={item.id}
              className="flex items-center gap-3.5 bg-surface rounded-lg p-3 border border-outline-variant"
            >
              <div className="relative w-16 h-16 rounded-lg overflow-hidden bg-surface-muted shrink-0">
                <Image
                  src={item.image}
                  alt={item.name}
                  fill
                  sizes="64px"
                  className="object-cover"
                />
              </div>
              <div className="flex-1 min-w-0">
                <p className="font-title text-title-md text-on-surface truncate">
                  {item.name}
                </p>
                <p className="font-body text-body-sm text-on-surface-muted tabular-nums">
                  Qty: {item.quantity}
                </p>
              </div>
              <span className="font-title text-title-md text-primary tabular-nums shrink-0">
                {formatCurrency(item.price)}
              </span>
            </div>
          ))}
        </div>

        {order.extraItemsCount && order.extraItemsCount > 0 && (
          <p className="font-label text-label-md text-on-surface-muted">
            +{order.extraItemsCount} more{" "}
            {order.extraItemsCount === 1 ? "item" : "items"}
          </p>
        )}
      </div>

      {/* 5-Step Progress Tracker (Active Orders) */}
      {showTracker && isActive && (
        <OrderProgressTracker
          currentStatus={order.status}
          message={
            order.statusMessage ??
            "Your delicious meal is being prepared in our kitchen."
          }
        />
      )}

      {/* Card Footer */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2 border-t border-outline-variant">
        <div className="flex flex-wrap items-center gap-4">
          <div>
            <span className="font-body text-body-sm text-on-surface-muted block">
              Order Total
            </span>
            <span className="font-headline text-headline-sm text-primary tabular-nums">
              {formatCurrency(order.grandTotal)}
            </span>
          </div>
          <span className="px-3 py-1 rounded-full bg-surface-muted font-label text-label-md text-on-surface">
            {order.paymentMethod}
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <Link
            href={`/order/${order.id}`}
            className="min-h-[44px] inline-flex items-center justify-center px-5 py-2.5 rounded border border-primary text-primary hover:bg-primary hover:text-on-primary font-label text-label-lg transition-colors"
          >
            View Details
          </Link>

          {isActive ? (
            <Link
              href={`/order-tracking/${order.id}`}
              className="min-h-[44px] inline-flex items-center justify-center px-5 py-2.5 rounded bg-primary text-on-primary hover:bg-primary-hover font-label text-label-lg transition-colors"
            >
              Track Order
            </Link>
          ) : (
            onReorder && (
              <button
                type="button"
                onClick={() => onReorder(order)}
                className="min-h-[44px] inline-flex items-center justify-center px-5 py-2.5 rounded bg-primary text-on-primary hover:bg-primary-hover font-label text-label-lg transition-colors"
              >
                Reorder
              </button>
            )
          )}
        </div>
      </div>
    </article>
  );
}
