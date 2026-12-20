import { NextRequest, NextResponse } from "next/server";
import mongoose from "mongoose";
import Order, { OrderStatus } from "@/models/Order";
import { mapToAdminOrderDetail } from "@/lib/orderMappers";
import connectDB from "@/lib/db";
import { sendOrderStatusUpdateEmail } from "@/lib/nodemailer";

const VALID_STATUSES: OrderStatus[] = [
  "Pending",
  "Confirmed",
  "Preparing",
  "Out for Delivery",
  "Delivered",
  "Cancelled",
];

async function findOrderByIdOrRef(id: string) {
  if (mongoose.Types.ObjectId.isValid(id)) {
    const byId = await Order.findById(id);
    if (byId) return byId;
  }
  return Order.findOne({ orderNumber: id });
}

export async function GET(
  _req: NextRequest,
  { params }: { params: Promise<{ id: string }> },
) {
  try {
    await connectDB();
    const { id } = await params;
    const order = await findOrderByIdOrRef(id);

    if (!order) {
      return NextResponse.json({ error: "Order not found" }, { status: 404 });
    }
    // Converts the order into the required format and sends it to the frontend
    return NextResponse.json({ order: mapToAdminOrderDetail(order) });
  } catch (error) {
    console.error("GET /api/orders/[id] error:", error);
    return NextResponse.json(
      { error: "Failed to fetch order" },
      { status: 500 },
    );
  }
}

export async function PATCH(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> },
) {
  try {
    await connectDB();
    const { id } = await params;
    const { status, actor = "Nimas Kafoor", note } = await req.json();

    if (!VALID_STATUSES.includes(status)) {
      return NextResponse.json(
        { error: "Invalid order status" },
        { status: 400 },
      );
    }

    const order = await findOrderByIdOrRef(id);
    if (!order) {
      return NextResponse.json({ error: "Order not found" }, { status: 404 });
    }

    order.status = status;
    if (status === "Delivered") {
      order.paymentStatus = "Paid";
    }
    order.history.push({
      status,
      timestamp: new Date(),
      actor,
      note: note || "Customer notified by email.",
    });

    await order.save();

    sendOrderStatusUpdateEmail(order, status).catch((err) =>
      console.error("Status email error:", err),
    );

    return NextResponse.json({ order: mapToAdminOrderDetail(order) });
  } catch (error) {
    console.error("PATCH /api/orders/[id] error:", error);
    return NextResponse.json(
      { error: "Failed to update order status" },
      { status: 500 },
    );
  }
}
