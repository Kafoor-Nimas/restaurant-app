import Link from "next/link";

interface OrderConfirmationActionsProps {
  orderId: string;
}

export default function OrderConfirmationActions({
  orderId,
}: OrderConfirmationActionsProps) {
  return (
    <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-2">
      <Link
        href={`/order-tracking/${orderId}`}
        className="flex-1 min-h-[48px] inline-flex items-center justify-center gap-2 px-6 py-3 rounded bg-primary text-on-primary hover:bg-primary-hover transition-colors"
      >
        <span
          className="material-symbols-outlined text-title-md"
          aria-hidden="true"
        >
          local_shipping
        </span>
        <span className="font-label text-label-lg">View Order Status</span>
      </Link>
      <Link
        href="/menu"
        className="flex-1 min-h-[48px] inline-flex items-center justify-center px-6 py-3 rounded border border-primary text-primary bg-transparent hover:bg-primary hover:text-on-primary transition-colors"
      >
        <span className="font-label text-label-lg">Continue Shopping</span>
      </Link>
    </div>
  );
}
