import Image from "next/image";
import { CartItem } from "@/data/cartData";
import { formatCurrency } from "@/lib/currency";

interface CheckoutOrderSummaryProps {
  items: CartItem[];
  subtotal: number;
  deliveryFee: number;
}

export default function CheckoutOrderSummary({
  items,
  subtotal,
  deliveryFee,
}: CheckoutOrderSummaryProps) {
  const grandTotal = subtotal + deliveryFee;

  return (
    <aside
      aria-label="Order summary"
      className="lg:col-span-5 bg-surface-card text-on-surface-card rounded-xl border border-outline-variant p-6 sm:p-7 flex flex-col gap-5 shadow-sm lg:sticky lg:top-28"
    >
      <h2 className="font-headline text-headline-sm text-on-surface-card">
        Order Summary
      </h2>

      <div className="divide-y divide-outline-variant border-t border-outline-variant">
        {items.map((item) => (
          <div
            key={item.id}
            className="py-3.5 flex items-center justify-between gap-3"
          >
            <div className="flex items-center gap-3 min-w-0">
              <div className="relative w-14 h-14 rounded-lg overflow-hidden bg-surface-muted shrink-0">
                <Image
                  src={item.image}
                  alt={item.name}
                  fill
                  sizes="56px"
                  className="object-cover"
                />
              </div>
              <div className="min-w-0">
                <p className="font-title text-title-md text-on-surface-card truncate">
                  {item.name}
                </p>
                <p className="font-body text-body-sm text-on-surface-muted tabular-nums">
                  {formatCurrency(item.price)} × {item.quantity}
                </p>
              </div>
            </div>
            <span className="font-title text-title-md text-on-surface-card tabular-nums shrink-0">
              {formatCurrency(item.price * item.quantity)}
            </span>
          </div>
        ))}
      </div>

      <div className="flex flex-col gap-3 pt-4 border-t border-outline-variant">
        <div className="flex items-center justify-between text-on-surface-muted">
          <span className="font-body text-body-md">Subtotal</span>
          <span className="font-title text-title-md text-on-surface-card tabular-nums">
            {formatCurrency(subtotal)}
          </span>
        </div>
        <div className="flex items-center justify-between text-on-surface-muted">
          <span className="font-body text-body-md">Delivery Fee</span>
          <span className="font-title text-title-md text-on-surface-card tabular-nums">
            {formatCurrency(deliveryFee)}
          </span>
        </div>
      </div>

      <div className="pt-4 border-t border-outline-variant flex items-center justify-between">
        <span className="font-title text-title-lg text-on-surface-card">
          Grand Total
        </span>
        <span className="font-headline text-headline-md text-primary tabular-nums">
          {formatCurrency(grandTotal)}
        </span>
      </div>
    </aside>
  );
}
