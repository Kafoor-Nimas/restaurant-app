import Link from "next/link";

export default function QuickActionsBar() {
  return (
    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
      <p className="font-body text-body-md text-on-surface-muted">
        Manage SAVORÉ&apos;s live menu catalog, dish availability, and categories.
      </p>
      <div className="flex flex-wrap items-center gap-3">
        <Link
          href="/admin/products"
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded border border-primary text-primary bg-surface-card hover:bg-primary hover:text-on-primary font-label text-label-lg transition-colors"
        >
          <span className="material-symbols-outlined text-title-md" aria-hidden="true">
            inventory_2
          </span>
          <span>Manage Products</span>
        </Link>
        <Link
          href="/admin/products#add"
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded bg-primary text-on-primary hover:bg-primary-hover font-label text-label-lg transition-colors"
        >
          <span className="material-symbols-outlined text-title-md" aria-hidden="true">
            add
          </span>
          <span>Add New Product</span>
        </Link>
      </div>
    </div>
  );
}