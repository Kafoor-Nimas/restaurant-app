import { Suspense } from "react";
import type { Metadata } from "next";
import { AdminOrderDetailRecord } from "@/types/adminOrderDetails";
import AdminOrderDetailsClient from "@/components/admin/order-details/AdminOrderDetailsClient";

export const metadata: Metadata = {
  title: "SAVORÉ ADMIN — Order Details",
  description:
    "Inspect order items, customer contact details, payment summary, and update order status.",
};

interface AdminOrderDetailsPageProps {
  params: Promise<{ id: string }>;
}

const SAMPLE_ADMIN_ORDER_DETAIL: AdminOrderDetailRecord = {
  id: "001",
  orderReference: "SAV-2026-001",
  placedAt: "Dec 14, 2026 at 12:30 PM",
  status: "Pending",
  paymentStatus: "Pending",
  paymentMethod: "Cash on Delivery",
  subtotal: 47.5,
  deliveryFee: 3.0,
  grandTotal: 50.5,
  customer: {
    name: "Kasun Perera",
    phone: "0771234567",
    email: "kasun@example.com",
    deliveryAddress: "No. 25, Colombo Road, Sri Lanka",
    instructions: "Call upon arrival at the main gate.",
  },
  items: [
    {
      id: "rice",
      name: "Chicken Fried Rice",
      unitPrice: 12.0,
      quantity: 2,
      image: "/herb-crusted-salmon.jpg",
    },
    {
      id: "kottu",
      name: "Chicken Kottu",
      unitPrice: 14.5,
      quantity: 1,
      image: "/burrata-prosciutto-pizza.jpg",
    },
    {
      id: "lime",
      name: "Fresh Lime Juice",
      unitPrice: 4.5,
      quantity: 2,
      image: "/blood-orange-spritz.jpg",
    },
  ],
  history: [
    {
      id: "hist-1",
      status: "Pending",
      timestamp: "Dec 14, 2026 · 12:30 PM",
      actor: "System",
      note: "Guest Cash on Delivery order placed.",
      icon: "schedule",
    },
  ],
};

async function AdminOrderDetailsLoader({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  // Replace with MongoDB Order.findById(id) lookup once Order model is connected
  const order: AdminOrderDetailRecord = {
    ...SAMPLE_ADMIN_ORDER_DETAIL,
    id: id || SAMPLE_ADMIN_ORDER_DETAIL.id,
    orderReference: id
      ? `SAV-2026-${id}`
      : SAMPLE_ADMIN_ORDER_DETAIL.orderReference,
  };

  return <AdminOrderDetailsClient initialOrder={order} />;
}

function AdminOrderDetailsSkeleton() {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 animate-pulse">
      <div className="lg:col-span-7 flex flex-col gap-6">
        <div className="h-64 rounded-xl bg-surface-card border border-outline-variant" />
        <div className="h-56 rounded-xl bg-surface-card border border-outline-variant" />
      </div>
      <div className="lg:col-span-5 flex flex-col gap-6">
        <div className="h-60 rounded-xl bg-surface-card border border-outline-variant" />
        <div className="h-56 rounded-xl bg-surface-card border border-outline-variant" />
        <div className="h-44 rounded-xl bg-surface-card border border-outline-variant" />
      </div>
    </div>
  );
}

export default function AdminOrderDetailsPage({
  params,
}: AdminOrderDetailsPageProps) {
  return (
    <Suspense fallback={<AdminOrderDetailsSkeleton />}>
      <AdminOrderDetailsLoader params={params} />
    </Suspense>
  );
}
