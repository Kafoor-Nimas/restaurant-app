"use client";

import { useState, useMemo } from "react";
import {
  AdminOrderRecord,
  AdminOrderStatus,
} from "@/types/adminOrders";
import OrderMetricsGrid from "@/components/admin/orders/OrderMetricsGrid";
import OrdersFilterBar from "@/components/admin/orders/OrdersFilterBar";
import OrdersTable from "@/components/admin/orders/OrdersTable";

const INITIAL_SAMPLE_ORDERS: AdminOrderRecord[] = [
  {
    id: "001",
    orderNumber: "#001",
    customerName: "Kasun",
    phone: "0771234567",
    totalAmount: 50.5,
    paymentMethod: "COD",
    status: "Pending",
    createdAt: "2026-12-14",
  },
  {
    id: "002",
    orderNumber: "#002",
    customerName: "Nimali",
    phone: "0714567890",
    totalAmount: 31.5,
    paymentMethod: "COD",
    status: "Preparing",
    createdAt: "2026-12-14",
  },
  {
    id: "003",
    orderNumber: "#003",
    customerName: "Dilshan",
    phone: "0768912345",
    totalAmount: 42.0,
    paymentMethod: "COD",
    status: "Out for Delivery",
    createdAt: "2026-12-14",
  },
  {
    id: "004",
    orderNumber: "#004",
    customerName: "Tharushi",
    phone: "0779876543",
    totalAmount: 29.5,
    paymentMethod: "COD",
    status: "Confirmed",
    createdAt: "2026-12-13",
  },
  {
    id: "005",
    orderNumber: "#005",
    customerName: "Ruwan",
    phone: "0723344556",
    totalAmount: 64.0,
    paymentMethod: "COD",
    status: "Delivered",
    createdAt: "2026-12-13",
  },
  {
    id: "006",
    orderNumber: "#006",
    customerName: "Amaya",
    phone: "0751122334",
    totalAmount: 19.0,
    paymentMethod: "COD",
    status: "Cancelled",
    createdAt: "2026-12-12",
  },
];

export default function AdminOrdersPage() {
  const [orders, setOrders] = useState<AdminOrderRecord[]>(
    INITIAL_SAMPLE_ORDERS,
  );
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedStatus, setSelectedStatus] = useState<
    AdminOrderStatus | "All"
  >("All");
  const [selectedDate, setSelectedDate] = useState("");
  const [updatingOrderId, setUpdatingOrderId] = useState<string | null>(null);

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
    setOrders((prev) =>
      prev.map((order) =>
        order.id === orderId ? { ...order, status: newStatus } : order,
      ),
    );

    try {
      // Connect to PATCH /api/orders/[id] once your orders API route is ready
      // const res = await fetch(`/api/orders/${orderId}`, {
      //   method: "PATCH",
      //   headers: { "Content-Type": "application/json" },
      //   body: JSON.stringify({ status: newStatus }),
      // });
      // if (!res.ok) throw new Error("Failed to update order status");
    } catch {
      setOrders(previousOrders);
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

      <OrdersTable
        orders={filteredOrders}
        updatingOrderId={updatingOrderId}
        onStatusChange={handleStatusChange}
        onClearFilters={handleClearFilters}
      />
    </>
  );
}
