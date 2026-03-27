"use client";

import { useState, useRef, useEffect } from "react";
import Image from "next/image";
import { HiX } from "react-icons/hi";
import toast from "react-hot-toast";
import { useCart } from "@/contexts/cart-context";
import { useAuth } from "@/contexts/auth-context";
import { createOrder, type CreateOrderPayload, type OrderItem } from "@/lib/api";

type CheckoutModalProps = {
  open: boolean;
  onClose: () => void;
  onSuccess: () => void;
};

export function CheckoutModal({ open, onClose, onSuccess }: CheckoutModalProps) {
  const { items, subtotal, clear, refresh } = useCart();
  const { user } = useAuth();
  const [name, setName] = useState(user?.displayName || "");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");
  const [deliveryDate, setDeliveryDate] = useState("");
  const [notes, setNotes] = useState("");
  const [paymentMethod, setPaymentMethod] = useState<"cashOnDelivery" | "creditCard">("cashOnDelivery");
  const [submitting, setSubmitting] = useState(false);
  const formRef = useRef<HTMLFormElement>(null);

  useEffect(() => {
    if (open) {
      refresh();
      setName(user?.displayName || "");
    }
  }, [open, user, refresh]);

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

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user || items.length === 0) {
      toast.error("Please sign in and add items to your cart.");
      return;
    }
    if (!name?.trim() || !phone?.trim() || !address?.trim() || !deliveryDate) {
      toast.error("Please fill in all required fields.");
      return;
    }

    const cleanPhone = phone.replace(/[\s-]/g, "");
    const phoneRegex = /^(0\d{9}|\+\d{10,14})$/;
    if (!phoneRegex.test(cleanPhone)) {
      toast.error("Please enter a valid phone number (e.g. 0771234567 or +94771234567).");
      return;
    }

    setSubmitting(true);
    try {
      const orderItems: OrderItem[] = items.map((i) => {
        let itemTotal = i.basePrice * i.quantity;
        i.variations.forEach((v) => {
          itemTotal += v.additionalPrice * i.quantity;
        });
        return {
          id: i.id,
          name: i.name,
          quantity: i.quantity,
          basePrice: i.basePrice,
          variations: i.variations,
          imageUrl: i.imageUrl ?? null,
          totalPrice: itemTotal,
        };
      });

      const payload: CreateOrderPayload = {
        items: orderItems,
        deliveryDate,
        status: "pending",
        paymentMethod,
        user_id: user.uid,
        user_email: user.email || null,
        user_name: name.trim(),
        deliveryAddress: address.trim(),
        specialNotes: notes.trim() || undefined,
        user_mobile: phone.trim(),
        subtotal,
        total: subtotal,
        createdAt: new Date().toISOString(),
      };

      const res = await createOrder(payload);
      if (!res.status) {
        toast.error("Failed to place order. Please try again.");
        return;
      }
      clear();
      toast.success("Order placed successfully.");
      onSuccess();
      onClose();
    } catch {
      toast.error("Something went wrong. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  if (!open) return null;

  return (
    <>
      <div
        className="fixed inset-0 z-[60] bg-black/60 backdrop-blur-sm"
        onClick={onClose}
        aria-hidden="true"
      />
      <div
        className="fixed inset-4 z-[61] md:inset-auto md:left-1/2 md:top-1/2 md:-translate-x-1/2 md:-translate-y-1/2 md:w-full md:max-w-2xl md:max-h-[90vh] bg-luxury-neutral-warm border border-luxury-primary/10 rounded-2xl shadow-soft-lg overflow-hidden flex flex-col"
        role="dialog"
        aria-label="Checkout"
      >
        <div className="flex items-center justify-between p-4 border-b border-luxury-primary/10">
          <h2 className="font-display text-xl font-semibold text-luxury-primary">
            Order Summary
          </h2>
          <button
            type="button"
            onClick={onClose}
            className="p-2 text-luxury-primary/70 hover:text-luxury-accent rounded-lg hover:bg-luxury-primary/5"
            aria-label="Close"
          >
            <HiX className="w-5 h-5" />
          </button>
        </div>

        <form
          ref={formRef}
          onSubmit={handleSubmit}
          className="flex-1 overflow-y-auto"
        >
          <div className="p-4 space-y-6 md:grid md:grid-cols-2 md:gap-6">
            <div className="space-y-4">
              <h3 className="font-display font-semibold text-luxury-primary">
                Delivery Information
              </h3>
              <input
                type="text"
                placeholder="Full Name *"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="input-luxury"
                required
              />
              <input
                type="tel"
                placeholder="Phone Number *"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="input-luxury"
                required
              />
              <input
                type="date"
                placeholder="Delivery Date *"
                value={deliveryDate}
                onChange={(e) => setDeliveryDate(e.target.value)}
                className="input-luxury"
                required
              />
              <textarea
                placeholder="Address *"
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                rows={3}
                className="input-luxury resize-none"
                required
              />
              <textarea
                placeholder="Special instructions (optional)"
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                rows={2}
                className="input-luxury resize-none"
              />
            </div>

            <div className="space-y-4">
              <h3 className="font-display font-semibold text-luxury-primary">
                Your Order
              </h3>
              <ul className="space-y-3 max-h-48 overflow-y-auto">
                {items.map((item, idx) => {
                  let itemTotal = item.basePrice * item.quantity;
                  item.variations.forEach((v) => {
                    itemTotal += v.additionalPrice * item.quantity;
                  });
                  return (
                    <li
                      key={idx}
                      className="flex gap-3 text-sm"
                    >
                      <div className="relative h-14 w-14 shrink-0 rounded-lg overflow-hidden bg-luxury-primary/5">
                        <Image
                          src={
                            item.imageUrl ||
                            "/images/placeholder.svg"
                          }
                          alt={item.name}
                          fill
                          className="object-cover"
                          sizes="56px"
                        />
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className="font-medium text-luxury-primary truncate">
                          {item.name} × {item.quantity}
                        </p>
                        {item.variations.length > 0 && (
                          <p className="text-luxury-neutral-muted text-xs">
                            {item.variations
                              .map((v) => `${v.name}: ${v.option}`)
                              .join(" · ")}
                          </p>
                        )}
                      </div>
                      <span className="font-semibold text-luxury-accent shrink-0">
                        Rs{itemTotal}
                      </span>
                    </li>
                  );
                })}
              </ul>

              <div className="space-y-2 pt-2">
                <div className="flex justify-between text-sm">
                  <span className="text-luxury-neutral-muted">Subtotal</span>
                  <span className="text-luxury-primary">Rs{subtotal}</span>
                </div>
                <div className="flex justify-between font-semibold text-luxury-accent">
                  <span>Total</span>
                  <span>Rs{subtotal}</span>
                </div>
              </div>

              <div>
                <p className="text-sm font-medium text-luxury-primary mb-2">
                  Payment Method
                </p>
                <label className="flex items-center gap-2 cursor-pointer mb-2">
                  <input
                    type="radio"
                    name="paymentMethod"
                    checked={paymentMethod === "cashOnDelivery"}
                    onChange={() => setPaymentMethod("cashOnDelivery")}
                    className="text-luxury-accent focus:ring-luxury-accent"
                  />
                  <span className="text-luxury-primary/80">Cash on Delivery</span>
                </label>
                <label className="flex items-center gap-2 cursor-not-allowed opacity-50 relative">
                  <input
                    type="radio"
                    name="paymentMethod"
                    disabled
                    checked={paymentMethod === "creditCard"}
                    className="text-luxury-accent focus:ring-luxury-accent cursor-not-allowed"
                  />
                  <span className="text-luxury-primary/80">Credit / Debit Card</span>
                  <span className="text-[10px] uppercase tracking-wider font-semibold text-luxury-accent bg-luxury-primary/5 px-2 py-0.5 rounded-full ml-2">
                    Coming Soon
                  </span>
                </label>
              </div>

              <button
                type="submit"
                disabled={submitting || items.length === 0}
                className="btn-luxury-primary w-full disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {submitting ? "Placing order…" : "Confirm Order"}
              </button>
            </div>
          </div>
        </form>
      </div>
    </>
  );
}
