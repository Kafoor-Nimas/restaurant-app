import { Suspense } from "react";
import type { Metadata } from "next";
import { TrackedOrderDetails } from "@/types/orderTracking";
import OrderTrackingHeader from "@/components/order-tracking/OrderTrackingHeader";
import OrderStatusTimeline from "@/components/order-tracking/OrderStatusTimeline";
import TrackedProductsCard from "@/components/order-tracking/TrackedProductsCard";
import TrackingDeliverySidebar from "@/components/order-tracking/TrackingDeliverySidebar";

export const metadata: Metadata = {
  title: "SAVORÉ — Track Your Order",
  description:
    "Track your SAVORÉ Cash on Delivery order status in real time.",
};

interface OrderTrackingPageProps {
  params: Promise<{ id: string }>;
}

const SAMPLE_TRACKED_ORDER: TrackedOrderDetails = {
  id: "SAV-2026-001",
  orderReference: "SAV-2026-001",
  placedAt: "Dec 14, 2026 at 12:30 PM",
  currentStatus: "Preparing",
  timeline: [
    {
      status: "Pending",
      label: "Pending",
      icon: "schedule",
      timestamp: "12:30 PM",
    },
    {
      status: "Confirmed",
      label: "Confirmed",
      icon: "check_circle",
      timestamp: "12:34 PM",
    },
    {
      status: "Preparing",
      label: "Preparing",
      icon: "skillet",
      timestamp: "12:38 PM",
      note: "In Kitchen",
    },
    {
      status: "Out for Delivery",
      label: "Out for Delivery",
      icon: "local_shipping",
    },
    {
      status: "Delivered",
      label: "Delivered",
      icon: "package_2",
    },
  ],
  customer: {
    name: "Kasun Perera",
    phone: "0771234567",
    deliveryAddress: "No. 25, Colombo Road, Sri Lanka",
  },
  paymentMethod: "Cash on Delivery",
  deliveryFee: 3.0,
  grandTotal: 50.5,
  items: [
    {
      id: "rice",
      name: "Chicken Fried Rice",
      price: 12.0,
      quantity: 2,
      image: "/herb-crusted-salmon.jpg",
    },
    {
      id: "kottu",
      name: "Chicken Kottu",
      price: 14.5,
      quantity: 1,
      image: "/burrata-prosciutto-pizza.jpg",
    },
    {
      id: "lime",
      name: "Fresh Lime Juice",
      price: 4.5,
      quantity: 2,
      image: "/blood-orange-spritz.jpg",
    },
  ],
};

async function OrderTrackingContent({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  // Replace with MongoDB Order.findById(id) lookup once Order model is connected
  const order: TrackedOrderDetails = {
    ...SAMPLE_TRACKED_ORDER,
    id: id || SAMPLE_TRACKED_ORDER.id,
    orderReference: id || SAMPLE_TRACKED_ORDER.orderReference,
  };

  return (
    <>
      <OrderTrackingHeader
        orderReference={order.orderReference}
        customerName={order.customer.name}
        placedAt={order.placedAt}
        currentStatus={order.currentStatus}
      />

      <OrderStatusTimeline
        currentStatus={order.currentStatus}
        steps={order.timeline}
      />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <TrackedProductsCard
          items={order.items}
          deliveryFee={order.deliveryFee}
          grandTotal={order.grandTotal}
        />

        <TrackingDeliverySidebar
          customer={order.customer}
          paymentMethod={order.paymentMethod}
          grandTotal={order.grandTotal}
        />
      </div>
    </>
  );
}

function OrderTrackingSkeleton() {
  return (
    <div className="flex flex-col gap-8 animate-pulse">
      <div className="h-24 rounded-xl bg-surface-muted" />
      <div className="h-44 rounded-xl bg-surface-muted" />
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-7 h-72 rounded-xl bg-surface-muted" />
        <div className="lg:col-span-5 h-72 rounded-xl bg-surface-muted" />
      </div>
    </div>
  );
}

export default function OrderTrackingPage({
  params,
}: OrderTrackingPageProps) {
  return (
    <div className="py-10 lg:py-16 bg-surface text-on-surface">
      <div className="max-w-[1200px] mx-auto px-6 flex flex-col gap-8">
        <Suspense fallback={<OrderTrackingSkeleton />}>
          <OrderTrackingContent params={params} />
        </Suspense>
      </div>
    </div>
  );
}
