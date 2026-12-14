import Image from "next/image";
import { CartItem, formatLKR } from "@/data/cartData";

interface CartItemCardProps {
  item: CartItem;
  onUpdateQty: (id: string, delta: number) => void;
  onRemove: (id: string, name: string) => void;
}

export default function CartItemCard({
  item,
  onUpdateQty,
  onRemove,
}: CartItemCardProps) {
  const lineSubtotal = item.price * item.quantity;

  return (
    <article className="bg-surface-card text-on-surface-card rounded-xl border border-outline-variant p-5 flex flex-col sm:flex-row sm:items-center gap-5 shadow-sm">
      <div className="relative w-full sm:w-28 h-40 sm:h-28 rounded-lg overflow-hidden bg-surface-muted shrink-0">
        <Image
          src={item.image}
          alt={item.name}
          fill
          sizes="(max-width: 640px) 100vw, 112px"
          className="object-cover"
        />
      </div>

      <div className="flex-1 flex flex-col gap-1.5 min-w-0">
        <div className="flex items-start justify-between gap-3">
          <h2 className="font-title text-title-lg text-on-surface-card">
            {item.name}
          </h2>
          <button
            type="button"
            onClick={() => onRemove(item.id, item.name)}
            aria-label={`Remove ${item.name}`}
            className="w-11 h-11 -mt-2 -mr-2 rounded-lg text-on-surface-muted hover:text-danger hover:bg-danger-container flex items-center justify-center transition-colors shrink-0"
          >
            <span
              className="material-symbols-outlined text-title-lg"
              aria-hidden="true"
            >
              delete
            </span>
          </button>
        </div>

        <p className="font-body text-body-sm text-on-surface-muted">
          {item.description}
        </p>

        <div className="pt-3 flex flex-wrap items-center justify-between gap-4">
          <span className="font-body text-body-sm text-on-surface-muted tabular-nums">
            Unit price:{" "}
            <strong className="text-on-surface-card">
              {formatLKR(item.price)}
            </strong>
          </span>

          <div className="flex items-center gap-5">
            <div className="inline-flex items-center border border-outline-variant rounded-lg bg-surface h-11">
              <button
                type="button"
                aria-label="Decrease quantity"
                onClick={() => onUpdateQty(item.id, -1)}
                disabled={item.quantity <= 1}
                className="w-11 h-full flex items-center justify-center text-on-surface hover:text-primary disabled:opacity-40 transition-colors"
              >
                <span
                  className="material-symbols-outlined text-title-md"
                  aria-hidden="true"
                >
                  remove
                </span>
              </button>
              <span className="w-9 text-center font-label text-label-lg text-on-surface tabular-nums">
                {item.quantity}
              </span>
              <button
                type="button"
                aria-label="Increase quantity"
                onClick={() => onUpdateQty(item.id, 1)}
                className="w-11 h-full flex items-center justify-center text-on-surface hover:text-primary transition-colors"
              >
                <span
                  className="material-symbols-outlined text-title-md"
                  aria-hidden="true"
                >
                  add
                </span>
              </button>
            </div>

            <span className="font-title text-title-md text-primary tabular-nums min-w-[92px] text-right">
              {formatLKR(lineSubtotal)}
            </span>
          </div>
        </div>
      </div>
    </article>
  );
}
