import { NextResponse } from "next/server";
import connectDB from "@/lib/db";
import Category from "@/models/Category";
import Product from "@/models/Product";
import { getSession } from "@/lib/auth";

const SEED_CATEGORIES = [
  {
    name: "Burgers",
    slug: "burgers",
    description: "Hand-pressed gourmet burgers served on toasted brioche.",
    image: "/truffle-wagyu-burger.jpg",
    isActive: true,
  },
  {
    name: "Pizza",
    slug: "pizza",
    description: "Wood-fired artisan sourdough pizzas with imported cheeses.",
    image: "/burrata-prosciutto.jpg",
    isActive: true,
  },
  {
    name: "Pasta",
    slug: "pasta",
    description: "Fresh house-made pasta tossed in slow-simmered sauces.",
    image: "/lobster-linguine.jpg",
    isActive: true,
  },
  {
    name: "Rice and Meals",
    slug: "rice-and-meals",
    description: "Hearty signature bowls and composed main plates.",
    image: "/saffron-chicken-bowl.jpg",
    isActive: true,
  },
  {
    name: "Desserts",
    slug: "desserts",
    description: "Classic Italian and patisserie-inspired sweets.",
    image: "/espresso-tiramisu.jpg",
    isActive: true,
  },
  {
    name: "Beverages",
    slug: "beverages",
    description: "Botanical spritzes, craft sodas, and house infusions.",
    image: "/blood-orange-spritz.jpg",
    isActive: true,
  },
];

