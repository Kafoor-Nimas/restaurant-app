export type MenuCategory =
  | "All"
  | "Burgers"
  | "Pizza"
  | "Pasta"
  | "Rice and Meals"
  | "Desserts"
  | "Beverages";

export interface MenuDish {
  id: string;
  name: string;
  alt: string;
  category: Exclude<MenuCategory, "All">;
  price: string;
  numericPrice?: number;
  available: boolean;
  shortDescription: string;
  fullDescription: string;
  image: string;
}

export const MENU_CATEGORIES: MenuCategory[] = [
  "All",
  "Burgers",
  "Pizza",
  "Pasta",
  "Rice and Meals",
  "Desserts",
  "Beverages",
];

export const FULL_MENU_DISHES: MenuDish[] = [
  {
    id: "truffle-wagyu-burger",
    name: "Truffle Wagyu Burger",
    alt: "Truffle Wagyu Burger",
    category: "Burgers",
    price: "$22.00",
    available: true,
    shortDescription:
      "Seared wagyu beef, aged gruyere, caramelized shallots, and black truffle aioli on brioche.",
    fullDescription:
      "Seared wagyu beef, aged gruyere cheese, caramelized shallots, wild arugula, and house-made black truffle aioli on a toasted butter brioche bun.",
    image: "/truffle-wagyu-burger.jpg",
  },
  {
    id: "heritage-cheeseburger",
    name: "Heritage Cheeseburger",
    alt: "Heritage Cheeseburger",
    category: "Burgers",
    price: "$18.50",
    available: true,
    shortDescription:
      "Grass-fed chuck patty, sharp Vermont cheddar, house pickles, and smoky herb sauce.",
    fullDescription:
      "Char-grilled grass-fed beef patty layered with aged Vermont cheddar, crisp romaine, dill pickles, and SAVORÉ smoky herb sauce on warm brioche.",
    image: "/heritage-cheeseburger.jpg",
  },
  {
    id: "burrata-prosciutto",
    name: "Burrata & Prosciutto",
    alt: "Burrata & Prosciutto Pizza",
    category: "Pizza",
    price: "$24.00",
    available: true,
    shortDescription:
      "48-hour sourdough crust, San Marzano tomato sauce, creamy burrata, and prosciutto di Parma.",
    fullDescription:
      "Hand-stretched 48-hour sourdough crust blistered in our wood-fired oven, topped with San Marzano tomatoes, creamy pugliese burrata, prosciutto di Parma, and wild arugula.",
    image: "/burrata-prosciutto.jpg",
  },
  {
    id: "wood-fired-margherita",
    name: "Wood-Fired Margherita",
    alt: "Wood-Fired Margherita Pizza",
    category: "Pizza",
    price: "$19.00",
    available: true,
    shortDescription:
      "Crushed plum tomatoes, fresh buffalo mozzarella, sweet basil, and cold-pressed olive oil.",
    fullDescription:
      "Classic Neapolitan-style sourdough pie baked at 850°F with DOP San Marzano tomatoes, fior di latte mozzarella, fresh basil leaves, and extra-virgin olive oil.",
    image: "/wood-fired-margherita.jpg",
  },
  {
    id: "lobster-linguine",
    name: "Lobster Linguine",
    alt: "Lobster Linguine",
    category: "Pasta",
    price: "$32.00",
    available: true,
    shortDescription:
      "Fresh egg linguine, butter-poached Atlantic lobster, sweet cherry tomatoes, and basil.",
    fullDescription:
      "House-made bronze-die egg linguine tossed with butter-poached Atlantic lobster tail, confit cherry tomatoes, garlic white wine reduction, and sweet basil.",
    image: "/lobster-linguine.jpg",
  },
  {
    id: "truffle-tagliatelle",
    name: "Truffle Tagliatelle",
    alt: "Truffle Tagliatelle",
    category: "Pasta",
    price: "$26.00",
    available: true,
    shortDescription:
      "Silky hand-cut ribbons glazed in cultured butter, aged Parmigiano, and shaved black truffle.",
    fullDescription:
      "Hand-rolled semolina tagliatelle emulsified with cultured Normandy butter, 24-month aged Parmigiano-Reggiano, cracked black pepper, and fresh Umbrian truffle.",
    image: "/truffle-tagliatelle.jpg",
  },
  {
    id: "herb-crusted-salmon",
    name: "Herb-Crusted Salmon",
    alt: "Herb-Crusted Salmon",
    category: "Rice and Meals",
    price: "$29.00",
    available: true,
    shortDescription:
      "Pan-seared wild king salmon, charred broccolini, saffron beurre blanc, and microgreens.",
    fullDescription:
      "Crispy-skin wild salmon fillet served with charred broccolini, herbed fingerling potatoes, and delicate saffron beurre blanc.",
    image: "/herb-crusted-salmon.jpg",
  },
  {
    id: "saffron-chicken-bowl",
    name: "Saffron Chicken Bowl",
    alt: "Saffron Chicken Bowl",
    category: "Rice and Meals",
    price: "$21.00",
    available: false,
    shortDescription:
      "Fragrant saffron basmati rice, herb-grilled chicken breast, blistered tomatoes, and pine nuts.",
    fullDescription:
      "Aromatic saffron-infused basmati rice topped with lemon-thyme grilled chicken, roasted cherry tomatoes, toasted pine nuts, and garlic yogurt drizzle.",
    image: "/saffron-chicken-bowl.jpg",
  },
  {
    id: "espresso-tiramisu",
    name: "Espresso Tiramisu",
    alt: "Espresso Tiramisu",
    category: "Desserts",
    price: "$14.00",
    available: true,
    shortDescription:
      "Savoiardi biscuits steeped in single-origin espresso, whipped mascarpone, and dark cocoa.",
    fullDescription:
      "Delicate ladyfingers soaked in freshly pulled single-origin espresso, layered with velvety mascarpone cream and finished with Valrhona dark cocoa powder.",
    image: "/espresso-tiramisu.jpg",
  },
  {
    id: "dark-chocolate-tart",
    name: "Dark Chocolate Tart",
    alt: "Dark Chocolate Tart",
    category: "Desserts",
    price: "$15.00",
    available: true,
    shortDescription:
      "70% Valrhona chocolate ganache in crisp almond sablé crust with fresh raspberries.",
    fullDescription:
      "Rich 70% dark chocolate ganache baked in a buttery almond sablé shell, garnished with seasonal raspberries and fresh mint.",
    image: "/dark-chocolate-tart.jpg",
  },
  {
    id: "blood-orange-spritz",
    name: "Blood Orange Spritz",
    alt: "Blood Orange Spritz",
    category: "Beverages",
    price: "$11.00",
    available: true,
    shortDescription:
      "Cold-pressed Sicilian blood orange, botanical tonic, sparkling water, and fresh rosemary.",
    fullDescription:
      "Bright Sicilian blood orange juice shaken with house rosemary syrup and topped with crisp botanical sparkling tonic over hand-cut ice.",
    image: "/blood-orange-spritz.jpg",
  },
  {
    id: "wild-mushroom-risotto",
    name: "Wild Mushroom Risotto",
    alt: "Wild Mushroom Risotto",
    category: "Rice and Meals",
    price: "$24.50",
    available: true,
    shortDescription:
      "Slow-simmered Carnaroli rice, roasted chanterelles, thyme, and aged Parmigiano crisp.",
    fullDescription:
      "Creamy Carnaroli risotto simmered in roasted vegetable stock with caramelized chanterelle mushrooms, fresh thyme, and aged Parmigiano-Reggiano.",
    image: "/wild-mushroom-risotto2.jpg",
  },
];
