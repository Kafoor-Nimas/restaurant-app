import { Suspense } from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { connection } from "next/server";
import mongoose from "mongoose";
import connectDB from "@/lib/db";
import Order from "@/models/Order";
import { mapToTrackedOrder } from "@/lib/orderMappers";
import OrderTrackingHeader from "@/components/order-tracking/OrderTrackingHeader";
import OrderStatusTimeline from "@/components/order-tracking/OrderStatusTimeline";
import TrackedProductsCard from "@/components/order-tracking/TrackedProductsCard";
import TrackingDeliverySidebar from "@/components/order-tracking/TrackingDeliverySidebar";

export const metadata: Metadata = {
  title: "SAVORÉ — Track Your Order",
  description: "Track your SAVORÉ Cash on Delivery order status in real time.",
};

interface OrderTrackingPageProps {
  params: Promise<{ id: string }>;
}

async function OrderTrackingContent({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  await connection();
  const { id } = await params;
  await connectDB();

  const doc = mongoose.Types.ObjectId.isValid(id)
    ? await Order.findById(id).lean()
    : await Order.findOne({ orderNumber: id }).lean();

  if (!doc) {
    notFound();
  }

  const order = mapToTrackedOrder(doc as never);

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

export default function OrderTrackingPage({ params }: OrderTrackingPageProps) {
  return (
    <div className="py-10 lg:py-16 bg-surface text-on-surface">
      <div className="max-w-[1400px] mx-auto px-6 flex flex-col gap-8">
        <Suspense fallback={<OrderTrackingSkeleton />}>
          <OrderTrackingContent params={params} />
        </Suspense>
      </div>
    </div>
  );
}
