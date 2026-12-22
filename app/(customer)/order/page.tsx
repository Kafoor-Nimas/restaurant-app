"use client";

import { useState, useMemo, FormEvent } from "react";
import { useCart } from "@/context/CartContext";
import {
  CustomerOrderRecord,
  OrderFilterTab,
  OrderSortOption,
} from "@/types/myOrders";
import MyOrdersHeader from "@/components/my-orders/MyOrdersHeader";
import OrderSummaryCards from "@/components/my-orders/OrderSummaryCards";
import ReorderToast from "@/components/my-orders/ReorderToast.tsx";
import OrderCard from "@/components/my-orders/OrderCard.tsx";
import OrderFiltersBar from "@/components/my-orders/OrderFiltersBar.tsx";


function isOrderActive(order: CustomerOrderRecord) {
  return order.status !== "Delivered" && order.status !== "Cancelled";
}

export default function MyOrdersPage() {
  const { addItem } = useCart();

  const [orders, setOrders] = useState<CustomerOrderRecord[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [hasSearched, setHasSearched] = useState(false);

  // Guest lookup fields
  const [lookupEmail, setLookupEmail] = useState("");
  const [lookupPhone, setLookupPhone] = useState("");

  // Filters & UI state
  const [activeTab, setActiveTab] = useState<OrderFilterTab>("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [sortOrder, setSortOrder] = useState<OrderSortOption>("newest");
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const handleLookup = async (e: FormEvent) => {
    e.preventDefault();
    if (!lookupEmail.trim()) {
      setError("Please enter your email address.");
      return;
    }

    setLoading(true);
    setError(null);
    setHasSearched(true);

    try {
      const res = await fetch("/api/orders/lookup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: lookupEmail.trim(),
          phone: lookupPhone.trim() || undefined,
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.error || "Could not load orders.");
        setOrders([]);
        return;
      }

      setOrders(data.orders ?? []);
    } catch {
      setError("Network error while fetching orders. Please try again.");
      setOrders([]);
    } finally {
      setLoading(false);
    }
  };

  const summary = useMemo(() => {
    const active = orders.filter(isOrderActive).length;
    const completed = orders.filter((o) => o.status === "Delivered").length;
    return {
      totalOrders: orders.length,
      activeOrders: active,
      completedOrders: completed,
    };
  }, [orders]);

  const filteredOrders = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();

    return orders
      .filter((order) => {
        const matchesSearch =
          !q || order.orderNumber.toLowerCase().includes(q);

        const matchesTab =
          activeTab === "All" ||
          (activeTab === "Active" && isOrderActive(order)) ||
          (activeTab === "Delivered" && order.status === "Delivered") ||
          (activeTab === "Cancelled" && order.status === "Cancelled");

        return matchesSearch && matchesTab;
      })
      .sort((a, b) => {
        const dateA = new Date(a.createdAtIso).getTime();
        const dateB = new Date(b.createdAtIso).getTime();
        return sortOrder === "newest" ? dateB - dateA : dateA - dateB;
      });
  }, [orders, activeTab, searchQuery, sortOrder]);

  const activeList = filteredOrders.filter(isOrderActive);
  const previousList = filteredOrders.filter((o) => !isOrderActive(o));

  const handleReorder = (order: CustomerOrderRecord) => {
    order.items.forEach((item) => {
      for (let i = 0; i < item.quantity; i++) {
        addItem({
          id: item.id,
          name: item.name,
          description: "",
          price: item.price,
          image: item.image,
        });
      }
    });

    setToastMessage(`Items from Order #${order.orderNumber} added to your cart.`);
    setTimeout(() => setToastMessage(null), 4000);
  };

  return (
    <div className="pt-10 lg:pt-14 pb-24 bg-surface text-on-surface">
      <div className="max-w-[1400px] mx-auto px-6 flex flex-col gap-8">
        <MyOrdersHeader />

        {/* Guest Order Lookup Form */}
        <form
          onSubmit={handleLookup}
          className="bg-surface-card rounded-xl border border-outline-variant p-5 shadow-sm flex flex-col md:flex-row items-stretch md:items-end gap-4"
        >
          <div className="flex-1 flex flex-col gap-1.5">
            <label
              htmlFor="lookup-email"
              className="font-label text-label-md text-on-surface"
            >
              Email Address
            </label>
            <input
              id="lookup-email"
              type="email"
              required
              value={lookupEmail}
              onChange={(e) => setLookupEmail(e.target.value)}
              placeholder="you@example.com"
              className="min-h-[44px] px-4 py-2 rounded-lg bg-surface border border-outline-variant text-on-surface font-body text-body-sm focus:border-primary focus:ring-2 focus:ring-primary/20"
            />
          </div>

          <div className="flex-1 flex flex-col gap-1.5">
            <label
              htmlFor="lookup-phone"
              className="font-label text-label-md text-on-surface"
            >
              Phone Number (optional)
            </label>
            <input
              id="lookup-phone"
              type="tel"
              value={lookupPhone}
              onChange={(e) => setLookupPhone(e.target.value)}
              placeholder="+1 555 000 0000"
              className="min-h-[44px] px-4 py-2 rounded-lg bg-surface border border-outline-variant text-on-surface font-body text-body-sm focus:border-primary focus:ring-2 focus:ring-primary/20"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="min-h-[44px] px-6 py-2.5 rounded-lg bg-primary text-on-primary hover:bg-primary-hover disabled:opacity-60 font-label text-label-lg transition-colors whitespace-nowrap"
          >
            {loading ? "Loading..." : "Find My Orders"}
          </button>
        </form>

        {error && (
          <div className="rounded-xl border border-danger bg-danger-container px-5 py-3.5 text-on-danger-container font-body text-body-sm">
            {error}
          </div>
        )}

        <OrderSummaryCards
          totalOrders={summary.totalOrders}
          activeOrders={summary.activeOrders}
          completedOrders={summary.completedOrders}
        />

        <OrderFiltersBar
          activeTab={activeTab}
          searchQuery={searchQuery}
          sortOrder={sortOrder}
          onTabChange={setActiveTab}
          onSearchChange={setSearchQuery}
          onSortChange={setSortOrder}
        />

        {loading && (
          <div className="flex flex-col gap-4 animate-pulse">
            <div className="h-48 rounded-xl bg-surface-muted" />
            <div className="h-48 rounded-xl bg-surface-muted" />
          </div>
        )}

        {!loading && activeList.length > 0 && (
          <section aria-label="Active Orders" className="flex flex-col gap-4">
            <h2 className="font-headline text-headline-sm text-on-surface">
              Active Orders
            </h2>
            {activeList.map((order) => (
              <OrderCard key={order.id} order={order} showTracker />
            ))}
          </section>
        )}

        {!loading && previousList.length > 0 && (
          <section
            aria-label="Previous Orders"
            className="flex flex-col gap-4"
          >
            <h2 className="font-headline text-headline-sm text-on-surface">
              Previous Orders
            </h2>
            {previousList.map((order) => (
              <OrderCard
                key={order.id}
                order={order}
                onReorder={handleReorder}
              />
            ))}
          </section>
        )}

        {!loading && filteredOrders.length === 0 && (
          <div className="bg-surface-card rounded-xl border border-outline-variant p-12 text-center flex flex-col items-center gap-3">
            <p className="font-body text-body-md text-on-surface-muted">
              {hasSearched
                ? "No orders found matching your details or current filter."
                : "Enter your email above to view your past and active orders."}
            </p>
            {hasSearched && orders.length > 0 && (
              <button
                type="button"
                onClick={() => {
                  setActiveTab("All");
                  setSearchQuery("");
                }}
                className="px-5 py-2.5 rounded border border-primary text-primary hover:bg-primary hover:text-on-primary font-label text-label-md transition-colors"
              >
                Reset Filters
              </button>
            )}
          </div>
        )}
      </div>

      <ReorderToast message={toastMessage} />
    </div>
  );
}
