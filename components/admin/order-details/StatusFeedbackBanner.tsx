interface StatusFeedbackBannerProps {
  customerEmail: string;
  onDismiss: () => void;
}

export default function StatusFeedbackBanner({
  customerEmail,
  onDismiss,
}: StatusFeedbackBannerProps) {
  return (
    <div
      role="status"
      className="rounded-xl bg-success-container text-on-success-container px-5 py-4 flex items-center justify-between gap-4 border border-outline-variant"
    >
      <div className="flex items-center gap-3">
        <span
          className="material-symbols-outlined text-title-lg shrink-0"
          aria-hidden="true"
        >
          check_circle
        </span>
        <div>
          <p className="font-label text-label-lg">
            Order status updated successfully.
          </p>
          <p className="font-body text-body-sm">
            An email notification will be sent to {customerEmail} with the
            updated status.
          </p>
        </div>
      </div>

      <button
        type="button"
        onClick={onDismiss}
        className="font-label text-label-md underline shrink-0"
      >
        Dismiss
      </button>
    </div>
  );
}
