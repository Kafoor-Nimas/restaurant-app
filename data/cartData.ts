export interface CartItem {
  id: string;
  name: string;
  description: string;
  price: number;
  quantity: number;
  image: string;
}

export const DELIVERY_FEE = 3.0;

export const INITIAL_CART_ITEMS: CartItem[] = [
  {
    id: "rice",
    name: "Chicken Fried Rice",
    description:
      "Wok-tossed basmati rice with roasted chicken, spring onions, and chili paste.",
    price: 14.5,
    quantity: 2,
    image:
      "https://lh3.googleusercontent.com/aida/ALJJyrCWSddHPeFerTZT5wAQbO06rUZ_CFGT-qfyAtESzek9VU97L6NpjwhRSZMrqTRW04tVtcP7QolQEoDwbBE_JthxddMbSZKjrsGT9UPe-gbDfHyYF4ENw0I4SbwCS_r2HC8woKbr_ED-6j6_zUU7ABqKmILNT6w1UmSpImc7jNoyP2KfG55V9iXNRh59d_-e3aVBJKP_PE6Pv7FIPQ5uXb8RU_rC-DJmBLSK_KedfertsB8RaroD6BgrNQ",
  },
  {
    id: "kottu",
    name: "Chicken Kottu",
    description:
      "Freshly chopped godamba roti tossed with spiced roast chicken, egg, and curry gravy.",
    price: 16.0,
    quantity: 1,
    image:
      "https://lh3.googleusercontent.com/aida/ALJJyrAdjQ84FcmPQkfpm1bshGeXQEuJWk_QtoWNRU5MGsv12Z97wVtvWHNAP3DBvwJbpUUiwSFYoy2ApefFUov6CjrhYRwhxN8R-toiJrR8zLfug4WFgsxKAnmzwAdt4n-USAORJPC3W4oeeDznNE0vlIA0X_6Fsi1vnani7hcRCgzBf7z76jS0Egs93NbxjJJ0AXYeMOkaUDTWXtDg3yWuw8PsF8QAvzillsC9_U7SAvmAdawOqc-8iMS-YirhVhw",
  },
  {
    id: "lime",
    name: "Fresh Lime Juice",
    description:
      "Chilled hand-pressed Sri Lankan lime with a hint of cane sugar and mint.",
    price: 5.5,
    quantity: 2,
    image:
      "https://lh3.googleusercontent.com/aida/ALJJyrAiBzvh_3meIqvV-E9_eb9kCAotA4Gm625JYsL1xHWq3tyiNXYJWeNW900LXnD8_UY3hWxRnBVFoYTHb4lHh-6j-XbXjBWBC1mId7XXSZMeOS6KaGWbR-V7z-rVjM1HZqyCnHwO-Gx_7mO36UR3q_c15dw_Oh86bHFicDB8HZVuVrwi-L3Of_f5wBbbHHGZAGvSQMHgGx7dn-EtJA-riDpXoFolrj1vhhE8CjHKUhv42ev5ahnLE8pm",
  },
];

export function formatPrice(amount: number): string {
  return `$${Number(amount).toLocaleString("en-US", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;
}

// Keep alias if CartItemCard / CartSummary still import formatLKR
export const formatLKR = formatPrice;
