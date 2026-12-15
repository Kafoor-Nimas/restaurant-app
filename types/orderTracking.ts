export type TrackableOrderStatus =
  | "Pending"
  | "Confirmed"
  | "Preparing"
  | "Out for Delivery"
  | "Delivered"
  | "Cancelled";

export interface TrackingTimelineStep {
  status: Exclude<TrackableOrderStatus, "Cancelled">;
  label: string;
  icon: string;
  timestamp?: string;
  note?: string;
}

export interface TrackedOrderItem {
  id: string;
  name: string;
  price: number;
  quantity: number;
  image: string;
}

export interface TrackedOrderDetails {
  id: string;
  orderReference: string;
  placedAt: string;
  currentStatus: TrackableOrderStatus;
  timeline: TrackingTimelineStep[];
  customer: {
    name: string;
    phone: string;
    deliveryAddress: string;
  };
  paymentMethod: string;
  deliveryFee: number;
  grandTotal: number;
  items: TrackedOrderItem[];
}
