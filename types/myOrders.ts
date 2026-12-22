export type CustomerOrderStatus =
  | "Pending"
  | "Confirmed"
  | "Preparing"
  | "Out for Delivery"
  | "Delivered"
  | "Cancelled";

export type OrderFilterTab = "All" | "Active" | "Delivered" | "Cancelled";

export type OrderSortOption = "newest" | "oldest";

export interface CustomerOrderItem {
  id: string;
  name: string;
  price: number;
  quantity: number;
  image: string;
}

export interface CustomerOrderRecord {
  id: string;
  orderNumber: string;
  placedAt: string;
  createdAtIso: string;
  status: CustomerOrderStatus;
  paymentMethod: string;
  grandTotal: number;
  items: CustomerOrderItem[];
  extraItemsCount?: number;
  statusMessage?: string;
}
