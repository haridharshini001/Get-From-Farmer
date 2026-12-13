import type { Produce } from "@/lib/gff-data";

export type CartItem = Produce & {
  quantity: number;
};

const CART_KEY = "gff-cart";

export function getCartItems(): CartItem[] {
  if (typeof window === "undefined") {
    return [];
  }

  try {
    const stored = window.localStorage.getItem(CART_KEY);
    if (!stored) {
      return [];
    }

    const parsed = JSON.parse(stored) as unknown;
    if (!Array.isArray(parsed)) {
      return [];
    }

    return parsed.filter((item): item is CartItem => {
      return Boolean(
        item &&
          typeof item === "object" &&
          "id" in item &&
          "name" in item &&
          "price" in item &&
          "quantity" in item
      );
    });
  } catch {
    return [];
  }
}

export function saveCartItems(items: CartItem[]) {
  if (typeof window !== "undefined") {
    window.localStorage.setItem(CART_KEY, JSON.stringify(items));
  }
}

export function addToCart(product: Produce, quantity = 1) {
  const items = getCartItems();
  const existing = items.find((item) => item.id === product.id);

  if (existing) {
    existing.quantity += quantity;
  } else {
    items.push({ ...product, quantity });
  }

  saveCartItems(items);
  return items;
}

export function updateCartItem(productId: string, quantity: number) {
  const items = getCartItems();
  const nextItems = items
    .map((item) => {
      if (item.id === productId) {
        return { ...item, quantity: Math.max(0, quantity) };
      }
      return item;
    })
    .filter((item) => item.quantity > 0);

  saveCartItems(nextItems);
  return nextItems;
}

export function removeFromCart(productId: string) {
  const nextItems = getCartItems().filter((item) => item.id !== productId);
  saveCartItems(nextItems);
  return nextItems;
}

export function clearCart() {
  if (typeof window !== "undefined") {
    window.localStorage.removeItem(CART_KEY);
  }
}

export function getCartCount() {
  return getCartItems().reduce((sum, item) => sum + item.quantity, 0);
}