const SEED_PRODUCTS = [
  {
    name: "Truffle Wagyu Burger",
    slug: "truffle-wagyu-burger",
    categoryName: "Burgers",
    price: 22.0,
    description:
      "Seared wagyu beef, aged gruyere cheese, caramelized shallots, wild arugula, and house-made black truffle aioli on a toasted butter brioche bun.",
    isAvailable: true,
    isFeatured: true,
    image: "/truffle-wagyu-burger.jpg",
    cloudinaryPublicId: "seed-truffle-wagyu-burger",
  },
  {
    name: "Heritage Cheeseburger",
    slug: "heritage-cheeseburger",
    categoryName: "Burgers",
    price: 18.5,
    description:
      "Char-grilled grass-fed beef patty layered with aged Vermont cheddar, crisp romaine, dill pickles, and SAVORÉ smoky herb sauce on warm brioche.",
    isAvailable: true,
    isFeatured: false,
    image: "/heritage-cheeseburger.jpg",
    cloudinaryPublicId: "seed-heritage-cheeseburger",
  },
  {
    name: "Burrata & Prosciutto",
    slug: "burrata-prosciutto",
    categoryName: "Pizza",
    price: 24.0,
    description:
      "Hand-stretched 48-hour sourdough crust blistered in our wood-fired oven, topped with San Marzano tomatoes, creamy pugliese burrata, prosciutto di Parma, and wild arugula.",
    isAvailable: true,
    isFeatured: true,
    image: "/burrata-prosciutto.jpg",
    cloudinaryPublicId: "seed-burrata-prosciutto",
  },
  {
    name: "Wood-Fired Margherita",
    slug: "wood-fired-margherita",
    categoryName: "Pizza",
    price: 19.0,
    description:
      "Classic Neapolitan-style sourdough pie baked at 850°F with DOP San Marzano tomatoes, fior di latte mozzarella, fresh basil leaves, and extra-virgin olive oil.",
    isAvailable: true,
    isFeatured: false,
    image: "/wood-fired-margherita.jpg",
    cloudinaryPublicId: "seed-wood-fired-margherita",
  },
  {
    name: "Lobster Linguine",
    slug: "lobster-linguine",
    categoryName: "Pasta",
    price: 32.0,
    description:
      "House-made bronze-die egg linguine tossed with butter-poached Atlantic lobster tail, confit cherry tomatoes, garlic white wine reduction, and sweet basil.",
    isAvailable: true,
    isFeatured: true,
    image: "/lobster-linguine.jpg",
    cloudinaryPublicId: "seed-lobster-linguine",
  },
  {
    name: "Truffle Tagliatelle",
    slug: "truffle-tagliatelle",
    categoryName: "Pasta",
    price: 26.0,
    description:
      "Hand-rolled semolina tagliatelle emulsified with cultured Normandy butter, 24-month aged Parmigiano-Reggiano, cracked black pepper, and fresh Umbrian truffle.",
    isAvailable: true,
    isFeatured: false,
    image: "/truffle-tagliatelle.jpg",
    cloudinaryPublicId: "seed-truffle-tagliatelle",
  },
  {
    name: "Herb-Crusted Salmon",
    slug: "herb-crusted-salmon",
    categoryName: "Rice and Meals",
    price: 29.0,
    description:
      "Crispy-skin wild salmon fillet served with charred broccolini, herbed fingerling potatoes, and delicate saffron beurre blanc.",
    isAvailable: true,
    isFeatured: false,
    image: "/herb-crusted-salmon.jpg",
    cloudinaryPublicId: "seed-herb-crusted-salmon",
  },
  {
    name: "Saffron Chicken Bowl",
    slug: "saffron-chicken-bowl",
    categoryName: "Rice and Meals",
    price: 21.0,
    description:
      "Aromatic saffron-infused basmati rice topped with lemon-thyme grilled chicken, roasted cherry tomatoes, toasted pine nuts, and garlic yogurt drizzle.",
    isAvailable: false,
    isFeatured: false,
    image: "/saffron-chicken-bowl.jpg",
    cloudinaryPublicId: "seed-saffron-chicken-bowl",
  },
  {
    name: "Espresso Tiramisu",
    slug: "espresso-tiramisu",
    categoryName: "Desserts",
    price: 14.0,
    description:
      "Delicate ladyfingers soaked in freshly pulled single-origin espresso, layered with velvety mascarpone cream and finished with Valrhona dark cocoa powder.",
    isAvailable: true,
    isFeatured: false,
    image: "/espresso-tiramisu.jpg",
    cloudinaryPublicId: "seed-espresso-tiramisu",
  },
  {
    name: "Dark Chocolate Tart",
    slug: "dark-chocolate-tart",
    categoryName: "Desserts",
    price: 15.0,
    description:
      "Rich 70% dark chocolate ganache baked in a buttery almond sablé shell, garnished with seasonal raspberries and fresh mint.",
    isAvailable: true,
    isFeatured: false,
    image: "/dark-chocolate-tart.jpg",
    cloudinaryPublicId: "seed-dark-chocolate-tart",
  },
  {
    name: "Blood Orange Spritz",
    slug: "blood-orange-spritz",
    categoryName: "Beverages",
    price: 11.0,
    description:
      "Bright Sicilian blood orange juice shaken with house rosemary syrup and topped with crisp botanical sparkling tonic over hand-cut ice.",
    isAvailable: true,
    isFeatured: false,
    image: "/blood-orange-spritz.jpg",
    cloudinaryPublicId: "seed-blood-orange-spritz",
  },
  {
    name: "Wild Mushroom Risotto",
    slug: "wild-mushroom-risotto",
    categoryName: "Rice and Meals",
    price: 24.5,
    description:
      "Creamy Carnaroli risotto simmered in roasted vegetable stock with caramelized chanterelle mushrooms, fresh thyme, and aged Parmigiano-Reggiano.",
    isAvailable: true,
    isFeatured: false,
    image: "/wild-mushroom-risotto2.jfif",
    cloudinaryPublicId: "seed-wild-mushroom-risotto",
  },
];

export async function POST() {
  try {
    const session = await getSession();
    if (!session) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    await connectDB();

    const categoryMap = new Map<string, string>();

    for (const cat of SEED_CATEGORIES) {
      const doc = await Category.findOneAndUpdate(
        { slug: cat.slug },
        { $setOnInsert: cat },
        { upsert: true, new: true },
      );
      categoryMap.set(cat.name, doc._id.toString());
    }

    let insertedCount = 0;

    for (const prod of SEED_PRODUCTS) {
      const categoryId = categoryMap.get(prod.categoryName);
      if (!categoryId) continue;

      const existing = await Product.findOne({ slug: prod.slug });
      if (!existing) {
        await Product.create({
          name: prod.name,
          slug: prod.slug,
          category: categoryId,
          price: prod.price,
          description: prod.description,
          isAvailable: prod.isAvailable,
          isFeatured: prod.isFeatured,
          image: prod.image,
          cloudinaryPublicId: prod.cloudinaryPublicId,
        });
        insertedCount++;
      }
    }

    return NextResponse.json({
      message: `Seed complete. Added ${insertedCount} new products.`,
    });
  } catch (error) {
    console.error("Seed error:", error);
    return NextResponse.json(
      { error: "Failed to seed database." },
      { status: 500 },
    );
  }
}
