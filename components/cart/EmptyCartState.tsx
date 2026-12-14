import Link from "next/link";

export default function EmptyCartState() {
  return (
    <section className="bg-surface-card rounded-xl border border-outline-variant p-12 text-center flex flex-col items-center gap-4 shadow-sm max-w-xl mx-auto w-full">
      <div className="w-16 h-16 rounded-full bg-surface-muted text-on-surface-muted flex items-center justify-center">
        <span
          className="material-symbols-outlined text-headline-lg"
          aria-hidden="true"
        >
          shopping_cart
        </span>
      </div>
      <h2 className="font-headline text-headline-md text-on-surface-card">
        Your cart is empty
      </h2>
      <p className="font-body text-body-md text-on-surface-muted max-w-sm">
        Discover our delicious menu and add your favourite dishes.
      </p>
      <Link
        href="/menu"
        className="mt-2 min-h-[44px] inline-flex items-center justify-center px-6 py-3 rounded bg-primary text-on-primary hover:bg-primary-hover font-label text-label-lg transition-colors"
      >
        Explore Menu
      </Link>
    </section>
  );
}
