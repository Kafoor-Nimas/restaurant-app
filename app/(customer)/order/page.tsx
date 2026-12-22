"use client";

import { useState, useMemo } from "react";
import { useCart } from "@/context/CartContext";
import {
  CustomerOrderRecord,
  OrderFilterTab,
  OrderSortOption,
} from "@/types/myOrders";
import MyOrdersHeader from "@/components/my-orders/MyOrdersHeader";
import OrderSummaryCards from "@/components/my-orders/OrderSummaryCards";
import ReorderToast from "@/components/my-orders/ReorderToast.tsx";
import OrderCard from "@/components/my-orders/OrderCard.tsx";
import OrderFiltersBar from "@/components/my-orders/OrderFiltersBar.tsx";


const SAMPLE_ORDERS: CustomerOrderRecord[] = [
  {
    id: "SAV-10245",
    orderNumber: "SAV-10245",
    placedAt: "December 21, 2026",
    createdAtIso: "2026-12-21T12:30:00Z",
    status: "Preparing",
    paymentMethod: "Cash on Delivery",
    grandTotal: 43.0,
    extraItemsCount: 2,
    statusMessage: "Your delicious meal is being prepared in our kitchen.",
    items: [
      {
        id: "alfredo",
        name: "Creamy Alfredo Pasta",
        price: 16.5,
        quantity: 2,
        image: "/herb-crusted-salmon.jpg",
      },
      {
        id: "grilled-chicken",
        name: "Grilled Chicken",
        price: 12.5,
        quantity: 1,
        image: "/burrata-prosciutto-pizza.jpg",
      },
    ],
  },
  {
    id: "SAV-10238",
    orderNumber: "SAV-10238",
    placedAt: "December 18, 2026",
    createdAtIso: "2026-12-18T18:15:00Z",
    status: "Delivered",
    paymentMethod: "Cash on Delivery",
    grandTotal: 27.5,
    items: [
      {
        id: "pepperoni",
        name: "Classic Pepperoni Pizza",
        price: 18.5,
        quantity: 1,
        image: "/burrata-prosciutto-pizza.jpg",
      },
      {
        id: "orange-juice",
        name: "Fresh Orange Juice",
        price: 4.5,
        quantity: 2,
        image: "/blood-orange-spritz.jpg",
      },
    ],
  },
  {
    id: "SAV-10231",
    orderNumber: "SAV-10231",
    placedAt: "December 15, 2026",
    createdAtIso: "2026-12-15T19:40:00Z",
    status: "Cancelled",
    paymentMethod: "Cash on Delivery",
    grandTotal: 19.0,
    items: [
      {
        id: "salmon",
        name: "Herb-Crusted Salmon",
        price: 19.0,
        quantity: 1,
        image: "/herb-crusted-salmon.jpg",
      },
    ],
  },
];

function isOrderActive(order: CustomerOrderRecord) {
  return order.status !== "Delivered" && order.status !== "Cancelled";
}

export default function MyOrdersPage() {
  const { addItem } = useCart();
  const [activeTab, setActiveTab] = useState<OrderFilterTab>("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [sortOrder, setSortOrder] = useState<OrderSortOption>("newest");
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const summary = useMemo(() => {
    const active = SAMPLE_ORDERS.filter(isOrderActive).length;
    const completed = SAMPLE_ORDERS.filter(
      (o) => o.status === "Delivered",
    ).length;
    return {
      totalOrders: SAMPLE_ORDERS.length,
      activeOrders: active,
      completedOrders: completed,
    };
  }, []);

  const filteredOrders = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();

    return SAMPLE_ORDERS.filter((order) => {
      const matchesSearch =
        !q || order.orderNumber.toLowerCase().includes(q);

      const matchesTab =
        activeTab === "All" ||
        (activeTab === "Active" && isOrderActive(order)) ||
        (activeTab === "Delivered" && order.status === "Delivered") ||
        (activeTab === "Cancelled" && order.status === "Cancelled");

      return matchesSearch && matchesTab;
    }).sort((a, b) => {
      const dateA = new Date(a.createdAtIso).getTime();
      const dateB = new Date(b.createdAtIso).getTime();
      return sortOrder === "newest" ? dateB - dateA : dateA - dateB;
    });
  }, [activeTab, searchQuery, sortOrder]);

  const activeList = filteredOrders.filter(isOrderActive);
  const previousList = filteredOrders.filter((o) => !isOrderActive(o));

  const handleReorder = (order: CustomerOrderRecord) => {
    order.items.forEach((item) => {
      for (let i = 0; i < item.quantity; i++) {
        addItem({
          id: item.id,
          name: item.name,
          description: "",
          price: item.price,
          image: item.image,
        });
      }
    });

    setToastMessage(`Items from Order #${order.orderNumber} added to your cart.`);
    setTimeout(() => setToastMessage(null), 4000);
  };

  return (
    <div className="pt-10 lg:pt-14 pb-24 bg-surface text-on-surface">
      <div className="max-w-[1400px] mx-auto px-6 flex flex-col gap-8">
        <MyOrdersHeader />

        <OrderSummaryCards
          totalOrders={summary.totalOrders}
          activeOrders={summary.activeOrders}
          completedOrders={summary.completedOrders}
        />

        <OrderFiltersBar
          activeTab={activeTab}
          searchQuery={searchQuery}
          sortOrder={sortOrder}
          onTabChange={setActiveTab}
          onSearchChange={setSearchQuery}
          onSortChange={setSortOrder}
        />

        {activeList.length > 0 && (
          <section aria-label="Active Orders" className="flex flex-col gap-4">
            <h2 className="font-headline text-headline-sm text-on-surface">
              Active Orders
            </h2>
            {activeList.map((order) => (
              <OrderCard key={order.id} order={order} showTracker />
            ))}
          </section>
        )}

        {previousList.length > 0 && (
          <section
            aria-label="Previous Orders"
            className="flex flex-col gap-4"
          >
            <h2 className="font-headline text-headline-sm text-on-surface">
              Previous Orders
            </h2>
            {previousList.map((order) => (
              <OrderCard
                key={order.id}
                order={order}
                onReorder={handleReorder}
              />
            ))}
          </section>
        )}

        {filteredOrders.length === 0 && (
          <div className="bg-surface-card rounded-xl border border-outline-variant p-12 text-center flex flex-col items-center gap-3">
            <p className="font-body text-body-md text-on-surface-muted">
              No orders match your current filter.
            </p>
            <button
              type="button"
              onClick={() => {
                setActiveTab("All");
                setSearchQuery("");
              }}
              className="px-5 py-2.5 rounded border border-primary text-primary hover:bg-primary hover:text-on-primary font-label text-label-md transition-colors"
            >
              Reset Filters
            </button>
          </div>
        )}
      </div>

      <ReorderToast message={toastMessage} />
    </div>
  );
}
