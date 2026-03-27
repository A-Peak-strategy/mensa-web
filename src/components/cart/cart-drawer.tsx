"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { HiX } from "react-icons/hi";
import { useCart } from "@/contexts/cart-context";
import { useAuth } from "@/contexts/auth-context";
import { CheckoutModal } from "./checkout-modal";

type CartDrawerProps = { open: boolean; onClose: () => void };

export function CartDrawer({ open, onClose }: CartDrawerProps) {
  const router = useRouter();
  const { items, totalItems, subtotal, removeItem, updateItemQuantity, refresh } = useCart();
  const { user } = useAuth();
  const [checkoutOpen, setCheckoutOpen] = useState(false);

  useEffect(() => {
    if (open) refresh();
  }, [open, refresh]);

  useEffect(() => {
    const onEscape = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    if (open) {
      document.body.style.overflow = "hidden";
      window.addEventListener("keydown", onEscape);
    }
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onEscape);
    };
  }, [open, onClose]);

  // Early return removed to keep CheckoutModal mounted
  // if (!open) return null;

  return (
    <>
      {open && (
        <>
          <div
            className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm"
            onClick={onClose}
            aria-hidden="true"
          />
          <div
            className="fixed top-0 right-0 bottom-0 z-50 w-full max-w-md bg-luxury-neutral-warm border-l border-luxury-primary/10 shadow-soft-lg flex flex-col animate-slide-in-right"
            role="dialog"
            aria-label="Cart"
          >
            <div className="flex items-center justify-between p-4 border-b border-luxury-primary/10">
              <h2 className="font-display text-xl font-semibold text-luxury-primary">
                Your Cart
              </h2>
              <button
                type="button"
                onClick={onClose}
                className="p-2 text-luxury-primary/70 hover:text-luxury-accent rounded-lg hover:bg-luxury-primary/5"
                aria-label="Close cart"
              >
                <HiX className="w-5 h-5" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-4">
              {items.length === 0 ? (
                <div className="flex flex-col items-center justify-center py-16 text-center">
                  <div className="rounded-full bg-luxury-primary/5 p-4 mb-4">
                    <span className="text-4xl">🛒</span>
                  </div>
                  <p className="text-luxury-neutral-muted font-body">Your cart is empty</p>
                  <p className="text-luxury-tan text-sm mt-1">Add something sweet</p>
                </div>
              ) : (
                <ul className="space-y-4">
                  {items.map((item, idx) => {
                    let itemTotal = item.basePrice * item.quantity;
                    item.variations.forEach((v) => {
                      itemTotal += v.additionalPrice * item.quantity;
                    });
                    return (
                      <li
                        key={`${item.id}-${idx}-${JSON.stringify(item.variations)}`}
                        className="flex gap-3 pb-4 border-b border-luxury-primary/10 last:border-0"
                      >
                        <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-lg bg-luxury-primary/5">
                          <Image
                            src={
                              item.imageUrl ||
                              "/images/placeholder.svg"
                            }
                            alt={item.name}
                            fill
                            className="object-cover"
                            sizes="80px"
                          />
                        </div>
                        <div className="min-w-0 flex-1">
                          <p className="font-medium text-luxury-primary truncate">
                            {item.name}
                          </p>
                          {item.variations.length > 0 && (
                            <p className="text-xs text-luxury-neutral-muted mt-0.5">
                              {item.variations
                                .map(
                                  (v) =>
                                    `${v.name}: ${v.option}${v.additionalPrice > 0 ? ` (+LKR ${v.additionalPrice})` : ""
                                    }`
                                )
                                .join(" · ")}
                            </p>
                          )}
                          <div className="mt-2 flex items-center justify-between gap-2">
                            <div className="flex items-center rounded-lg border border-luxury-primary/10 overflow-hidden">
                              <button
                                type="button"
                                onClick={() =>
                                  updateItemQuantity(idx, Math.max(1, item.quantity - 1))
                                }
                                className="h-8 w-8 flex items-center justify-center text-luxury-primary/70 hover:bg-luxury-primary/5 hover:text-luxury-accent"
                              >
                                −
                              </button>
                              <span className="h-8 w-8 flex items-center justify-center text-sm font-medium text-luxury-primary">
                                {item.quantity}
                              </span>
                              <button
                                type="button"
                                onClick={() => updateItemQuantity(idx, item.quantity + 1)}
                                className="h-8 w-8 flex items-center justify-center text-luxury-primary/70 hover:bg-luxury-primary/5 hover:text-luxury-accent"
                              >
                                +
                              </button>
                            </div>
                            <div className="flex items-center gap-2">
                              <span className="font-semibold text-luxury-accent">
                                LKR {itemTotal.toLocaleString()}
                              </span>
                              <button
                                type="button"
                                onClick={() => removeItem(idx)}
                                className="text-luxury-neutral-muted hover:text-red-500 text-sm"
                              >
                                Remove
                              </button>
                            </div>
                          </div>
                        </div>
                      </li>
                    );
                  })}
                </ul>
              )}
            </div>

            {items.length > 0 && (
              <div className="border-t border-luxury-primary/10 p-4 space-y-3">
                <div className="flex justify-between text-lg font-semibold">
                  <span className="text-luxury-primary">Total</span>
                  <span className="text-luxury-accent">LKR {subtotal.toLocaleString()}</span>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    if (!user) {
                      onClose();
                      router.push("/login");
                      return;
                    }
                    setCheckoutOpen(true);
                    onClose();
                  }}
                  className="btn-luxury-primary w-full"
                >
                  Proceed to Checkout
                </button>
              </div>
            )}
          </div>
        </>
      )}

      <CheckoutModal
        open={checkoutOpen}
        onClose={() => setCheckoutOpen(false)}
        onSuccess={() => {
          setCheckoutOpen(false);
        }}
      />
    </>
  );
}
