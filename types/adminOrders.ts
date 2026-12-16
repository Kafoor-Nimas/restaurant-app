export type AdminOrderStatus =
  | "Pending"
  | "Confirmed"
  | "Preparing"
  | "Out for Delivery"
  | "Delivered"
  | "Cancelled";

export interface AdminOrderRecord {
  id: string;
  orderNumber: string;
  customerName: string;
  phone: string;
  totalAmount: number;
  paymentMethod: "COD";
  status: AdminOrderStatus;
  createdAt: string; // YYYY-MM-DD for date filtering
}

export const ALL_ORDER_STATUSES: AdminOrderStatus[] = [
  "Pending",
  "Confirmed",
  "Preparing",
  "Out for Delivery",
  "Delivered",
  "Cancelled",
];

export const ORDER_STATUS_BADGE_CLASSES: Record<AdminOrderStatus, string> = {
  Pending: "bg-[#FEF3C7] text-[#78350F]",
  Confirmed: "bg-[#E0F2FE] text-[#0C4A6E]",
  Preparing: "bg-[#F3E8FF] text-[#4C1D95]",
  "Out for Delivery": "bg-[#E0F2FE] text-[#0C4A6E]",
  Delivered: "bg-success-container text-on-success-container",
  Cancelled: "bg-danger-container text-on-danger-container",
};
