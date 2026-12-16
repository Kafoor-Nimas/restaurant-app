import { AdminOrderStatus } from "@/types/adminOrders";

interface StatusConfirmModalProps {
  isOpen: boolean;
  nextStatus: AdminOrderStatus;
  isSubmitting: boolean;
  onCancel: () => void;
  onConfirm: () => void;
}

export default function StatusConfirmModal({
  isOpen,
  nextStatus,
  isSubmitting,
  onCancel,
  onConfirm,
}: StatusConfirmModalProps) {
  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="confirm-dialog-title"
    >
      <div onClick={onCancel} className="fixed inset-0 bg-on-surface/50" />
      <div className="relative z-10 w-full max-w-md bg-surface-card text-on-surface-card rounded-xl p-6 shadow-xl border border-outline-variant flex flex-col gap-4">
        <div className="flex items-center gap-3">
          <span className="w-10 h-10 rounded-full bg-primary-container text-on-primary-container flex items-center justify-center shrink-0">
            <span
              className="material-symbols-outlined text-title-lg"
              aria-hidden="true"
            >
              help
            </span>
          </span>
          <h3
            id="confirm-dialog-title"
            className="font-headline text-headline-sm text-on-surface-card"
          >
            Update Order Status?
          </h3>
        </div>

        <p className="font-body text-body-md text-on-surface-muted">
          Are you sure you want to change this order&apos;s status to{" "}
          <strong className="text-on-surface-card">
            &ldquo;{nextStatus}&rdquo;
          </strong>
          ? An email notification will be sent to the customer.
        </p>

        <div className="flex items-center justify-end gap-3 pt-2">
          <button
            type="button"
            disabled={isSubmitting}
            onClick={onCancel}
            className="min-h-[44px] px-4 py-2 rounded border border-outline-variant text-on-surface font-label text-label-lg hover:bg-surface-muted disabled:opacity-60"
          >
            Cancel
          </button>
          <button
            type="button"
            disabled={isSubmitting}
            onClick={onConfirm}
            className="min-h-[44px] px-5 py-2 rounded bg-primary text-on-primary font-label text-label-lg hover:bg-primary-hover disabled:opacity-60"
          >
            {isSubmitting ? "Updating..." : "Confirm Update"}
          </button>
        </div>
      </div>
    </div>
  );
}
