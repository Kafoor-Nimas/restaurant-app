export type OrderStatus =
  | "Pending"
  | "Confirmed"
  | "Preparing"
  | "Out for Delivery"
  | "Delivered"
  | "Cancelled";

export interface OrderedProductItem {
  id: string;
  name: string;
  price: number;
  quantity: number;
  image: string;
}

export interface OrderConfirmationDetails {
  id: string;
  orderReference: string;
  placedAt: string;
  status: OrderStatus;
  customer: {
    name: string;
    phone: string;
    email: string;
    deliveryAddress: string;
  };
  paymentMethod: string;
  subtotal: number;
  deliveryFee: number;
  grandTotal: number;
  items: OrderedProductItem[];
}
