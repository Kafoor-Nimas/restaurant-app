import { formatCurrency } from "@/lib/currency";

interface AdminPaymentSummaryCardProps {
  subtotal: number;
  deliveryFee: number;
  grandTotal: number;
  paymentMethod: string;
  paymentStatus: "Pending" | "Paid";
}

export default function AdminPaymentSummaryCard({
  subtotal,
  deliveryFee,
  grandTotal,
  paymentMethod,
  paymentStatus,
}: AdminPaymentSummaryCardProps) {
  const badgeClass =
    paymentStatus === "Paid"
      ? "bg-success-container text-on-success-container"
      : "bg-[#FEF3C7] text-[#78350F]";

  return (
    <section className="bg-surface-card rounded-xl border border-outline-variant p-6 shadow-sm flex flex-col gap-4">
      <h2 className="font-title text-title-lg text-on-surface-card pb-3 border-b border-outline-variant">
        Payment Summary
      </h2>

      <div className="flex flex-col gap-2.5">
        <div className="flex items-center justify-between text-on-surface-muted">
          <span className="font-body text-body-md">Subtotal</span>
          <span className="font-title text-title-md text-on-surface-card tabular-nums">
            {formatCurrency(subtotal)}
          </span>
        </div>

        <div className="flex items-center justify-between text-on-surface-muted">
          <span className="font-body text-body-md">Delivery Fee</span>
          <span className="font-title text-title-md text-on-surface-card tabular-nums">
            {formatCurrency(deliveryFee)}
          </span>
        </div>

        <div className="pt-3 border-t border-outline-variant flex items-center justify-between">
          <span className="font-title text-title-lg text-on-surface-card">
            Grand Total
          </span>
          <span className="font-headline text-headline-md text-primary tabular-nums">
            {formatCurrency(grandTotal)}
          </span>
        </div>
      </div>

      <div className="rounded-lg bg-surface-muted border border-outline-variant p-4 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <span
            className="material-symbols-outlined text-primary text-title-lg"
            aria-hidden="true"
          >
            payments
          </span>
          <div>
            <p className="font-label text-label-lg text-on-surface">
              Payment Method: {paymentMethod}
            </p>
            <p className="font-body text-body-sm text-on-surface-muted">
              Payment is collected in cash upon delivery.
            </p>
          </div>
        </div>

        <span
          className={`px-2.5 py-1 rounded-full font-label text-label-md ${badgeClass}`}
        >
          Payment: {paymentStatus}
        </span>
      </div>
    </section>
  );
}
