export type ProductCategory = string;

export type ProductAvailability = "Available" | "Sold Out";

export interface AdminProduct {
  id: string;
  name: string;
  category: ProductCategory;
  price: number;
  availability: ProductAvailability;
  createdDate: string;
  image: string;
}

// export const ADMIN_PRODUCT_CATEGORIES: ("All" | ProductCategory)[] = [
//   "All",
//   "Burgers",
//   "Pizza",
//   "Pasta",
//   "Rice and Meals",
//   "Desserts",
//   "Beverages",
// ];

// export const INITIAL_ADMIN_PRODUCTS: AdminProduct[] = [
//   {
//     id: "truffle-wagyu-burger",
//     name: "Truffle Wagyu Burger",
//     category: "Burgers",
//     price: 22.0,
//     availability: "Available",
//     createdDate: "Nov 18, 2026",
//     image: "/truffle-wagyu-burger.jpg",
//   },
//   {
//     id: "burrata-prosciutto",
//     name: "Burrata & Prosciutto",
//     category: "Pizza",
//     price: 24.0,
//     availability: "Available",
//     createdDate: "Nov 29, 2026",
//     image: "/burrata-prosciutto.jpg",
//   },
//   {
//     id: "lobster-linguine",
//     name: "Lobster Linguine",
//     category: "Pasta",
//     price: 32.0,
//     availability: "Available",
//     createdDate: "Dec 02, 2026",
//     image: "/lobster-linguine.jpg",
//   },
//   {
//     id: "saffron-chicken-bowl",
//     name: "Saffron Chicken Bowl",
//     category: "Rice and Meals",
//     price: 21.0,
//     availability: "Sold Out",
//     createdDate: "Nov 14, 2026",
//     image: "/saffron-chicken-bowl.jpg",
//   },
//   {
//     id: "espresso-tiramisu",
//     name: "Espresso Tiramisu",
//     category: "Desserts",
//     price: 14.0,
//     availability: "Available",
//     createdDate: "Nov 10, 2026",
//     image: "/espresso-tiramisu.jpg",
//   },
//   {
//     id: "blood-orange-spritz",
//     name: "Blood Orange Spritz",
//     category: "Beverages",
//     price: 11.0,
//     availability: "Available",
//     createdDate: "Dec 01, 2026",
//     image: "/blood-orange-spritz.jpg",
//   },
// ];
