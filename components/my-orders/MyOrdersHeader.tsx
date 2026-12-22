import Link from "next/link";

export default function MyOrdersHeader() {
  return (
    <header className="flex flex-col gap-3 border-b border-outline-variant pb-6">
      <nav
        aria-label="Breadcrumb"
        className="flex items-center gap-2 font-label text-label-md text-on-surface-muted"
      >
        <Link href="/" className="hover:text-primary transition-colors">
          Home
        </Link>
        <span aria-hidden="true">/</span>
        <span className="text-primary">My Orders</span>
      </nav>

      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div className="flex flex-col gap-1.5">
          <h1 className="font-display text-headline-lg-mobile lg:text-headline-lg text-on-surface">
            My Orders
          </h1>
          <p className="font-body text-body-md text-on-surface-muted">
            View your order history and track your meals in real time.
          </p>
        </div>

        <Link
          href="/order-tracking"
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border border-primary text-primary hover:bg-primary hover:text-on-primary font-label text-label-md transition-colors self-start sm:self-auto"
        >
          <span
            className="material-symbols-outlined text-title-md"
            aria-hidden="true"
          >
            search
          </span>
          <span>Track Guest Order</span>
        </Link>
      </div>
    </header>
  );
}
