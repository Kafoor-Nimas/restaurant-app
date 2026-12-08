import QuickActionsBar from "@/components/admin/QuickActionsBar";
import MetricsGrid from "@/components/admin/MetricsGrid";
import RecentProductsList from "@/components/admin/RecentProductsList";
import {
  RECENTLY_ADDED_PRODUCTS,
  RECENTLY_UPDATED_PRODUCTS,
} from "@/data/adminDashboardData";

export default function AdminDashboardPage() {
  return (
    <>
      <QuickActionsBar />

      <MetricsGrid />

      <section className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch">
        <RecentProductsList
          title="Recently Added Products"
          actionLabel="View all"
          actionHref="/admin/products"
          items={RECENTLY_ADDED_PRODUCTS}
        />

        <RecentProductsList
          title="Recently Updated Products"
          actionLabel="Manage"
          actionHref="/admin/products"
          items={RECENTLY_UPDATED_PRODUCTS}
        />
      </section>
    </>
  );
}