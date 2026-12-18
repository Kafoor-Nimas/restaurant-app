import nodemailer from "nodemailer";
import { IOrder, OrderStatus } from "@/models/Order";
import { formatCurrency } from "@/lib/currency";

function getTransporter() {
  const host = process.env.SMTP_HOST;
  const port = Number(process.env.SMTP_PORT || 587);
  const user = process.env.SMTP_USER;
  const pass = process.env.SMTP_PASS;

  if (!host || !user || !pass) {
    return null;
  }

  return nodemailer.createTransport({
    host,
    port,
    secure: port === 465,
    auth: { user, pass },
  });
}

const APP_URL = process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000";

export async function sendOrderPlacedEmails(order: IOrder): Promise<void> {
  const transporter = getTransporter();
  if (!transporter) {
    console.warn("SMTP not configured — skipping order placed emails.");
    return;
  }

  const from = `"SAVORÉ Restaurant" <${process.env.SMTP_USER}>`;
  const trackingUrl = `${APP_URL}/order-tracking/${order._id}`;
  const adminUrl = `${APP_URL}/admin/orders/${order._id}`;

  const itemsHtml = order.items
    .map(
      (item) => `
      <tr>
        <td style="padding:8px 0;border-bottom:1px solid #E5E2D9;">${item.name} × ${item.quantity}</td>
        <td style="padding:8px 0;border-bottom:1px solid #E5E2D9;text-align:right;">${formatCurrency(item.price * item.quantity)}</td>
      </tr>`,
    )
    .join("");

  // Customer confirmation email
  await transporter.sendMail({
    from,
    to: order.customerEmail,
    subject: `Order Confirmed — ${order.orderNumber} | SAVORÉ`,
    html: `
      <div style="font-family:Arial,sans-serif;max-width:600px;margin:0 auto;color:#292923;">
        <h2 style="color:#203B2E;">Thank you for your order, ${order.customerName}!</h2>
        <p>Your Cash on Delivery order <strong>${order.orderNumber}</strong> has been received and is currently <strong>${order.status}</strong>.</p>
        <table style="width:100%;border-collapse:collapse;margin:16px 0;">
          ${itemsHtml}
          <tr>
            <td style="padding:8px 0;">Delivery Fee</td>
            <td style="padding:8px 0;text-align:right;">${formatCurrency(order.deliveryFee)}</td>
          </tr>
          <tr>
            <td style="padding:12px 0;font-weight:bold;">Grand Total (COD)</td>
            <td style="padding:12px 0;font-weight:bold;text-align:right;color:#203B2E;">${formatCurrency(order.grandTotal)}</td>
          </tr>
        </table>
        <p><strong>Delivery Address:</strong> ${order.deliveryAddress}</p>
        <p><a href="${trackingUrl}" style="display:inline-block;background:#203B2E;color:#fff;padding:10px 18px;border-radius:8px;text-decoration:none;">Track Your Order</a></p>
      </div>
    `,
  });

  // Admin notification email
  const adminEmail = process.env.ADMIN_NOTIFICATION_EMAIL || process.env.SMTP_USER;
  if (adminEmail) {
    await transporter.sendMail({
      from,
      to: adminEmail,
      subject: `New Order ${order.orderNumber} (${formatCurrency(order.grandTotal)})`,
      html: `
        <div style="font-family:Arial,sans-serif;max-width:600px;margin:0 auto;color:#292923;">
          <h2 style="color:#203B2E;">New Guest Order Received</h2>
          <p><strong>Order:</strong> ${order.orderNumber}</p>
          <p><strong>Customer:</strong> ${order.customerName} (${order.customerPhone})</p>
          <p><strong>Address:</strong> ${order.deliveryAddress}</p>
          <p><strong>Total:</strong> ${formatCurrency(order.grandTotal)} (Cash on Delivery)</p>
          <p><a href="${adminUrl}" style="display:inline-block;background:#203B2E;color:#fff;padding:10px 18px;border-radius:8px;text-decoration:none;">View in Admin Panel</a></p>
        </div>
      `,
    });
  }
}

export async function sendOrderStatusUpdateEmail(
  order: IOrder,
  newStatus: OrderStatus,
): Promise<void> {
  const transporter = getTransporter();
  if (!transporter) {
    console.warn("SMTP not configured — skipping status update email.");
    return;
  }

  const trackingUrl = `${APP_URL}/order-tracking/${order._id}`;

  await transporter.sendMail({
    from: `"SAVORÉ Restaurant" <${process.env.SMTP_USER}>`,
    to: order.customerEmail,
    subject: `Order ${order.orderNumber} is now ${newStatus} | SAVORÉ`,
    html: `
      <div style="font-family:Arial,sans-serif;max-width:600px;margin:0 auto;color:#292923;">
        <h2 style="color:#203B2E;">Order Status Update</h2>
        <p>Hi ${order.customerName},</p>
        <p>Your SAVORÉ order <strong>${order.orderNumber}</strong> has been updated to: <strong style="color:#203B2E;">${newStatus}</strong>.</p>
        <p><a href="${trackingUrl}" style="display:inline-block;background:#203B2E;color:#fff;padding:10px 18px;border-radius:8px;text-decoration:none;">Track Order Status</a></p>
      </div>
    `,
  });
}
