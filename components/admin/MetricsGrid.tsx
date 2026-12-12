interface MetricsGridProps {
  totalProducts: number;
  availableProducts: number;
  soldOutProducts: number;
  totalCategories: number;
}

export default function MetricsGrid({
  totalProducts,
  availableProducts,
  soldOutProducts,
  totalCategories,
}: MetricsGridProps) {
  const metrics = [
    {
      id: "total-products",
      label: "Total Products",
      value: totalProducts,
      description: `${soldOutProducts} currently sold out`,
      icon: "inventory_2",
      iconBgClass: "bg-primary-container text-primary",
      valueColorClass: "text-on-surface-card",
    },
    {
      id: "available-products",
      label: "Available Dishes",
      value: availableProducts,
      description: "Active on customer menu",
      icon: "check_circle",
      iconBgClass: "bg-success-container text-on-success-container",
      valueColorClass: "text-primary",
    },
    {
      id: "total-categories",
      label: "Menu Categories",
      value: totalCategories,
      description: "Organized menu sections",
      icon: "category",
      iconBgClass: "bg-accent/20 text-on-surface-card",
      valueColorClass: "text-on-surface-card",
    },
  ];

  return (
    <section aria-label="Key Metrics" className="grid grid-cols-1 md:grid-cols-3 gap-6">
      {metrics.map((metric) => (
        <article
          key={metric.id}
          className="bg-surface-card text-on-surface-card rounded-lg border border-outline-variant p-6 shadow-sm flex items-start justify-between gap-4"
        >
          <div className="flex flex-col gap-1">
            <span className="font-label text-label-md text-on-surface-muted uppercase tracking-wider">
              {metric.label}
            </span>
            <span
              className={`font-headline text-headline-lg tabular-nums ${metric.valueColorClass}`}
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
