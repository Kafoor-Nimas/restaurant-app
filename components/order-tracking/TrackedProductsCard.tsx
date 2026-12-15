import Image from "next/image";
import { formatCurrency } from "@/lib/currency";
import { TrackedOrderItem } from "@/types/orderTracking";

interface TrackedProductsCardProps {
  items: TrackedOrderItem[];
  deliveryFee: number;
  grandTotal: number;
}

export default function TrackedProductsCard({
  items,
  deliveryFee,
  grandTotal,
}: TrackedProductsCardProps) {
  return (
    <section className="lg:col-span-7 bg-surface-card rounded-xl border border-outline-variant overflow-hidden shadow-sm">
      <header className="px-6 py-4 border-b border-outline-variant">
        <h2 className="font-title text-title-lg text-on-surface-card">
          Ordered Products
        </h2>
      </header>

      <div className="divide-y divide-outline-variant">
        {items.map((item) => (
          <div
            key={item.id}
            className="px-6 py-4 flex items-center justify-between gap-4"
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
      </div>

      <div className="px-6 py-4 bg-surface-muted border-t border-outline-variant flex items-center justify-between">
        <span className="font-title text-title-md text-on-surface-card">
          Total (incl. {formatCurrency(deliveryFee)} delivery)
        </span>
        <span className="font-headline text-headline-sm text-primary tabular-nums">
          {formatCurrency(grandTotal)}
        </span>
      </div>
    </section>
  );
}
