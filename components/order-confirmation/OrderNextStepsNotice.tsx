export default function OrderNextStepsNotice() {
  return (
    <section className="rounded-xl bg-surface-muted border border-outline-variant p-5 flex items-start gap-3.5">
      <span
        className="material-symbols-outlined text-primary text-title-lg shrink-0 mt-0.5"
        aria-hidden="true"
      >
        mail
      </span>
      <div className="flex flex-col gap-1">
        <h2 className="font-title text-title-md text-on-surface">
          What Happens Next
        </h2>
        <p className="font-body text-body-md text-on-surface-muted text-pretty">
          Your order has been received. Our team will review and confirm your
          order. We will notify you by email when the order status changes.
        </p>
      </div>
    </section>
  );
}
