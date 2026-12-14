"use client";

import { useState } from "react";
import { useCart } from "@/context/CartContext";
import CartHeader from "@/components/cart/CartHeader";
import CartItemCard from "@/components/cart/CartItemCard";
import CartSummary from "@/components/cart/CartSummary";
import EmptyCartState from "@/components/cart/EmptyCartState";

export default function CartPage() {
  const { items, totalItems, subtotal, deliveryFee, updateQty, removeItem } =
    useCart();
  const [removedBannerText, setRemovedBannerText] = useState<string | null>(
    null,
  );

  const handleRemoveItem = (id: string, name: string) => {
    removeItem(id);
    setRemovedBannerText(`${name} was removed from your cart.`);
  };

  return (
    <div className="py-10 lg:py-16 bg-surface text-on-surface">
      <div className="max-w-[1280px] mx-auto px-6 flex flex-col gap-8">
        <CartHeader dishCount={items.length} totalItems={totalItems} />

        {removedBannerText && (
          <div
            className="rounded-lg bg-success-container text-on-success-container px-4 py-3 flex items-center justify-between gap-3"
            role="status"
          >
            <div className="flex items-center gap-2.5">
              <span
                className="material-symbols-outlined text-title-lg"
                aria-hidden="true"
              >
                check_circle
              </span>
              <span className="font-body text-body-sm">
                {removedBannerText}
              </span>
            </div>
            <button
              type="button"
              onClick={() => setRemovedBannerText(null)}
              className="font-label text-label-md underline"
            >
              Dismiss
            </button>
          </div>
        )}

        {items.length > 0 ? (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <section
              aria-label="Selected dishes"
              className="lg:col-span-8 flex flex-col gap-4"
            >
              {items.map((item) => (
                <CartItemCard
                  key={item.id}
                  item={item}
                  onUpdateQty={updateQty}
                  onRemove={handleRemoveItem}
                />
              ))}
            </section>

            <CartSummary subtotal={subtotal} deliveryFee={deliveryFee} />
          </div>
        ) : (
          <EmptyCartState />
        )}
      </div>
    </div>
  );
}
