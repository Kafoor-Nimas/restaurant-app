export interface ServiceChapter {
  id: string;
  icon: string;
  title: string;
  description: string;
  meta: string;
  image: string;
  alt: string;
  imagePosition: "left" | "right";
}

export const SERVICE_CHAPTERS: ServiceChapter[] = [
  {
    id: "dine-in",
    icon: "restaurant",
    title: "Dine In",
    description: "Enjoy delicious food in a comfortable restaurant atmosphere.",
    meta: "Daily · 11:30 AM – 11:00 PM",
    image: "/dine-in.jfif",
    alt: "Guests enjoying a shared meal in the SAVORÉ dining room",
    imagePosition: "left",
  },
  {
    id: "takeaway",
    icon: "shopping_bag",
    title: "Takeaway",
    description: "Order your favorite meals and enjoy them wherever you are.",
    meta: "Ready in 15–20 mins",
    image: "/takeaway.jfif",
    alt: "Artisan takeaway boxes and pastry bags at the SAVORÉ counter",
    imagePosition: "right",
  },
  {
    id: "food-delivery",
    icon: "local_shipping",
    title: "Food Delivery",
    description: "Get delicious meals delivered to your doorstep.",
    meta: "Hot & fresh · Local radius",
    image: "/food-delivery.jfif",
    alt: "Fresh pasta and flatbread delivered to a warm home table",
    imagePosition: "left",
  },
  {
    id: "special-events",
    icon: "celebration",
    title: "Special Events",
    description:
      "Make your special occasions memorable with our food services.",
    meta: "Private dining & catering",
    image: "/special-events.jfif",
    alt: "Candlelit private dining table at SAVORÉ",
    imagePosition: "right",
  },
];
