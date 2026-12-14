import Link from "next/link";
import { formatLKR } from "@/data/cartData";

interface CartSummaryProps {
  subtotal: number;
  deliveryFee: number;
}

export default function CartSummary({
  subtotal,
  deliveryFee,
}: CartSummaryProps) {
  const totalAmount = subtotal + deliveryFee;

  return (
    <aside
      aria-label="Order summary"
      className="lg:col-span-4 bg-surface-card text-on-surface-card rounded-xl border border-outline-variant p-6 sm:p-7 flex flex-col gap-5 shadow-sm lg:sticky lg:top-28"
    >
      <h2 className="font-headline text-headline-sm text-on-surface-card">
        Order Summary
      </h2>

      <div className="flex flex-col gap-3 pt-2 border-t border-outline-variant">
        <div className="flex items-center justify-between text-on-surface-muted">
          <span className="font-body text-body-md">Subtotal</span>
          <span className="font-title text-title-md text-on-surface-card tabular-nums">
            {formatLKR(subtotal)}
          </span>
        </div>
        <div className="flex items-center justify-between text-on-surface-muted">
          <span className="font-body text-body-md">Delivery Fee</span>
          <span className="font-title text-title-md text-on-surface-card tabular-nums">
            {formatLKR(deliveryFee)}
          </span>
        </div>
      </div>

      <div className="pt-4 border-t border-outline-variant flex items-center justify-between">
        <span className="font-title text-title-lg text-on-surface-card">
          Total Amount
        </span>
        <span className="font-headline text-headline-md text-primary tabular-nums">
          {formatLKR(totalAmount)}
        </span>
      </div>

      {/* Cash on Delivery Notice */}
      <div className="rounded-lg bg-surface-muted border border-outline-variant p-4 flex items-start gap-3">
        <span
          className="material-symbols-outlined text-primary text-title-lg shrink-0 mt-0.5"
          aria-hidden="true"
        >
          payments
        </span>
        <div className="flex flex-col gap-0.5">
          <span className="font-label text-label-lg text-on-surface">
            Cash on Delivery
          </span>
          <span className="font-body text-body-sm text-on-surface-muted">
            Pay in cash when your order arrives. No login required to check out.
          </span>
        </div>
      </div>

      <div className="flex flex-col gap-3 pt-1">
        <Link
          href="/checkout"
          className="w-full min-h-[44px] inline-flex items-center justify-center gap-2 px-6 py-3 rounded bg-primary text-on-primary hover:bg-primary-hover transition-colors duration-state-change ease-state-change"
        >
          <span className="font-label text-label-lg">Proceed to Checkout</span>
          <span
            className="material-symbols-outlined text-title-md"
            aria-hidden="true"
          >
            arrow_forward
          </span>
        </Link>
        <Link
          href="/menu"
          className="w-full min-h-[44px] inline-flex items-center justify-center px-6 py-3 rounded border border-primary text-primary bg-transparent hover:bg-primary hover:text-on-primary transition-colors duration-state-change ease-state-change"
        >
          <span className="font-label text-label-lg">Continue Shopping</span>
        </Link>
      </div>
    </aside>
  );
}
