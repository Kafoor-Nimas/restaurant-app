import {
  AdminOrderStatus,
  ALL_ORDER_STATUSES,
  ORDER_STATUS_BADGE_CLASSES,
} from "@/types/adminOrders";

interface OrderStatusManagementCardProps {
  currentStatus: AdminOrderStatus;
  selectedStatus: AdminOrderStatus;
  isSaving: boolean;
  onSelectStatus: (status: AdminOrderStatus) => void;
  onRequestSave: () => void;
}

export default function OrderStatusManagementCard({
  currentStatus,
  selectedStatus,
  isSaving,
  onSelectStatus,
  onRequestSave,
}: OrderStatusManagementCardProps) {
  return (
    <section className="bg-surface-card rounded-xl border border-outline-variant p-6 shadow-sm flex flex-col gap-4">
      <h2 className="font-title text-title-lg text-on-surface-card pb-3 border-b border-outline-variant">
        Order Status Management
      </h2>

      <div className="flex items-center justify-between">
        <span className="font-label text-label-md text-on-surface-muted uppercase tracking-wider">
          Current Status
        </span>
        <span
          className={`px-3 py-1 rounded-full font-label text-label-md ${ORDER_STATUS_BADGE_CLASSES[currentStatus]}`}
        >
          {currentStatus}
        </span>
      </div>

      <div className="flex flex-col gap-1.5">
        <label
          htmlFor="new-status-select"
          className="font-label text-label-lg text-on-surface-card"
        >
          New Status
        </label>
        <select
          id="new-status-select"
          value={selectedStatus}
          disabled={isSaving}
          onChange={(e) => onSelectStatus(e.target.value as AdminOrderStatus)}
          className="w-full min-h-[44px] px-3.5 py-2.5 rounded-lg bg-surface border border-outline-variant text-on-surface font-body text-body-md focus:border-primary focus:ring-2 focus:ring-primary/20"
        >
          {ALL_ORDER_STATUSES.map((status) => (
            <option key={status} value={status}>
              {status}
            </option>
          ))}
        </select>
      </div>

      <p className="font-body text-body-sm text-on-surface-muted flex items-start gap-2">
        <span
          className="material-symbols-outlined text-title-md text-primary shrink-0 mt-0.5"
          aria-hidden="true"
        >
          mail
        </span>
        <span>
          Saving a status change automatically notifies the customer by email.
        </span>
      </p>

      <button
        type="button"
        disabled={isSaving || selectedStatus === currentStatus}
        onClick={onRequestSave}
        className="w-full min-h-[44px] inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded bg-primary text-on-primary hover:bg-primary-hover disabled:opacity-60 font-label text-label-lg transition-colors"
      >
        <span>{isSaving ? "Saving..." : "Save Changes"}</span>
      </button>
    </section>
  );
}
