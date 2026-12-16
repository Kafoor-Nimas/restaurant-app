import { ORDER_STATUS_BADGE_CLASSES } from "@/types/adminOrders";
import { OrderHistoryEntry } from "@/types/adminOrderDetails";

interface AdminOrderHistoryTimelineProps {
  entries: OrderHistoryEntry[];
}

export default function AdminOrderHistoryTimeline({
  entries,
}: AdminOrderHistoryTimelineProps) {
  return (
    <section className="bg-surface-card rounded-xl border border-outline-variant p-6 shadow-sm flex flex-col gap-4">
      <h2 className="font-title text-title-lg text-on-surface-card pb-3 border-b border-outline-variant">
        Order Status History
      </h2>

      <ol className="flex flex-col gap-4">
        {entries.map((entry) => (
          <li key={entry.id} className="flex items-start gap-3">
            <span
              className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 ${ORDER_STATUS_BADGE_CLASSES[entry.status]}`}
            >
              <span
                className="material-symbols-outlined text-title-md"
                aria-hidden="true"
              >
                {entry.icon}
              </span>
            </span>
            <div className="flex flex-col gap-0.5">
              <span className="font-label text-label-lg text-on-surface-card">
                {entry.status}
              </span>
              <span className="font-body text-body-sm text-on-surface-muted tabular-nums">
                {entry.timestamp} · {entry.actor}
              </span>
              <span className="font-body text-body-sm text-on-surface-muted">
                {entry.note}
              </span>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
