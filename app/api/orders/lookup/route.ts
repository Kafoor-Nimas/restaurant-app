// app/api/orders/lookup/route.ts
import { NextResponse } from "next/server";
import type { Types } from "mongoose";
import connectDB from "@/lib/db";
import Order from "@/models/Order";

interface LeanOrder {
  _id: Types.ObjectId | string;
  orderNumber?: string;
  status: string;
  grandTotal?: number;
  totalAmount?: number;
  createdAt: Date | string;
}

export async function POST(req: Request) {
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
    orders: orders.map((order) => ({
      id: order._id.toString(),
      orderNumber: order.orderNumber || order._id.toString().slice(-6),
      status: order.status,
      grandTotal: order.grandTotal ?? order.totalAmount ?? 0,
      createdAt: order.createdAt,
    })),
  });
}
