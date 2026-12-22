// app/api/orders/lookup/route.ts
import { NextResponse } from "next/server";
import type { Types } from "mongoose";
import connectDB from "@/lib/db";
import Order from "@/models/Order";
import type { CustomerOrderRecord, CustomerOrderStatus } from "@/types/myOrders";

interface LeanOrderItem {
  _id?: Types.ObjectId | string;
  productId?: Types.ObjectId | string;
  id?: string;
  name: string;
  price: number;
  quantity: number;
  image?: string;
}

interface LeanOrder {
  _id: Types.ObjectId | string;
  orderNumber?: string;
  status: string;
  paymentMethod?: string;
  grandTotal?: number;
  totalAmount?: number;
  createdAt: Date | string;
  items?: LeanOrderItem[];
}

const STATUS_MESSAGES: Record<CustomerOrderStatus, string> = {
  Pending: "We have received your order and will confirm it shortly.",
  Confirmed: "Your order has been confirmed by our kitchen.",
  Preparing: "Your delicious meal is being prepared in our kitchen.",
  "Out for Delivery": "Your order is on the way to your doorstep.",
  Delivered: "Your order has been delivered. Enjoy your meal!",
  Cancelled: "This order was cancelled.",
};

function mapToCustomerOrder(order: LeanOrder): CustomerOrderRecord {
  const created = new Date(order.createdAt);
  const allItems = order.items ?? [];
  const visibleItems = allItems.slice(0, 2);
  const status = (order.status || "Pending") as CustomerOrderStatus;

  return {
    id: order._id.toString(),
    orderNumber: order.orderNumber || order._id.toString().slice(-6).toUpperCase(),
    placedAt: created.toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
    }),
    createdAtIso: created.toISOString(),
    status,
    paymentMethod: order.paymentMethod || "Cash on Delivery",
    grandTotal: order.grandTotal ?? order.totalAmount ?? 0,
    extraItemsCount: allItems.length > 2 ? allItems.length - 2 : undefined,
    statusMessage: STATUS_MESSAGES[status] ?? undefined,
    items: visibleItems.map((item, idx) => ({
      id: (item.productId || item._id || item.id || `${order._id}-${idx}`).toString(),
      name: item.name,
      price: item.price,
      quantity: item.quantity,
      image: item.image || "/herb-crusted-salmon.jpg",
    })),
  };
}

export async function POST(req: Request) {
  try {
    const { email, phone } = (await req.json()) as {
      email?: string;
      phone?: string;
    };

    if (!email) {
      return NextResponse.json(
        { error: "Email is required." },
        { status: 400 },
      );
    }

    await connectDB();

    const orders = await Order.find({
      "customer.email": email.trim().toLowerCase(),
      ...(phone ? { "customer.phone": phone.trim() } : {}),
    })
      .sort({ createdAt: -1 })
      .lean<LeanOrder[]>();

    return NextResponse.json({
      orders: orders.map(mapToCustomerOrder),
    });
  } catch (error) {
    console.error("Order lookup error:", error);
    return NextResponse.json(
      { error: "Failed to fetch orders." },
      { status: 500 },
    );
  }
}
