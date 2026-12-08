export type ProductCategory =
  | "Burgers"
  | "Pizza"
  | "Pasta"
  | "Rice and Meals"
  | "Desserts"
  | "Beverages";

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

export const ADMIN_PRODUCT_CATEGORIES: ("All" | ProductCategory)[] = [
  "All",
  "Burgers",
  "Pizza",
  "Pasta",
  "Rice and Meals",
  "Desserts",
  "Beverages",
];

export const INITIAL_ADMIN_PRODUCTS: AdminProduct[] = [
  {
    id: "truffle-wagyu-burger",
    name: "Truffle Wagyu Burger",
    category: "Burgers",
    price: 22.0,
    availability: "Available",
    createdDate: "Nov 18, 2026",
    image:
      "https://lh3.googleusercontent.com/aida/ALJJyrDc5tb9ya36-rgxUNLt86Hx2w_VPFOCIP957TFvvk643GXtv9VkauZ-Abf_q_c179TeRSzgM0br4a2FsBAKCigKSePqsyeL3RStQdRR9mvHOJKr-sDidQT7frdHjhdnnxN67K4vg6s4sH6McMUBtdl2Dzhvb-Gu7M2GBDeobzM9j4hL7Ke1WtTRg_r4s2c61iFwi_RZw1jN4zYoyRCzAIdY7wq6xTNTT54_8_F4YMLjj_Yt_1TXS-FzWHbvLzo",
  },
  {
    id: "burrata-prosciutto",
    name: "Burrata & Prosciutto",
    category: "Pizza",
    price: 24.0,
    availability: "Available",
    createdDate: "Nov 29, 2026",
    image:
      "https://lh3.googleusercontent.com/aida/ALJJyrA3O9n_GwtHxB4AxONpoGkVBtPuVlWFAZ_o6oRuMjKIJSQJkD8Nuv9TYQ0dZ1VstmEoTGtyyVJc6IYI8fYpcy_Rw0OVs0mEERIdor_zh1LUhZOkplq7npddb0NR-BUcy5qPt-9I1TiWQ0AQsdlvfnhlGA9lroBPGElTJFT85Fyqo4XZwp764X_8EyIdU6aHE5wpsukv7hx4aC6o_A-Q3VM6Fd96BiVCLQviYygbj1NYrN_fMvULwtrbp_9fhos",
  },
  {
    id: "lobster-linguine",
    name: "Lobster Linguine",
    category: "Pasta",
    price: 32.0,
    availability: "Available",
    createdDate: "Dec 02, 2026",
    image:
      "https://lh3.googleusercontent.com/aida/ALJJyrDrLb_BKKJEeF47wZBXiHDxgtdySKEo5Ci_P-_ymf-calGUhI0HZ5QhiAx1M1womwdILp7Gq_7utdfNBnEjwpzsLh3o5iCkJbjIoXAAYoTY_U0aNZH3Wnap46grqNyKZXz6bSQ5cR7wGWw8epeUUgmjvtWpNib3KYdTRlF6Xbf3MePw4ob3Mwcu6qwtoFUjcMh08jPo1SAoPJzRXf6byfbWau_waM6KGB2a2uHUvibHTQn9gx9yD8LT3knDydKw2qA",
  },
  {
    id: "saffron-chicken-bowl",
    name: "Saffron Chicken Bowl",
    category: "Rice and Meals",
    price: 21.0,
    availability: "Sold Out",
    createdDate: "Nov 14, 2026",
    image:
      "https://lh3.googleusercontent.com/aida/ALJJyrCLsrnucclPH90o7YMi3cVRBj6kYk2Ns-Fq58fU3pLRjBN12fi1vIrg8hBWfRCNCqC0GtHzwQInGxugbWIV3ysfMQH98o3Nqx1K999YKxKSZtwbNAcaDeP5Oggew92QiY-I4NQih0dHotfh-F3IaMDz9wG92ZA3LLib8PCIaY8KeP2qoeEXxRFY-uTKRoS1d7yT6Poq9fGQ52TojLBgl7fXy820uPCCnW1CaoQQgQKoFgGIeDzlwOMwJw",
  },
  {
    id: "espresso-tiramisu",
    name: "Espresso Tiramisu",
    category: "Desserts",
    price: 14.0,
    availability: "Available",
    createdDate: "Nov 10, 2026",
    image:
      "https://lh3.googleusercontent.com/aida/ALJJyrCIq2iTfzsOdm8DHq06lckfuEPsmwwnfBsQakhqnGQ-Wl7x0cxAr4tIntmYv52iYTQcB4h0bcumHOwsFYC5D2-bG36bCwKqU_rwlLYYqZarUH1_1ABODrFZ0Gu0rSGh0ExIWU6pzbe4isc09OhLwy7LCU5g3lEWg5k_hBt_Y9LRZudVd7ytNu2B9K_U0-VzKFww65UI9D10b3E1_8w-wwecCOL_QzkuNevYqhRfkEam12mCX7OUuvyy",
  },
  {
    id: "blood-orange-spritz",
    name: "Blood Orange Spritz",
    category: "Beverages",
    price: 11.0,
    availability: "Available",
    createdDate: "Dec 01, 2026",
    image:
      "https://lh3.googleusercontent.com/aida/ALJJyrCMlQkp3DkMYLTgwchTKiDisVM5i5gsFazRMsAgxR7BAUG1XiqH9GGFUKI09ZILJTLzvKLCJBNfjNtggARyFD4YJwIO_EzcB_5Wef9dHIa_z47n4mgo_Zgc-lOGXbHceO5ol2-a1Zy6TgGBK00JqrUOi9kOiRIMmYqAisU6otKnclsh_FQHxG0MenMMl7LQ5eWOsAIG8OIZej8uvwD4zpwiDWcX2FOmVyB7w9x7AuTBqz7dTrywfJA5",
  },
];