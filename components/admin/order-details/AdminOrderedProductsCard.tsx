import Image from "next/image";
import { formatCurrency } from "@/lib/currency";
import { AdminOrderItem } from "@/types/adminOrderDetails";

interface AdminOrderedProductsCardProps {
  items: AdminOrderItem[];
}

export default function AdminOrderedProductsCard({
  items,
}: AdminOrderedProductsCardProps) {
  const totalCount = items.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <section className="bg-surface-card rounded-xl border border-outline-variant shadow-sm overflow-hidden">
      <header className="px-6 py-4 border-b border-outline-variant flex items-center justify-between">
        <h2 className="font-title text-title-lg text-on-surface-card">
          Ordered Products
        </h2>
        <span className="font-body text-body-sm text-on-surface-muted tabular-nums">
          {totalCount} {totalCount === 1 ? "item" : "items"}
        </span>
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
                  Unit price: {formatCurrency(item.unitPrice)} · Qty:{" "}
                  {item.quantity}
                </p>
              </div>
            </div>

            <span className="font-title text-title-md text-on-surface-card tabular-nums shrink-0">
              {formatCurrency(item.unitPrice * item.quantity)}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}
