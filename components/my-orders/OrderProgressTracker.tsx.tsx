import { CustomerOrderStatus } from "@/types/myOrders";

interface OrderProgressTrackerProps {
  currentStatus: CustomerOrderStatus;
  message?: string;
}

const STEPS: {
  status: CustomerOrderStatus;
  label: string;
  icon: string;
}[] = [
  { status: "Pending", label: "Pending", icon: "schedule" },
  { status: "Confirmed", label: "Confirmed", icon: "check_circle" },
  { status: "Preparing", label: "Preparing", icon: "skillet" },
  {
    status: "Out for Delivery",
    label: "Out for Delivery",
    icon: "local_shipping",
  },
  { status: "Delivered", label: "Delivered", icon: "package_2" },
];

export default function OrderProgressTracker({
  currentStatus,
  message,
}: OrderProgressTrackerProps) {
  const currentIndex = STEPS.findIndex((step) => step.status === currentStatus);

  return (
    <div className="bg-surface rounded-xl border border-outline-variant p-5 flex flex-col gap-4">
      <ol className="grid grid-cols-1 md:grid-cols-5 gap-4 md:gap-2">
        {STEPS.map((step, index) => {
          const isCompleted = index < currentIndex;
          const isCurrent = index === currentIndex;

          return (
            <li
              key={step.status}
              className="flex md:flex-col items-center gap-2.5 md:text-center"
            >
              <span
                className={
                  isCompleted
                    ? "w-9 h-9 rounded-full bg-primary text-on-primary flex items-center justify-center shrink-0"
                    : isCurrent
                      ? "w-9 h-9 rounded-full bg-accent text-on-accent ring-4 ring-accent-soft flex items-center justify-center shrink-0"
                      : "w-9 h-9 rounded-full bg-surface-muted text-on-surface-muted border border-outline-variant flex items-center justify-center shrink-0"
                }
              >
                <span
                  className="material-symbols-outlined text-title-md"
                  aria-hidden="true"
                >
                  {step.icon}
                </span>
              </span>
              <span
                className={
                  isCompleted
                    ? "font-label text-label-md text-primary"
                    : isCurrent
                      ? "font-label text-label-md text-on-accent"
                      : "font-label text-label-md text-on-surface-muted"
                }
              >
                {step.label}
              </span>
            </li>
          );
        })}
      </ol>

      {message && (
        <p className="font-body text-body-sm text-on-surface-muted md:text-center pt-2 border-t border-outline-variant">
          {message}
        </p>
      )}
    </div>
  );
}
