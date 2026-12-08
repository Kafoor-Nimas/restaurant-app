import Link from "next/link";
import Image from "next/image";
import { AdminProductActivity } from "@/data/adminDashboardData";

interface RecentProductsListProps {
  title: string;
  actionLabel: string;
  actionHref: string;
  items: AdminProductActivity[];
}

export default function RecentProductsList({
  title,
  actionLabel,
  actionHref,
  items,
}: RecentProductsListProps) {
  return (
    <article className="bg-surface-card text-on-surface-card rounded-lg border border-outline-variant shadow-sm overflow-hidden flex flex-col">
      <header className="px-6 py-4 border-b border-outline-variant flex items-center justify-between">
        <h2 className="font-title text-title-lg text-on-surface-card">{title}</h2>
        <Link href={actionHref} className="font-label text-label-md text-primary hover:underline">
          {actionLabel}
        </Link>
      </header>

      <div className="divide-y divide-outline-variant">
        {items.map((item) => {
          const isAvailable = item.status === "Available";
          return (
            <div key={item.id} className="px-6 py-4 flex items-center justify-between gap-4">
              <div className="flex items-center gap-3.5 min-w-0">
                <div className="relative w-12 h-12 rounded overflow-hidden shrink-0 bg-surface-muted">
                  <Image
                    src={item.image}
                    alt={item.name}
                    fill
                    sizes="48px"
                    className="object-cover"
                  />
                </div>
                <div className="min-w-0">
                  <p className="font-title text-title-md text-on-surface-card truncate">
                    {item.name}
                  </p>
                  <p className="font-body text-body-sm text-on-surface-muted">{item.subtitle}</p>
                </div>
              </div>

              <div className="flex items-center gap-3 shrink-0">
                <span className="font-title text-title-md text-primary tabular-nums">
                  {item.price}
                </span>
                <span
                  className={
                    isAvailable
                      ? "px-2.5 py-0.5 rounded-full bg-success-container text-on-success-container font-label text-label-md"
                      : "px-2.5 py-0.5 rounded-full bg-danger-container text-on-danger-container font-label text-label-md"
                  }
                >
                  {item.status}
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </article>
  );
}