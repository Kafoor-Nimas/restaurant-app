export interface AdminCategoryItem {
  id: string;
  name: string;
  productCount: number;
  image: string;
}

export const DEFAULT_CATEGORY_IMAGE = "/heritage-cheeseburger.jpg";

export interface AdminCategoryItem {
  id: string;
  name: string;
  description?: string;
  image: string;
  isActive: boolean;
  productCount: number;
}

// export const INITIAL_ADMIN_CATEGORIES: AdminCategoryItem[] = [
//   {
//     id: "burgers",
//     name: "Burgers",
//     productCount: 2,
//     image: "/heritage-cheeseburger.jpg",
//   },
//   {
//     id: "pizza",
//     name: "Pizza",
//     productCount: 2,
//     image: "/wood-fired-margherita.jpg",
//   },
//   {
//     id: "pasta",
//     name: "Pasta",
//     productCount: 2,
//     image: "/truffle-tagliatelle.jpg",
//   },
//   {
//     id: "rice-and-meals",
//     name: "Rice and Meals",
//     productCount: 3,
//     image: "/saffron-chicken-bowl.jpg",
//   },
//   {
//     id: "desserts",
//     name: "Desserts",
//     productCount: 2,
//     image: "/dark-chocolate-tart.jpg",
//   },
//   {
//     id: "beverages",
//     name: "Beverages",
//     productCount: 1,
//     image: "/blood-orange-spritz.jpg",
//   },
// ];
