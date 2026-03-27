/**
 * Cart stored in localStorage. Same shape as original site.
 */

export type CartVariation = {
  name: string;
  option: string;
  additionalPrice: number;
};

export type CartItem = {
  id: string;
  name: string;
  quantity: number;
  basePrice: number;
  variations: CartVariation[];
  imageUrl?: string | null;
  totalPrice?: number;
};

const STORAGE_KEY = "cart";

export function getCart(): CartItem[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

export function setCart(items: CartItem[]): void {
  if (typeof window === "undefined") return;
  localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
}

export function addToCart(item: CartItem): void {
  const cart = getCart();
  const existing = cart.find(
    (x) =>
      x.id === item.id &&
      JSON.stringify(x.variations) === JSON.stringify(item.variations)
  );
  if (existing) {
    existing.quantity += item.quantity;
  } else {
    cart.push({ ...item });
  }
  setCart(cart);
}

export function removeFromCart(index: number): void {
  const cart = getCart();
  cart.splice(index, 1);
  setCart(cart);
}

export function updateQuantity(index: number, quantity: number): void {
  const cart = getCart();
  if (quantity < 1) return;
  cart[index].quantity = quantity;
  setCart(cart);
}

export function cartTotalItems(): number {
  return getCart().reduce((sum, i) => sum + i.quantity, 0);
}

export function cartSubtotal(): number {
  return getCart().reduce((sum, i) => {
    let itemTotal = i.basePrice * i.quantity;
    i.variations.forEach((v) => {
      itemTotal += v.additionalPrice * i.quantity;
    });
    return sum + itemTotal;
  }, 0);
}

export function clearCart(): void {
  setCart([]);
}
