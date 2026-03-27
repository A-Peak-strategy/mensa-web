"use client";

import React, { createContext, useContext, useCallback, useEffect, useState } from "react";
import {
  getCart,
  setCart,
  addToCart as addToCartStorage,
  removeFromCart as removeFromCartStorage,
  updateQuantity as updateQuantityStorage,
  cartTotalItems,
  cartSubtotal,
  clearCart,
  type CartItem,
} from "@/lib/cart";

type CartContextValue = {
  items: CartItem[];
  totalItems: number;
  subtotal: number;
  addItem: (item: CartItem) => void;
  removeItem: (index: number) => void;
  updateItemQuantity: (index: number, qty: number) => void;
  clear: () => void;
  refresh: () => void;
};

const CartContext = createContext<CartContextValue | null>(null);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);

  const refresh = useCallback(() => {
    setItems(getCart());
  }, []);

  useEffect(() => {
    refresh();
  }, [refresh]);

  const addItem = useCallback(
    (item: CartItem) => {
      addToCartStorage(item);
      refresh();
    },
    [refresh]
  );

  const removeItem = useCallback(
    (index: number) => {
      removeFromCartStorage(index);
      refresh();
    },
    [refresh]
  );

  const updateItemQuantity = useCallback(
    (index: number, qty: number) => {
      updateQuantityStorage(index, qty);
      refresh();
    },
    [refresh]
  );

  const clear = useCallback(() => {
    clearCart();
    refresh();
  }, [refresh]);

  const value: CartContextValue = {
    items,
    totalItems: items.reduce((sum, i) => sum + i.quantity, 0),
    subtotal: items.reduce((sum, i) => {
      let itemTotal = i.basePrice * i.quantity;
      i.variations.forEach((v) => {
        itemTotal += v.additionalPrice * i.quantity;
      });
      return sum + itemTotal;
    }, 0),
    addItem,
    removeItem,
    updateItemQuantity,
    clear,
    refresh,
  };

  return (
    <CartContext.Provider value={value}>
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used within CartProvider");
  return ctx;
}
