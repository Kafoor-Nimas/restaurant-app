export interface Category {
  name: string;
  alt: string;
  image: string;
}

export interface Dish {
  id: string;
  title: string;
  modalTitle: string;
  category: string;
  price: string;
  shortDescription: string;
  fullDescription: string;
  image: string;
  available: boolean;
  featured?: boolean;
}

export interface Feature {
  icon: string;
  title: string;
  description: string;
}

export const CATEGORIES: Category[] = [
  {
    name: "Burgers",
    alt: "Gourmet Burgers",
    image: "/c1.jpg",
  },
  {
    name: "Pizza",
    alt: "Artisanal Pizza",
    image: "/c2.jpg",
  },
  {
    name: "Pasta",
    alt: "Handmade Pasta",
    image: "/c3.jpg",
  },
  {
    name: "Rice and Meals",
    alt: "Rice and Meals",
    image: "/c4.jpg",
  },
  {
    name: "Desserts",
    alt: "Artisan Desserts",
    image: "/c5.jpg",
  },
  {
    name: "Beverages",
    alt: "Craft Beverages",
    image: "/c6.jpg",
  },
];

export const POPULAR_DISHES: Dish[] = [
  {
    id: "truffle-wagyu-burger",
    title: "Truffle Wagyu Burger",
    modalTitle: "Truffle Wagyu Burger",
    category: "Burgers",
    price: "$22.00",
    shortDescription:
      "Seared wagyu beef, aged gruyere, caramelized shallots, and black truffle aioli on brioche.",
    fullDescription:
      "Seared wagyu beef, aged gruyere cheese, caramelized shallots, wild arugula, and house-made black truffle aioli on a toasted butter brioche bun.",
    image: "/truffle-wagyu-burger.jpg",
    available: true,
    featured: true,
  },
  {
    id: "burrata-prosciutto-pizza",
    title: "Burrata & Prosciutto",
    modalTitle: "Burrata & Prosciutto Pizza",
    category: "Pizza",
    price: "$24.00",
    shortDescription:
      "48-hour sourdough crust, San Marzano tomato sauce, creamy burrata, and prosciutto di Parma.",
    fullDescription:
      "Hand-stretched 48-hour sourdough crust blistered in our wood-fired oven, topped with San Marzano tomatoes, creamy pugliese burrata, prosciutto di Parma, and wild arugula.",
    image: "/burrata-prosciutto-pizza.jpg",
    available: true,
  },
  {
    id: "lobster-linguine",
    title: "Lobster Linguine",
    modalTitle: "Butter-Poached Lobster Linguine",
    category: "Pasta",
    price: "$32.00",
    shortDescription:
      "Fresh egg linguine, butter-poached Atlantic lobster, sweet cherry tomatoes, and basil.",
    fullDescription:
      "House-made bronze-die egg linguine tossed with butter-poached Atlantic lobster tail, confit cherry tomatoes, garlic white wine reduction, and sweet basil.",
    image: "/lobster-linguine.jpg",
    available: true,
  },
  {
    id: "espresso-tiramisu",
    title: "Espresso Tiramisu",
    modalTitle: "Classic Espresso Tiramisu",
    category: "Desserts",
    price: "$14.00",
    shortDescription:
      "Savoiardi biscuits steeped in single-origin espresso, whipped mascarpone, and dark cocoa.",
    fullDescription:
      "Delicate ladyfingers soaked in freshly pulled single-origin espresso, layered with velvety mascarpone cream and finished with Valrhona dark cocoa powder.",
    image: "/espresso-tiramisu.jpg",
    available: true,
  },
];

export const FEATURES: Feature[] = [
  {
    icon: "eco",
    title: "Fresh Ingredients",
    description: "We use carefully selected fresh ingredients.",
  },
  {
    icon: "skillet",
    title: "Expert Chefs",
    description: "Every dish is prepared with passion and care.",
  },
  {
    icon: "favorite",
    title: "Made With Love",
    description: "We believe great food creates great memories.",
  },
  {
    icon: "schedule",
    title: "Quick Service",
    description: "Enjoy delicious food with friendly service.",
  },
];
