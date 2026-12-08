export interface AdminMetric {
  id: string;
  label: string;
  value: string;
  description: string;
  icon: string;
  valueColorClass?: string;
  iconBgClass: string;
}

export interface AdminProductActivity {
  id: string;
  name: string;
  subtitle: string;
  price: string;
  status: "Available" | "Sold Out";
  image: string;
}

export const ADMIN_METRICS: AdminMetric[] = [
  {
    id: "total-products",
    label: "Total Products",
    value: "12",
    description: "Total number of food products",
    icon: "restaurant_menu",
    valueColorClass: "text-on-surface-card",
    iconBgClass: "bg-primary-container text-on-primary-container",
  },
  {
    id: "available-products",
    label: "Available Products",
    value: "11",
    description: "Currently available products",
    icon: "check_circle",
    valueColorClass: "text-primary",
    iconBgClass: "bg-success-container text-on-success-container",
  },
  {
    id: "categories",
    label: "Categories",
    value: "6",
    description: "Total food categories",
    icon: "category",
    valueColorClass: "text-on-surface-card",
    iconBgClass: "bg-accent-soft text-on-accent",
  },
];

export const RECENTLY_ADDED_PRODUCTS: AdminProductActivity[] = [
  {
    id: "lobster-linguine",
    name: "Lobster Linguine",
    subtitle: "Pasta · Added Dec 02, 2026",
    price: "$32.00",
    status: "Available",
    image: "/lobster-linguine2.jpg",
  },
  {
    id: "blood-orange-spritz",
    name: "Blood Orange Spritz",
    subtitle: "Beverages · Added Dec 01, 2026",
    price: "$11.00",
    status: "Available",
    image: "/blood-orange-spritz.jpg",
  },
  {
    id: "burrata-prosciutto",
    name: "Burrata & Prosciutto",
    subtitle: "Pizza · Added Nov 29, 2026",
    price: "$24.00",
    status: "Available",
    image: "/burrata-prosciutto.jpg",
  },
];

export const RECENTLY_UPDATED_PRODUCTS: AdminProductActivity[] = [
  {
    id: "saffron-chicken-bowl",
    name: "Saffron Chicken Bowl",
    subtitle: "Status changed · 2 hours ago",
    price: "$21.00",
    status: "Sold Out",
    image: "/saffron-chicken-bowl.jpg",
  },
  {
    id: "truffle-wagyu-burger",
    name: "Truffle Wagyu Burger",
    subtitle: "Price updated · Yesterday",
    price: "$22.00",
    status: "Available",
    image: "/truffle-wagyu-burger.jpg",
  },
  {
    id: "espresso-tiramisu",
    name: "Espresso Tiramisu",
    subtitle: "Description edited · Nov 30",
    price: "$14.00",
    status: "Available",
    image: "/espresso-tiramisu.jpg",
  },
];
