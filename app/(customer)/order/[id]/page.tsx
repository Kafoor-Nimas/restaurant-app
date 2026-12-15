import { Suspense } from "react";
import type { Metadata } from "next";
import { OrderConfirmationDetails } from "@/types/orderConfirmation";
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

const SAMPLE_ORDER: OrderConfirmationDetails = {
  id: "SAV-2026-001",
  orderReference: "SAV-2026-001",
  placedAt: "Dec 14, 2026 · 12:30 PM",
  status: "Pending",
  customer: {
    name: "Kasun Perera",
    phone: "0771234567",
    email: "kasun@example.com",
    deliveryAddress: "No. 25, Colombo Road, Sri Lanka",
  },
  paymentMethod: "Cash on Delivery",
  subtotal: 47.5,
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

async function OrderDynamicContent({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  // Replace with MongoDB Order.findById(id) lookup once Order model is connected
  const order: OrderConfirmationDetails = {
    ...SAMPLE_ORDER,
    id: id || SAMPLE_ORDER.id,
    orderReference: id || SAMPLE_ORDER.orderReference,
  };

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
