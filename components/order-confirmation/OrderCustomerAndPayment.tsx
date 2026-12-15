import { formatCurrency } from "@/lib/currency";
import { OrderConfirmationDetails } from "@/types/orderConfirmation";

interface OrderCustomerAndPaymentProps {
  customer: OrderConfirmationDetails["customer"];
  paymentMethod: string;
  grandTotal: number;
}

export default function OrderCustomerAndPayment({
  customer,
  paymentMethod,
  grandTotal,
}: OrderCustomerAndPaymentProps) {
  return (
    <section className="grid grid-cols-1 sm:grid-cols-2 gap-6">
      <div className="rounded-xl border border-outline-variant p-5 flex flex-col gap-3">
        <h2 className="font-title text-title-md text-on-surface-card pb-2 border-b border-outline-variant">
          Customer Details
        </h2>
        <div className="flex flex-col gap-2 font-body text-body-sm text-on-surface-muted">
          <p>
            <strong className="text-on-surface-card">Name:</strong>{" "}
            {customer.name}
          </p>
          <p className="tabular-nums">
            <strong className="text-on-surface-card">Phone:</strong>{" "}
            {customer.phone}
          </p>
          <p>
            <strong className="text-on-surface-card">Email:</strong>{" "}
            {customer.email}
          </p>
          <p>
            <strong className="text-on-surface-card">Delivery Address:</strong>{" "}
            {customer.deliveryAddress}
          </p>
        </div>
      </div>

      <div className="rounded-xl border border-outline-variant p-5 flex flex-col gap-3 justify-between">
        <div className="flex flex-col gap-3">
          <h2 className="font-title text-title-md text-on-surface-card pb-2 border-b border-outline-variant">
            Payment Information
          </h2>
          <div className="flex items-center gap-2.5 text-on-surface-card">
            <span
              className="material-symbols-outlined text-primary text-title-lg"
              aria-hidden="true"
            >
              payments
            </span>
            <span className="font-label text-label-lg">{paymentMethod}</span>
          </div>
          <p className="font-body text-body-sm text-on-surface-muted">
            Please have the exact amount ready to pay in cash upon delivery.
          </p>
        </div>

        <div className="pt-3 border-t border-outline-variant flex items-center justify-between">
          <span className="font-label text-label-lg text-on-surface-muted">
            Total to Pay
          </span>
          <span className="font-headline text-headline-sm text-primary tabular-nums">
            {formatCurrency(grandTotal)}
          </span>
        </div>
      </div>
    </section>
  );
}
