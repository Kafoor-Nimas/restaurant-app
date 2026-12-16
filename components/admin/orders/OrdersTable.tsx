import Link from "next/link";
import { formatCurrency } from "@/lib/currency";
import {
  AdminOrderRecord,
  AdminOrderStatus,
  ALL_ORDER_STATUSES,
  ORDER_STATUS_BADGE_CLASSES,
} from "@/types/adminOrders";

interface OrdersTableProps {
  orders: AdminOrderRecord[];
  updatingOrderId: string | null;
  onStatusChange: (orderId: string, newStatus: AdminOrderStatus) => void;
  onClearFilters: () => void;
}

export default function OrdersTable({
  orders,
  updatingOrderId,
  onStatusChange,
  onClearFilters,
}: OrdersTableProps) {
  return (
    <section
      aria-label="Customer orders"
      className="bg-surface-card rounded-xl border border-outline-variant shadow-sm overflow-hidden"
    >
      {orders.length > 0 ? (
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-outline-variant bg-surface-muted">
                <th className="px-5 py-3.5 font-label text-label-md text-on-surface-muted uppercase tracking-wider">
                  Order ID
                </th>
                <th className="px-5 py-3.5 font-label text-label-md text-on-surface-muted uppercase tracking-wider">
                  Customer
                </th>
                <th className="px-5 py-3.5 font-label text-label-md text-on-surface-muted uppercase tracking-wider">
                  Phone Number
                </th>
                <th className="px-5 py-3.5 font-label text-label-md text-on-surface-muted uppercase tracking-wider">
                  Total Amount
                </th>
                <th className="px-5 py-3.5 font-label text-label-md text-on-surface-muted uppercase tracking-wider">
                  Payment
                </th>
                <th className="px-5 py-3.5 font-label text-label-md text-on-surface-muted uppercase tracking-wider">
                  Order Status
                </th>
                <th className="px-5 py-3.5 font-label text-label-md text-on-surface-muted uppercase tracking-wider text-center">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-outline-variant">
              {orders.map((order) => (
                <tr
                  key={order.id}
                  className="hover:bg-surface/60 transition-colors"
                >
                  <td className="px-5 py-4 font-title text-title-md text-on-surface-card tabular-nums">
                    {order.orderNumber}
                  </td>
                  <td className="px-5 py-4 font-body text-body-md text-on-surface-card">
                    {order.customerName}
                  </td>
                  <td className="px-5 py-4 font-body text-body-sm text-on-surface-muted tabular-nums">
                    {order.phone}
                  </td>
                  <td className="px-5 py-4 font-title text-title-md text-primary tabular-nums">
                    {formatCurrency(order.totalAmount)}
                  </td>
                  <td className="px-5 py-4 font-label text-label-md text-on-surface-muted">
                    {order.paymentMethod}
                  </td>
                  <td className="px-5 py-4">
                    <select
                      aria-label={`Change status for order ${order.orderNumber}`}
                      value={order.status}
                      disabled={updatingOrderId === order.id}
                      onChange={(e) =>
                        onStatusChange(
                          order.id,
                          e.target.value as AdminOrderStatus,
                        )
                      }
                      className={`rounded-full border-0 pl-3 pr-8 py-1 font-label text-label-md cursor-pointer focus:ring-2 focus:ring-primary/30 disabled:opacity-60 ${ORDER_STATUS_BADGE_CLASSES[order.status]}`}
                    >
                      {ALL_ORDER_STATUSES.map((status) => (
                        <option key={status} value={status}>
                          {status}
                        </option>
                      ))}
                    </select>
                  </td>
                  <td className="px-5 py-4 text-center">
                    <Link
                      href={`/admin/orders/${order.id}`}
                      aria-label={`View order details for ${order.orderNumber}`}
                      title="View Details"
                      className="inline-flex items-center justify-center w-9 h-9 rounded border border-primary text-primary hover:bg-primary hover:text-on-primary transition-colors"
                    >
                      <span
                        className="material-symbols-outlined text-title-md"
                        aria-hidden="true"
                      >
                        visibility
                      </span>
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <div className="py-14 px-6 text-center flex flex-col items-center gap-3">
          <div className="w-12 h-12 rounded-full bg-surface-muted text-on-surface-muted flex items-center justify-center">
            <span
              className="material-symbols-outlined text-headline-sm"
              aria-hidden="true"
            >
              receipt_long
            </span>
          </div>
          <h2 className="font-headline text-headline-sm text-on-surface-card">
            No matching orders
          </h2>
          <p className="font-body text-body-sm text-on-surface-muted max-w-md">
            No customer orders matched your current search or filter criteria.
          </p>
          <button
            type="button"
            onClick={onClearFilters}
            className="mt-1 min-h-[40px] px-4 py-2 rounded-lg border border-primary text-primary hover:bg-primary hover:text-on-primary font-label text-label-md transition-colors"
          >
            Reset Filters
          </button>
        </div>
      )}
    </section>
  );
}
