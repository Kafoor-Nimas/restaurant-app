import { Suspense } from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { connection } from "next/server";
import mongoose from "mongoose";
import connectDB from "@/lib/db";
import Order from "@/models/Order";
import { mapToAdminOrderDetail } from "@/lib/orderMappers";
import AdminOrderDetailsClient from "@/components/admin/order-details/AdminOrderDetailsClient";

export const metadata: Metadata = {
  title: "SAVORÉ ADMIN — Order Details",
  description:
    "Inspect order items, customer contact details, payment summary, and update order status.",
};

interface AdminOrderDetailsPageProps {
  params: Promise<{ id: string }>;
}

async function AdminOrderDetailsLoader({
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

  const order = mapToAdminOrderDetail(doc as never);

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
