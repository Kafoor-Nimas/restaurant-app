import { CheckoutFormErrors, CheckoutFormValues } from "@/types/checkout";

interface CustomerInfoSectionProps {
  values: CheckoutFormValues;
  errors: CheckoutFormErrors;
  onChange: (field: keyof CheckoutFormValues, value: string) => void;
}

export default function CustomerInfoSection({
  values,
  errors,
  onChange,
}: CustomerInfoSectionProps) {
  return (
    <section className="bg-surface-card text-on-surface-card rounded-xl border border-outline-variant p-6 sm:p-8 flex flex-col gap-5 shadow-sm">
      <div className="flex items-center gap-3 pb-3 border-b border-outline-variant">
        <span className="w-9 h-9 rounded-full bg-primary-container text-on-primary-container flex items-center justify-center shrink-0">
          <span
            className="material-symbols-outlined text-title-lg"
            aria-hidden="true"
          >
            person
          </span>
        </span>
        <h2 className="font-headline text-headline-sm text-on-surface-card">
          Customer Information
        </h2>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {/* Full Name */}
        <div className="flex flex-col gap-1.5 sm:col-span-2">
          <label
            htmlFor="cust-name"
            className="font-label text-label-lg text-on-surface-card"
          >
            Full Name <span className="text-on-danger-container">*</span>
          </label>
          <input
            id="cust-name"
            type="text"
            required
            value={values.name}
            onChange={(e) => onChange("name", e.target.value)}
            placeholder="Enter your full name"
            className="w-full min-h-[44px] px-3.5 py-2.5 rounded-lg bg-surface border border-outline-variant text-on-surface placeholder:text-on-surface-muted focus:border-primary focus:ring-2 focus:ring-primary/20 font-body text-body-md"
          />
          {errors.name && (
            <p className="font-body text-body-sm text-on-danger-container bg-danger-container px-2.5 py-1 rounded">
              {errors.name}
            </p>
          )}
        </div>

        {/* Phone Number */}
        <div className="flex flex-col gap-1.5">
          <label
            htmlFor="cust-phone"
            className="font-label text-label-lg text-on-surface-card"
          >
            Phone Number <span className="text-on-danger-container">*</span>
          </label>
          <input
            id="cust-phone"
            type="tel"
            required
            value={values.phone}
            onChange={(e) => onChange("phone", e.target.value)}
            placeholder="07XXXXXXXX"
            className="w-full min-h-[44px] px-3.5 py-2.5 rounded-lg bg-surface border border-outline-variant text-on-surface placeholder:text-on-surface-muted focus:border-primary focus:ring-2 focus:ring-primary/20 font-body text-body-md tabular-nums"
          />
          <p className="font-body text-body-sm text-on-surface-muted">
            Enter a valid contact number.
          </p>
          {errors.phone && (
            <p className="font-body text-body-sm text-on-danger-container bg-danger-container px-2.5 py-1 rounded">
              {errors.phone}
            </p>
          )}
        </div>

        {/* Email Address */}
        <div className="flex flex-col gap-1.5">
          <label
            htmlFor="cust-email"
            className="font-label text-label-lg text-on-surface-card"
          >
            Email Address <span className="text-on-danger-container">*</span>
          </label>
          <input
            id="cust-email"
            type="email"
            required
            value={values.email}
            onChange={(e) => onChange("email", e.target.value)}
            placeholder="you@example.com"
            className="w-full min-h-[44px] px-3.5 py-2.5 rounded-lg bg-surface border border-outline-variant text-on-surface placeholder:text-on-surface-muted focus:border-primary focus:ring-2 focus:ring-primary/20 font-body text-body-md"
          />
          <p className="font-body text-body-sm text-on-surface-muted">
            We will send your order confirmation and status updates to this
            email.
          </p>
          {errors.email && (
            <p className="font-body text-body-sm text-on-danger-container bg-danger-container px-2.5 py-1 rounded">
              {errors.email}
            </p>
          )}
        </div>

        {/* Delivery Address */}
        <div className="flex flex-col gap-1.5 sm:col-span-2">
          <label
            htmlFor="cust-address"
            className="font-label text-label-lg text-on-surface-card"
          >
            Delivery Address <span className="text-on-danger-container">*</span>
          </label>
          <textarea
            id="cust-address"
            rows={3}
            required
            value={values.address}
            onChange={(e) => onChange("address", e.target.value)}
            placeholder="Enter your complete delivery address"
            className="w-full px-3.5 py-2.5 rounded-lg bg-surface border border-outline-variant text-on-surface placeholder:text-on-surface-muted focus:border-primary focus:ring-2 focus:ring-primary/20 font-body text-body-md"
          />
          {errors.address && (
            <p className="font-body text-body-sm text-on-danger-container bg-danger-container px-2.5 py-1 rounded">
              {errors.address}
            </p>
          )}
        </div>

        {/* Additional Delivery Instructions */}
        <div className="flex flex-col gap-1.5 sm:col-span-2">
          <label
            htmlFor="cust-notes"
            className="font-label text-label-lg text-on-surface-card"
          >
            Additional Delivery Instructions{" "}
            <span className="font-body text-body-sm text-on-surface-muted">
              (Optional)
            </span>
          </label>
          <textarea
            id="cust-notes"
            rows={2}
            value={values.notes}
            onChange={(e) => onChange("notes", e.target.value)}
            placeholder="Optional instructions for delivery"
            className="w-full px-3.5 py-2.5 rounded-lg bg-surface border border-outline-variant text-on-surface placeholder:text-on-surface-muted focus:border-primary focus:ring-2 focus:ring-primary/20 font-body text-body-md"
          />
        </div>
      </div>
    </section>
  );
}
