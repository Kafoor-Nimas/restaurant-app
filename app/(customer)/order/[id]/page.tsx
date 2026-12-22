import { Suspense } from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { connection } from "next/server";
import mongoose from "mongoose";
import connectDB from "@/lib/db";
import Order from "@/models/Order";
import { mapToConfirmation } from "@/lib/orderMappers";
import OrderSuccessHeader from "@/components/order-confirmation/OrderSuccessHeader";
import OrderReferenceCard from "@/components/order-confirmation/OrderReferenceCard";
import OrderNextStepsNotice from "@/components/order-confirmation/OrderNextStepsNotice";
import OrderCustomerAndPayment from "@/components/order-confirmation/OrderCustomerAndPayment";
import OrderedProductsList from "@/components/order-confirmation/OrderedProductsList";
import OrderConfirmationActions from "@/components/order-confirmation/OrderConfirmationActions";

export const metadata: Metadata = {
  title: "SAVORÉ — Order Confirmation",
  description:
    "Your SAVORÉ Cash on Delivery order has been placed. View your order reference, delivery details, and ordered items.",
};

interface OrderConfirmationPageProps {
  params: Promise<{ id: string }>;
}

async function OrderDynamicContent({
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

  const order = mapToConfirmation(doc as never);

  return (
    <>
      <OrderReferenceCard
        orderReference={order.orderReference}
        placedAt={order.placedAt}
        status={order.status}
      />

      <OrderNextStepsNotice />

      <OrderCustomerAndPayment
        customer={order.customer}
        paymentMethod={order.paymentMethod}
        grandTotal={order.grandTotal}
      />

      <OrderedProductsList
        items={order.items}
        subtotal={order.subtotal}
        deliveryFee={order.deliveryFee}
        grandTotal={order.grandTotal}
      />

      <OrderConfirmationActions orderId={order.id} />
    </>
  );
}

function OrderDetailsSkeleton() {
  return (
    <div className="flex flex-col gap-6 animate-pulse">
      <div className="h-24 rounded-xl bg-surface-muted" />
      <OrderNextStepsNotice />
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        <div className="h-44 rounded-xl bg-surface-muted" />
        <div className="h-44 rounded-xl bg-surface-muted" />
      </div>
      <div className="h-56 rounded-xl bg-surface-muted" />
    </div>
  );
}

export default function OrderConfirmationPage({
  params,
}: OrderConfirmationPageProps) {
  return (
    <div className="py-10 lg:py-16 bg-surface text-on-surface">
      <div className="max-w-[800px] mx-auto px-6">
        <article className="bg-surface-card text-on-surface-card rounded-xl border border-outline-variant shadow-sm overflow-hidden flex flex-col">
          <OrderSuccessHeader />

          <div className="p-6 sm:p-10 flex flex-col gap-8">
            <Suspense fallback={<OrderDetailsSkeleton />}>
              <OrderDynamicContent params={params} />
            </Suspense>
          </div>
        </article>
      </div>
    </div>
  );
}
