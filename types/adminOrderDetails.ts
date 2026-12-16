import { AdminOrderStatus } from "@/types/adminOrders";

export interface AdminOrderItem {
  id: string;
  name: string;
  unitPrice: number;
  quantity: number;
  image: string;
}

export interface OrderHistoryEntry {
  id: string;
  status: AdminOrderStatus;
  timestamp: string;
  actor: string;
  note: string;
  icon: string;
}

export interface AdminOrderDetailRecord {
  id: string;
  orderReference: string;
  placedAt: string;
  status: AdminOrderStatus;
  paymentStatus: "Pending" | "Paid";
  paymentMethod: string;
  subtotal: number;
  deliveryFee: number;
  grandTotal: number;
  customer: {
    name: string;
    phone: string;
    email: string;
    deliveryAddress: string;
    instructions?: string;
  };
  items: AdminOrderItem[];
  history: OrderHistoryEntry[];
}
