import { ADMIN_METRICS } from "@/data/adminDashboardData";

export default function MetricsGrid() {
  return (
    <section aria-label="Key Metrics" className="grid grid-cols-1 md:grid-cols-3 gap-6">
      {ADMIN_METRICS.map((metric) => (
        <article
          key={metric.id}
          className="bg-surface-card text-on-surface-card rounded-lg border border-outline-variant p-6 shadow-sm flex items-start justify-between gap-4"
        >
          <div className="flex flex-col gap-1">
            <span className="font-label text-label-md text-on-surface-muted uppercase tracking-wider">
              {metric.label}
            </span>
            <span
              className={`font-headline text-headline-lg tabular-nums ${
                metric.valueColorClass ?? "text-on-surface-card"
              }`}
            >
              {metric.value}
            </span>
            <span className="font-body text-body-sm text-on-surface-muted">
              {metric.description}
            </span>
          </div>
          <div
            className={`w-11 h-11 rounded flex items-center justify-center shrink-0 ${metric.iconBgClass}`}
          >
            <span className="material-symbols-outlined text-headline-sm" aria-hidden="true">
              {metric.icon}
            </span>
          </div>
        </article>
      ))}
    </section>
  );
}