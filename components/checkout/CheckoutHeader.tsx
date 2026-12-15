import Link from "next/link";

export default function CheckoutHeader() {
  return (
    <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-outline-variant pb-6">
      <div className="flex flex-col gap-2">
        <span className="font-label text-label-md text-primary uppercase tracking-widest">
          GUEST CHECKOUT
        </span>
        <h1 className="font-display text-headline-lg-mobile lg:text-headline-lg text-on-surface">
          Complete Your Order
        </h1>
        <p className="font-body text-body-md text-on-surface-muted">
          No account or registration required. Enter your delivery details to
          place your Cash on Delivery order.
        </p>
      </div>
      <Link
        href="/cart"
        className="inline-flex items-center gap-1.5 font-label text-label-lg text-primary hover:underline shrink-0"
      >
        <span
          className="material-symbols-outlined text-title-md"
          aria-hidden="true"
        >
          arrow_back
        </span>
        <span>Back to Cart</span>
      </Link>
    </div>
  );
}
