import { AdminOrderDetailRecord } from "@/types/adminOrderDetails";

interface AdminCustomerInfoCardProps {
  customer: AdminOrderDetailRecord["customer"];
}

export default function AdminCustomerInfoCard({
  customer,
}: AdminCustomerInfoCardProps) {
  return (
    <section className="bg-surface-card rounded-xl border border-outline-variant p-6 shadow-sm flex flex-col gap-4">
      <h2 className="font-title text-title-lg text-on-surface-card pb-3 border-b border-outline-variant">
        Customer Information
      </h2>

      <div className="flex flex-col gap-2.5 font-body text-body-sm text-on-surface-muted">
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
        {customer.instructions && (
          <p>
            <strong className="text-on-surface-card">Instructions:</strong>{" "}
            {customer.instructions}
          </p>
        )}
      </div>

      <div className="grid grid-cols-2 gap-3 pt-2">
        <a
          href={`tel:${customer.phone}`}
          className="min-h-[44px] inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded border border-primary text-primary hover:bg-primary hover:text-on-primary font-label text-label-md transition-colors"
        >
          <span
            className="material-symbols-outlined text-title-md"
            aria-hidden="true"
          >
            phone
          </span>
          <span>Call Customer</span>
        </a>

        <a
          href={`mailto:${customer.email}`}
          className="min-h-[44px] inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded border border-outline-variant text-on-surface hover:border-primary hover:text-primary font-label text-label-md transition-colors"
        >
          <span
            className="material-symbols-outlined text-title-md"
            aria-hidden="true"
          >
            mail
          </span>
          <span>Email Customer</span>
        </a>
      </div>
    </section>
  );
}
