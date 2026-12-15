export default function PaymentMethodSection() {
  return (
    <section className="bg-surface-card text-on-surface-card rounded-xl border border-outline-variant p-6 sm:p-8 flex flex-col gap-4 shadow-sm">
      <div className="flex items-center gap-3 pb-3 border-b border-outline-variant">
        <span className="w-9 h-9 rounded-full bg-primary-container text-on-primary-container flex items-center justify-center shrink-0">
          <span
            className="material-symbols-outlined text-title-lg"
            aria-hidden="true"
          >
            payments
          </span>
        </span>
        <h2 className="font-headline text-headline-sm text-on-surface-card">
          Payment Method
        </h2>
      </div>

      <div className="rounded-xl border-2 border-primary bg-surface p-5 flex items-start justify-between gap-4">
        <div className="flex items-start gap-3.5">
          <span className="w-10 h-10 rounded-lg bg-primary text-on-primary flex items-center justify-center shrink-0">
            <span
              className="material-symbols-outlined text-title-lg"
              aria-hidden="true"
            >
              payments
            </span>
          </span>
          <div className="flex flex-col gap-1">
            <span className="font-title text-title-md text-on-surface">
              Cash on Delivery
            </span>
            <span className="font-body text-body-sm text-on-surface-muted">
              Pay in cash when your order is delivered.
            </span>
          </div>
        </div>
        <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-primary-container text-on-primary-container font-label text-label-md shrink-0">
          <span
            className="material-symbols-outlined text-label-lg"
            aria-hidden="true"
          >
            check_circle
          </span>
          <span>Selected</span>
        </span>
      </div>
    </section>
  );
}
