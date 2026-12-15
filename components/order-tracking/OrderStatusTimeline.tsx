import {
  TrackableOrderStatus,
  TrackingTimelineStep,
} from "@/types/orderTracking";

interface OrderStatusTimelineProps {
  currentStatus: TrackableOrderStatus;
  steps: TrackingTimelineStep[];
}

const STEP_ORDER: Array<Exclude<TrackableOrderStatus, "Cancelled">> = [
  "Pending",
  "Confirmed",
  "Preparing",
  "Out for Delivery",
  "Delivered",
];

export default function OrderStatusTimeline({
  currentStatus,
  steps,
}: OrderStatusTimelineProps) {
  const currentIndex =
    currentStatus === "Cancelled"
      ? -1
      : STEP_ORDER.indexOf(currentStatus);

  return (
    <section
      aria-label="Order status timeline"
      className="bg-surface-card text-on-surface-card rounded-xl border border-outline-variant p-6 sm:p-8 shadow-sm flex flex-col gap-6"
    >
      <div className="flex items-center justify-between gap-4">
        <h2 className="font-headline text-headline-sm text-on-surface-card">
          Order Status History
        </h2>
        {currentStatus === "Cancelled" && (
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-danger-container text-on-danger-container font-label text-label-md">
            <span
              className="material-symbols-outlined text-title-md"
              aria-hidden="true"
            >
              cancel
            </span>
            <span>Order Cancelled</span>
          </span>
        )}
      </div>

      <ol className="grid grid-cols-1 md:grid-cols-5 gap-5 md:gap-3">
        {steps.map((step, index) => {
          const isCompleted = currentIndex > index;
          const isCurrent = currentIndex === index;

          const circleClass = isCompleted
            ? "bg-success-container text-on-success-container"
            : isCurrent
              ? "bg-primary text-on-primary ring-4 ring-primary-container"
              : "bg-surface-muted text-on-surface-muted border border-outline-variant";

          const titleClass = isCurrent
            ? "text-primary"
            : isCompleted
              ? "text-on-surface-card"
              : "text-on-surface-muted";

          const subtext = step.timestamp
            ? step.note
              ? `${step.timestamp} · ${step.note}`
              : step.timestamp
            : "Upcoming";

          return (
            <li
              key={step.status}
              className="flex md:flex-col items-start md:items-center gap-3 md:text-center"
            >
              <span
                className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 ${circleClass}`}
              >
                <span
                  className="material-symbols-outlined text-title-lg"
                  aria-hidden="true"
                >
                  {isCompleted ? "check_circle" : step.icon}
                </span>
              </span>

              <div className="flex flex-col gap-0.5">
                <span className={`font-label text-label-lg ${titleClass}`}>
                  {step.label}
                </span>
                <span className="font-body text-body-sm text-on-surface-muted tabular-nums">
                  {subtext}
                </span>
              </div>
            </li>
          );
        })}
      </ol>
    </section>
  );
}
