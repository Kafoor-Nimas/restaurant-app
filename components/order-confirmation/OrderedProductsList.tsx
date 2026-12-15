import Image from "next/image";
import { formatCurrency } from "@/lib/currency";
import { OrderedProductItem } from "@/types/orderConfirmation";

interface OrderedProductsListProps {
  items: OrderedProductItem[];
  subtotal: number;
  deliveryFee: number;
  grandTotal: number;
}

export default function OrderedProductsList({
  items,
  subtotal,
  deliveryFee,
  grandTotal,
}: OrderedProductsListProps) {
  return (
    <section className="flex flex-col gap-3">
      <h2 className="font-title text-title-md text-on-surface-card">
        Ordered Products
      </h2>

      <div className="rounded-xl border border-outline-variant divide-y divide-outline-variant overflow-hidden">
        {items.map((item) => (
          <div
            key={item.id}
            className="p-4 flex items-center justify-between gap-4"
          >
            <div className="flex items-center gap-3.5 min-w-0">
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

        {/* Price Breakdown Footer */}
        <div className="p-4 bg-surface/60 flex flex-col gap-2 text-body-sm">
          <div className="flex items-center justify-between text-on-surface-muted">
            <span>Subtotal</span>
            <span className="font-title text-on-surface-card tabular-nums">
              {formatCurrency(subtotal)}
            </span>
          </div>
          <div className="flex items-center justify-between text-on-surface-muted">
            <span>Delivery Fee</span>
            <span className="font-title text-on-surface-card tabular-nums">
              {formatCurrency(deliveryFee)}
            </span>
          </div>
          <div className="pt-2 border-t border-outline-variant flex items-center justify-between">
            <span className="font-title text-title-md text-on-surface-card">
              Grand Total
            </span>
            <span className="font-title text-title-lg text-primary tabular-nums">
              {formatCurrency(grandTotal)}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
