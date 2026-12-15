import Link from "next/link";
import { formatCurrency } from "@/lib/currency";
import { TrackedOrderDetails } from "@/types/orderTracking";

interface TrackingDeliverySidebarProps {
  customer: TrackedOrderDetails["customer"];
  paymentMethod: string;
  grandTotal: number;
}

export default function TrackingDeliverySidebar({
  customer,
  paymentMethod,
  grandTotal,
}: TrackingDeliverySidebarProps) {
  return (
    <aside className="lg:col-span-5 bg-surface-card rounded-xl border border-outline-variant p-6 flex flex-col gap-5 shadow-sm">
      <div className="flex flex-col gap-2">
        <h2 className="font-title text-title-lg text-on-surface-card">
          Delivery Address
        </h2>
        <p className="font-body text-body-md text-on-surface-muted">
          {customer.name}
          <br />
          {customer.deliveryAddress}
          <br />
          <span className="tabular-nums">{customer.phone}</span>
        </p>
      </div>

      <div className="pt-4 border-t border-outline-variant flex flex-col gap-2">
        <h3 className="font-title text-title-md text-on-surface-card">
          Payment Method
        </h3>
        <div className="flex items-center gap-2.5 text-primary">
          <span
            className="material-symbols-outlined text-title-lg"
            aria-hidden="true"
          >
            payments
          </span>
          <span className="font-label text-label-lg">{paymentMethod}</span>
        </div>
        <p className="font-body text-body-sm text-on-surface-muted">
          Total due upon delivery:{" "}
          <strong className="text-on-surface-card tabular-nums">
            {formatCurrency(grandTotal)}
          </strong>
        </p>
      </div>

      <Link
        href="/menu"
        className="mt-2 min-h-[44px] w-full inline-flex items-center justify-center px-5 py-2.5 rounded border border-primary text-primary hover:bg-primary hover:text-on-primary font-label text-label-lg transition-colors"
      >
        Browse Menu
      </Link>
    </aside>
  );
}
