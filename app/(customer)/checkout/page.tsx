"use client";

import { useState, FormEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useCart } from "@/context/CartContext";
import {
  CheckoutFormErrors,
  CheckoutFormValues,
  validateCheckoutForm,
} from "@/types/checkout";
import CheckoutHeader from "@/components/checkout/CheckoutHeader";
import CustomerInfoSection from "@/components/checkout/CustomerInfoSection";
import PaymentMethodSection from "@/components/checkout/PaymentMethodSection";
import CheckoutOrderSummary from "@/components/checkout/CheckoutOrderSummary";

export default function CheckoutPage() {
  const router = useRouter();
  const { items, subtotal, deliveryFee, clearCart } = useCart();

  const [values, setValues] = useState<CheckoutFormValues>({
    name: "",
    phone: "",
    email: "",
    address: "",
    notes: "",
  });
  const [errors, setErrors] = useState<CheckoutFormErrors>({});
  const [hasBannerError, setHasBannerError] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleFieldChange = (
    field: keyof CheckoutFormValues,
    value: string,
  ) => {
    setValues((prev) => ({ ...prev, [field]: value }));
    if (errors[field as keyof CheckoutFormErrors]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setServerError(null);

    const validationErrors = validateCheckoutForm(values);
    setErrors(validationErrors);

    const hasValidationErrors = Object.keys(validationErrors).length > 0;
    setHasBannerError(hasValidationErrors);
    if (hasValidationErrors) return;

    setIsSubmitting(true);
    try {
      const response = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          customerName: values.name.trim(),
          customerPhone: values.phone.replace(/\s+/g, ""),
          customerEmail: values.email.trim(),
          deliveryAddress: values.address.trim(),
          deliveryInstructions: values.notes.trim(),
          paymentMethod: "Cash on Delivery",
          items: items.map((item) => ({
            productId: item.id,
            name: item.name,
            price: item.price,
            quantity: item.quantity,
            image: item.image,
          })),
        }),
      });

      const data = await response.json();
      if (!response.ok) {
        throw new Error(data?.error || "Unable to place your order.");
      }

      clearCart();
      router.push(`/order/${data.order._id}`);
    } catch (err) {
      setServerError(
        err instanceof Error ? err.message : "Something went wrong.",
      );
      setIsSubmitting(false);
    }
  };

  if (items.length === 0) {
    return (
      <div className="py-16 lg:py-24 bg-surface text-on-surface">
        <div className="max-w-xl mx-auto px-6">
          <div className="bg-surface-card rounded-xl border border-outline-variant p-12 text-center flex flex-col items-center gap-4 shadow-sm">
            <div className="w-16 h-16 rounded-full bg-surface-muted text-on-surface-muted flex items-center justify-center">
              <span
                className="material-symbols-outlined text-headline-lg"
                aria-hidden="true"
              >
                shopping_cart
              </span>
            </div>
            <h1 className="font-headline text-headline-md text-on-surface-card">
              Your cart is empty
            </h1>
            <p className="font-body text-body-md text-on-surface-muted">
              Add dishes to your cart before proceeding to guest checkout.
            </p>
            <Link
              href="/menu"
              className="mt-2 min-h-[44px] inline-flex items-center justify-center px-6 py-3 rounded bg-primary text-on-primary hover:bg-primary-hover font-label text-label-lg transition-colors"
            >
              Explore Menu
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="py-10 lg:py-16 bg-surface text-on-surface">
      <div className="max-w-[1600px] mx-auto px-6 flex flex-col gap-8">
        <CheckoutHeader />

        {/* Validation or Server Error Banner */}
        {(hasBannerError || serverError) && (
          <div
            className="rounded-lg bg-danger-container text-on-danger-container px-4 py-3 flex items-center gap-2.5"
            role="alert"
          >
            <span
              className="material-symbols-outlined text-title-lg shrink-0"
              aria-hidden="true"
            >
              error
            </span>
            <span className="font-body text-body-sm">
              {serverError ||
                "Please review the required delivery fields highlighted below before placing your order."}
            </span>
          </div>
        )}

        {/* Two-Column Checkout Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <form
            onSubmit={handleSubmit}
            noValidate
            className="lg:col-span-7 flex flex-col gap-6"
          >
            <CustomerInfoSection
              values={values}
              errors={errors}
              onChange={handleFieldChange}
            />

            <PaymentMethodSection />

            {/* Submit & Back Row */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
              <button
                type="submit"
                disabled={isSubmitting}
                className="flex-1 min-h-[48px] inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded bg-primary text-on-primary hover:bg-primary-hover disabled:opacity-60 transition-colors duration-state-change ease-state-change"
              >
                <span className="font-label text-label-lg">
                  {isSubmitting ? "Placing your order..." : "Place Order"}
                </span>
                <span
                  className="material-symbols-outlined text-title-md"
                  aria-hidden="true"
                >
                  check
                </span>
              </button>
              <Link
                href="/cart"
                className="min-h-[48px] inline-flex items-center justify-center px-6 py-3.5 rounded border border-primary text-primary bg-transparent hover:bg-primary hover:text-on-primary transition-colors duration-state-change ease-state-change"
              >
                <span className="font-label text-label-lg">Back to Cart</span>
              </Link>
            </div>
          </form>

          <CheckoutOrderSummary
            items={items}
            subtotal={subtotal}
            deliveryFee={deliveryFee}
          />
        </div>
      </div>
    </div>
  );
}
