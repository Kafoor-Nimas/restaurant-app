"use client";

import { useState, useMemo, useEffect } from "react";
import {
  AdminOrderRecord,
  AdminOrderStatus,
} from "@/types/adminOrders";
import OrderMetricsGrid from "@/components/admin/orders/OrderMetricsGrid";
import OrdersFilterBar from "@/components/admin/orders/OrdersFilterBar";
import OrdersTable from "@/components/admin/orders/OrdersTable";

export default function AdminOrdersPage() {
  const [orders, setOrders] = useState<AdminOrderRecord[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedStatus, setSelectedStatus] = useState<
    AdminOrderStatus | "All"
  >("All");
  const [selectedDate, setSelectedDate] = useState("");
  const [updatingOrderId, setUpdatingOrderId] = useState<string | null>(null);

  useEffect(() => {
    let isMounted = true;

    async function fetchOrders() {
      try {
        setIsLoading(true);
        setError(null);
        const res = await fetch("/api/orders", { cache: "no-store" });
        const data = await res.json();

        if (!res.ok) {
          throw new Error(data?.error || "Failed to load orders.");
        }

        if (isMounted && Array.isArray(data.orders)) {
          setOrders(data.orders);
        }
      } catch (err) {
        if (isMounted) {
          setError(
            err instanceof Error ? err.message : "Failed to load orders.",
          );
        }
      } finally {
        if (isMounted) {
          setIsLoading(false);
        }
      }
    }

    fetchOrders();
    return () => {
      isMounted = false;
    };
  }, []);

  const filteredOrders = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    return orders.filter((order) => {
      const matchesSearch =
        !query ||
        order.orderNumber.toLowerCase().includes(query) ||
        order.customerName.toLowerCase().includes(query) ||
        order.phone.includes(query);

      const matchesStatus =
        selectedStatus === "All" || order.status === selectedStatus;

      const matchesDate = !selectedDate || order.createdAt === selectedDate;

      return matchesSearch && matchesStatus && matchesDate;
    });
  }, [orders, searchQuery, selectedStatus, selectedDate]);

  const metrics = useMemo(() => {
    return {
      totalOrders: orders.length,
      pendingOrders: orders.filter((o) => o.status === "Pending").length,
      confirmedOrders: orders.filter((o) => o.status === "Confirmed").length,
      completedOrders: orders.filter((o) => o.status === "Delivered").length,
    };
  }, [orders]);

  const handleStatusChange = async (
    orderId: string,
    newStatus: AdminOrderStatus,
  ) => {
    const previousOrders = orders;
    setUpdatingOrderId(orderId);
    setError(null);
    setOrders((prev) =>
      prev.map((order) =>
        order.id === orderId ? { ...order, status: newStatus } : order,
      ),
    );

    try {
      const res = await fetch(`/api/orders/${orderId}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status: newStatus }),
      });

      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw new Error(data?.error || "Failed to update order status.");
      }
    } catch (err) {
      setOrders(previousOrders);
      setError(
        err instanceof Error ? err.message : "Failed to update order status.",
      );
    } finally {
      setUpdatingOrderId(null);
    }
  };

  const handleClearFilters = () => {
    setSearchQuery("");
    setSelectedStatus("All");
    setSelectedDate("");
  };

  return (
    <>
      {error && (
        <div
          role="alert"
          className="rounded-lg bg-danger-container text-on-danger-container px-4 py-3 flex items-center justify-between gap-3"
        >
          <span className="font-body text-body-sm">{error}</span>
          <button
            type="button"
            onClick={() => setError(null)}
            className="font-label text-label-md underline"
          >
            Dismiss
          </button>
        </div>
      )}

      <OrderMetricsGrid
        totalOrders={metrics.totalOrders}
        pendingOrders={metrics.pendingOrders}
        confirmedOrders={metrics.confirmedOrders}
        completedOrders={metrics.completedOrders}
      />

      <OrdersFilterBar
        searchQuery={searchQuery}
        selectedStatus={selectedStatus}
        selectedDate={selectedDate}
        onSearchChange={setSearchQuery}
        onStatusChange={setSelectedStatus}
        onDateChange={setSelectedDate}
        onClearFilters={handleClearFilters}
      />

      {isLoading ? (
        <div className="h-64 rounded-xl bg-surface-card border border-outline-variant animate-pulse" />
      ) : (
        <OrdersTable
          orders={filteredOrders}
          updatingOrderId={updatingOrderId}
          onStatusChange={handleStatusChange}
          onClearFilters={handleClearFilters}
        />
      )}
    </>
  );
}
