import { IOrder } from "@/models/Order";
import { OrderConfirmationDetails } from "@/types/orderConfirmation";
import {
  TrackedOrderDetails,
  TrackingTimelineStep,
} from "@/types/orderTracking";
import { AdminOrderRecord } from "@/types/adminOrders";
import { AdminOrderDetailRecord } from "@/types/adminOrderDetails";

const STATUS_ICONS: Record<string, string> = {
  Pending: "schedule",
  Confirmed: "check_circle",
  Preparing: "skillet",
  "Out for Delivery": "local_shipping",
  Delivered: "package_2",
  Cancelled: "cancel",
};

function formatDateTime(date: Date): string {
  return new Date(date).toLocaleString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    hour: "numeric",
    minute: "2-digit",
  });
}

function formatTime(date: Date): string {
  return new Date(date).toLocaleTimeString("en-US", {
    hour: "numeric",
    minute: "2-digit",
  });
}

export function mapToConfirmation(order: IOrder): OrderConfirmationDetails {
  return {
    id: String(order._id),
    orderReference: order.orderNumber,
    placedAt: formatDateTime(order.createdAt),
    status: order.status,
    customer: {
      name: order.customerName,
      phone: order.customerPhone,
      email: order.customerEmail,
      deliveryAddress: order.deliveryAddress,
    },
    paymentMethod: order.paymentMethod,
    subtotal: order.subtotal,
    deliveryFee: order.deliveryFee,
    grandTotal: order.grandTotal,
    items: order.items.map((item) => ({
      id: item.productId,
      name: item.name,
      price: item.price,
      quantity: item.quantity,
      image: item.image,
    })),
  };
}

export function mapToTrackedOrder(order: IOrder): TrackedOrderDetails {
  const historyMap = new Map(
    (order.history || []).map((entry) => [entry.status, entry]),
  );

  const steps: TrackingTimelineStep[] = (
    [
      "Pending",
      "Confirmed",
      "Preparing",
      "Out for Delivery",
      "Delivered",
    ] as const
  ).map((status) => {
    const entry = historyMap.get(status);
    return {
      status,
      label: status,
      icon: STATUS_ICONS[status] || "schedule",
      timestamp: entry ? formatTime(entry.timestamp) : undefined,
      note: status === "Preparing" && entry ? "In Kitchen" : undefined,
    };
  });

  return {
    id: String(order._id),
    orderReference: order.orderNumber,
    placedAt: formatDateTime(order.createdAt),
    currentStatus: order.status,
    timeline: steps,
    customer: {
      name: order.customerName,
      phone: order.customerPhone,
      deliveryAddress: order.deliveryAddress,
    },
    paymentMethod: order.paymentMethod,
    deliveryFee: order.deliveryFee,
    grandTotal: order.grandTotal,
    items: order.items.map((item) => ({
      id: item.productId,
      name: item.name,
      price: item.price,
      quantity: item.quantity,
      image: item.image,
    })),
  };
}

export function mapToAdminOrderRow(order: IOrder): AdminOrderRecord {
  return {
    id: String(order._id),
    orderNumber: order.orderNumber,
    customerName: order.customerName,
    phone: order.customerPhone,
    totalAmount: order.grandTotal,
    paymentMethod: "COD",
    status: order.status,
    createdAt: new Date(order.createdAt).toISOString().split("T")[0],
  };
}

export function mapToAdminOrderDetail(order: IOrder): AdminOrderDetailRecord {
  return {
    id: String(order._id),
    orderReference: order.orderNumber,
    placedAt: formatDateTime(order.createdAt),
    status: order.status,
    paymentStatus: order.paymentStatus,
    paymentMethod: order.paymentMethod,
    subtotal: order.subtotal,
    deliveryFee: order.deliveryFee,
    grandTotal: order.grandTotal,
    customer: {
      name: order.customerName,
      phone: order.customerPhone,
      email: order.customerEmail,
      deliveryAddress: order.deliveryAddress,
      instructions: order.deliveryInstructions || undefined,
    },
    items: order.items.map((item) => ({
      id: item.productId,
      name: item.name,
      unitPrice: item.price,
      quantity: item.quantity,
      image: item.image,
    })),
    history: [...(order.history || [])]
      .reverse()
      .map((entry, idx) => ({
        id: `hist-${idx}-${entry.status}`,
        status: entry.status,
        timestamp: formatDateTime(entry.timestamp),
        actor: entry.actor || "System",
        note: entry.note || "",
        icon: STATUS_ICONS[entry.status] || "check",
      })),
  };
}
