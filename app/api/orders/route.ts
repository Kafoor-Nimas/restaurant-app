import { NextRequest, NextResponse } from "next/server";
import Order from "@/models/Order";
import { DELIVERY_FEE } from "@/lib/currency";
import { mapToAdminOrderRow } from "@/lib/orderMappers";
import connectDB from "@/lib/db";
import { sendOrderPlacedEmails } from "@/lib/nodemailer";

export async function GET() {
  try {
    await connectDB();
    const orders = await Order.find().sort({ createdAt: -1 }).lean();
    return NextResponse.json({
      orders: orders.map((o) => mapToAdminOrderRow(o as never)),
    });
  } catch (error) {
    console.error("GET /api/orders error:", error);
    return NextResponse.json(
      { error: "Failed to fetch orders" },
      { status: 500 },
    );
  }
}

export async function POST(req: NextRequest) {
  try {
    await connectDB();
    const body = await req.json();

    const {
      customerName,
      customerPhone,
      customerEmail,
      deliveryAddress,
      deliveryInstructions = "",
      items,
    } = body;

    if (
      !customerName ||
      !customerPhone ||
      !customerEmail ||
      !deliveryAddress ||
      !Array.isArray(items) ||
      items.length === 0
    ) {
      return NextResponse.json(
        { error: "Missing required order fields or cart items." },
        { status: 400 },
      );
    }

    const subtotal = items.reduce(
      (sum: number, item: { price: number; quantity: number }) =>
        sum + Number(item.price) * Number(item.quantity),
      0,
    );
    const deliveryFee = DELIVERY_FEE;
    const grandTotal = subtotal + deliveryFee;

    const count = await Order.countDocuments();
    const year = new Date().getFullYear();
    const orderNumber = `SAV-${year}-${String(count + 1).padStart(3, "0")}`;

    const order = await Order.create({
      orderNumber,
      customerName: customerName.trim(),
      customerPhone: customerPhone.trim(),
      customerEmail: customerEmail.trim(),
      deliveryAddress: deliveryAddress.trim(),
      deliveryInstructions: deliveryInstructions.trim(),
      paymentMethod: "Cash on Delivery",
      paymentStatus: "Pending",
      status: "Pending",
      items,
      subtotal,
      deliveryFee,
      grandTotal,
      history: [
        {
          status: "Pending",
          timestamp: new Date(),
          actor: "System",
          note: "Guest Cash on Delivery order placed.",
        },
      ],
    });

    // Send emails without blocking the order response if SMTP fails
    sendOrderPlacedEmails(order).catch((err) =>
      console.error("Order email error:", err),
    );

    return NextResponse.json({ order }, { status: 201 });
  } catch (error) {
    console.error("POST /api/orders error:", error);
    return NextResponse.json(
      { error: "Failed to place order." },
      { status: 500 },
    );
  }
}
