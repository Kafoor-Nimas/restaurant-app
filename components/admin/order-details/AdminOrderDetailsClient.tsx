"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { useAdminTopbar } from "@/components/admin/AdminShell";
import {
  AdminOrderStatus,
  ORDER_STATUS_BADGE_CLASSES,
} from "@/types/adminOrders";
import { AdminOrderDetailRecord } from "@/types/adminOrderDetails";
import StatusFeedbackBanner from "./StatusFeedbackBanner";
import AdminOrderedProductsCard from "./AdminOrderedProductsCard";
import AdminPaymentSummaryCard from "./AdminPaymentSummaryCard";
import OrderStatusManagementCard from "./OrderStatusManagementCard";
import AdminCustomerInfoCard from "./AdminCustomerInfoCard";
import AdminOrderHistoryTimeline from "./AdminOrderHistoryTimeline";
import StatusConfirmModal from "./StatusConfirmModal";

interface AdminOrderDetailsClientProps {
  initialOrder: AdminOrderDetailRecord;
}

export default function AdminOrderDetailsClient({
  initialOrder,
}: AdminOrderDetailsClientProps) {
  const topbarContext = useAdminTopbar();
  const [order, setOrder] = useState<AdminOrderDetailRecord>(initialOrder);
  const [selectedStatus, setSelectedStatus] = useState<AdminOrderStatus>(
    initialOrder.status === "Pending" ? "Confirmed" : initialOrder.status,
  );
  const [isConfirmOpen, setIsConfirmOpen] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [showFeedback, setShowFeedback] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  useEffect(() => {
    if (!topbarContext) return;

    topbarContext.setTopbarOverride({
      title: "Order Details",
      subtitle: `${order.orderReference} · ${order.placedAt}`,
      rightAction: (
        <div className="flex items-center gap-3">
          <span
            className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full font-label text-label-md ${ORDER_STATUS_BADGE_CLASSES[order.status]}`}
          >
            {order.status}
          </span>
          <Link
            href="/admin/orders"
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded border border-outline-variant text-on-surface hover:border-primary hover:text-primary font-label text-label-md transition-colors"
          >
            <span
              className="material-symbols-outlined text-title-md"
              aria-hidden="true"
            >
              arrow_back
            </span>
            <span>Back to Orders</span>
          </Link>
        </div>
      ),
    });

    return () => {
      topbarContext.setTopbarOverride({});
    };
  }, [topbarContext, order.orderReference, order.placedAt, order.status]);

  const handleConfirmUpdate = async () => {
    setIsSaving(true);
    setErrorMessage(null);

    try {
      const res = await fetch(`/api/orders/${order.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status: selectedStatus }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || "Failed to update order status");
      }

      if (data.order) {
        setOrder(data.order);
      }

      setIsConfirmOpen(false);
      setShowFeedback(true);
    } catch (error) {
      console.error("Order status update error:", error);
      setErrorMessage(
        error instanceof Error
          ? error.message
          : "Failed to update order status",
      );
      setIsConfirmOpen(false);
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <>
      {errorMessage && (
        <div className="p-4 rounded-lg bg-danger-container text-on-danger-container font-label text-label-md flex items-center justify-between">
          <span>{errorMessage}</span>
          <button
            type="button"
            onClick={() => setErrorMessage(null)}
            className="underline cursor-pointer"
          >
            Dismiss
          </button>
        </div>
      )}

      {showFeedback && (
        <StatusFeedbackBanner
          customerEmail={order.customer.email}
          onDismiss={() => setShowFeedback(false)}
        />
      )}

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-7 flex flex-col gap-6">
          <AdminOrderedProductsCard items={order.items} />
          <AdminPaymentSummaryCard
            subtotal={order.subtotal}
            deliveryFee={order.deliveryFee}
            grandTotal={order.grandTotal}
            paymentMethod={order.paymentMethod}
            paymentStatus={order.paymentStatus}
          />
        </div>

        <div className="lg:col-span-5 flex flex-col gap-6">
          <OrderStatusManagementCard
            currentStatus={order.status}
            selectedStatus={selectedStatus}
            isSaving={isSaving}
            onSelectStatus={setSelectedStatus}
            onRequestSave={() => setIsConfirmOpen(true)}
          />

          <AdminCustomerInfoCard customer={order.customer} />

          <AdminOrderHistoryTimeline entries={order.history} />
        </div>
      </div>

      <StatusConfirmModal
        isOpen={isConfirmOpen}
        nextStatus={selectedStatus}
        isSubmitting={isSaving}
        onCancel={() => setIsConfirmOpen(false)}
        onConfirm={handleConfirmUpdate}
      />
    </>
  );
}
