"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { HiSearch, HiClock, HiCheckCircle, HiTruck, HiXCircle, HiRefresh } from "react-icons/hi";
import { PageHero } from "@/components/layout/page-hero";

// Diamond icon component
function DiamondIcon({ className = "" }: { className?: string }) {
    return (
        <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
            <path d="M12 2L2 9L12 22L22 9L12 2Z" />
            <path d="M2 9H22" />
            <path d="M12 2L8 9L12 22L16 9L12 2Z" />
        </svg>
    );
}

interface OrderItem {
    name: string;
    quantity: number;
    basePrice: number;
    variations?: { name: string; additionalPrice: number }[];
}

interface Order {
    id: string;
    user_name?: string;
    status: "pending" | "confirmed" | "delivered" | "cancelled";
    total: number;
    items: OrderItem[];
    deliveryAddress?: string;
    createdAt: { _seconds: number } | string;
}

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:3000";

const STATUS_CONFIG = {
    pending: {
        label: "Pending",
        icon: HiClock,
        color: "text-amber-500",
        bg: "bg-amber-500/10",
        border: "border-amber-500/30",
        description: "Your order is being reviewed",
    },
    confirmed: {
        label: "Confirmed",
        icon: HiCheckCircle,
        color: "text-blue-500",
        bg: "bg-blue-500/10",
        border: "border-blue-500/30",
        description: "Your order has been confirmed and is being prepared",
    },
    delivered: {
        label: "Delivered",
        icon: HiTruck,
        color: "text-green-500",
        bg: "bg-green-500/10",
        border: "border-green-500/30",
        description: "Your order has been delivered",
    },
    cancelled: {
        label: "Cancelled",
        icon: HiXCircle,
        color: "text-red-500",
        bg: "bg-red-500/10",
        border: "border-red-500/30",
        description: "Your order has been cancelled",
    },
};

function formatDate(d: { _seconds: number } | string): string {
    const date = typeof d === "string" ? new Date(d) : new Date(d._seconds * 1000);
    return date.toLocaleDateString("en-US", {
        year: "numeric",
        month: "short",
        day: "numeric",
        hour: "2-digit",
        minute: "2-digit",
    });
}

export default function OrderTrackingPage() {
    const [orderId, setOrderId] = useState("");
    const [email, setEmail] = useState("");
    const [order, setOrder] = useState<Order | null>(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");
    const [searched, setSearched] = useState(false);

    const searchOrder = async () => {
        if (!orderId.trim()) {
            setError("Please enter an order ID");
            return;
        }

        setLoading(true);
        setError("");
        setSearched(true);

        try {
            const res = await fetch(`${API_URL}/orders/get-one/${orderId.trim()}`);
            const data = await res.json();

            if (data.status && data.data) {
                if (email.trim() && data.data.user_email !== email.trim()) {
                    setOrder(null);
                    setError("Order not found or email does not match");
                } else {
                    setOrder(data.data);
                }
            } else {
                setOrder(null);
                setError("Order not found");
            }
        } catch {
            setOrder(null);
            setError("Failed to fetch order. Please try again.");
        } finally {
            setLoading(false);
        }
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        searchOrder();
    };

    const statusConfig = order ? STATUS_CONFIG[order.status] : null;
    const StatusIcon = statusConfig?.icon;

    return (
        <>
            <PageHero
                title="Track Order"
                subtitle="Enter your order ID to check the status of your order"
            />

            <section className="relative py-16 md:py-24 bg-luxury-neutral-warm overflow-hidden">
                {/* Luxury background effects */}
                <div className="absolute top-0 right-0 w-1/2 h-1/2 bg-[radial-gradient(ellipse,rgba(215,191,164,0.1),transparent_70%)]" />
                <div className="absolute bottom-0 left-0 w-1/2 h-1/2 bg-[radial-gradient(ellipse,rgba(148,79,28,0.06),transparent_70%)]" />

                <div className="container mx-auto px-4 md:px-6 max-w-2xl relative z-10">
                    {/* Search Form */}
                    <motion.form
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        onSubmit={handleSubmit}
                        className="bg-white rounded-2xl p-8 shadow-lg border border-luxury-tan/10 mb-8 relative overflow-hidden"
                    >
                        {/* Gold corner accents */}
                        <div className="absolute top-0 left-0 w-8 h-8 border-l-2 border-t-2 border-luxury-tan/30 rounded-tl-2xl" />
                        <div className="absolute top-0 right-0 w-8 h-8 border-r-2 border-t-2 border-luxury-tan/30 rounded-tr-2xl" />
                        <div className="absolute bottom-0 left-0 w-8 h-8 border-l-2 border-b-2 border-luxury-tan/30 rounded-bl-2xl" />
                        <div className="absolute bottom-0 right-0 w-8 h-8 border-r-2 border-b-2 border-luxury-tan/30 rounded-br-2xl" />

                        <div className="space-y-5">
                            <div>
                                <label htmlFor="orderId" className="block text-sm font-medium text-luxury-primary mb-2">
                                    Order ID <span className="text-luxury-tan">*</span>
                                </label>
                                <input
                                    id="orderId"
                                    type="text"
                                    value={orderId}
                                    onChange={(e) => setOrderId(e.target.value)}
                                    placeholder="Enter your order ID"
                                    className="w-full px-5 py-4 rounded-xl bg-luxury-neutral-warm border border-luxury-tan/20 text-luxury-primary placeholder:text-luxury-neutral-muted focus:outline-none focus:border-luxury-tan focus:ring-2 focus:ring-luxury-tan/20 transition-all"
                                />
                            </div>
                            <div>
                                <label htmlFor="email" className="block text-sm font-medium text-luxury-primary mb-2">
                                    Email <span className="text-luxury-neutral-muted text-xs">(optional verification)</span>
                                </label>
                                <input
                                    id="email"
                                    type="email"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    placeholder="your@email.com"
                                    className="w-full px-5 py-4 rounded-xl bg-luxury-neutral-warm border border-luxury-tan/20 text-luxury-primary placeholder:text-luxury-neutral-muted focus:outline-none focus:border-luxury-tan focus:ring-2 focus:ring-luxury-tan/20 transition-all"
                                />
                            </div>
                            <button
                                type="submit"
                                disabled={loading}
                                className="group relative w-full flex items-center justify-center gap-2 py-4 rounded-xl overflow-hidden transition-all hover:scale-[1.02] disabled:opacity-50"
                            >
                                <div className="absolute inset-0 bg-gradient-to-r from-luxury-tan via-amber-500 to-luxury-accent" />
                                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700" />
                                {loading ? (
                                    <>
                                        <HiRefresh className="w-5 h-5 relative z-10 text-luxury-primary animate-spin" />
                                        <span className="relative z-10 text-luxury-primary font-semibold">Searching...</span>
                                    </>
                                ) : (
                                    <>
                                        <HiSearch className="w-5 h-5 relative z-10 text-luxury-primary" />
                                        <span className="relative z-10 text-luxury-primary font-semibold">Track Order</span>
                                    </>
                                )}
                            </button>
                        </div>
                    </motion.form>

                    {/* Error Message */}
                    {error && searched && (
                        <motion.div
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="bg-red-50 border border-red-200 rounded-xl p-4 text-center mb-8"
                        >
                            <p className="text-red-600">{error}</p>
                        </motion.div>
                    )}

                    {/* Order Details */}
                    {order && statusConfig && StatusIcon && (
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="bg-white rounded-2xl shadow-lg border border-luxury-tan/10 overflow-hidden"
                        >
                            {/* Status Header */}
                            <div className={`p-6 ${statusConfig.bg} border-b ${statusConfig.border}`}>
                                <div className="flex items-center gap-4">
                                    <div className={`p-3 rounded-full ${statusConfig.bg} ${statusConfig.color}`}>
                                        <StatusIcon className="w-8 h-8" />
                                    </div>
                                    <div>
                                        <h2 className={`text-xl font-semibold ${statusConfig.color}`}>
                                            {statusConfig.label}
                                        </h2>
                                        <p className="text-sm text-luxury-neutral-muted">{statusConfig.description}</p>
                                    </div>
                                </div>
                            </div>

                            {/* Order Info */}
                            <div className="p-6 border-b border-luxury-tan/10">
                                <div className="flex items-center gap-3 mb-4">
                                    <span className="w-6 h-px bg-luxury-tan" />
                                    <DiamondIcon className="w-2 h-2 text-luxury-tan" />
                                    <span className="text-sm text-luxury-neutral-muted uppercase tracking-wider">Order Details</span>
                                </div>
                                <div className="grid grid-cols-2 gap-4 text-sm">
                                    <div>
                                        <span className="text-luxury-neutral-muted">Order ID</span>
                                        <p className="font-medium text-luxury-primary">{order.id}</p>
                                    </div>
                                    <div>
                                        <span className="text-luxury-neutral-muted">Date</span>
                                        <p className="font-medium text-luxury-primary">{formatDate(order.createdAt)}</p>
                                    </div>
                                    {order.user_name && (
                                        <div>
                                            <span className="text-luxury-neutral-muted">Name</span>
                                            <p className="font-medium text-luxury-primary">{order.user_name}</p>
                                        </div>
                                    )}
                                    {order.deliveryAddress && (
                                        <div className="col-span-2">
                                            <span className="text-luxury-neutral-muted">Delivery Address</span>
                                            <p className="font-medium text-luxury-primary">{order.deliveryAddress}</p>
                                        </div>
                                    )}
                                </div>
                            </div>

                            {/* Order Items */}
                            <div className="p-6">
                                <div className="flex items-center gap-3 mb-4">
                                    <span className="w-6 h-px bg-luxury-tan" />
                                    <DiamondIcon className="w-2 h-2 text-luxury-tan" />
                                    <span className="text-sm text-luxury-neutral-muted uppercase tracking-wider">Items</span>
                                </div>
                                <div className="space-y-3">
                                    {order.items.map((item, idx) => (
                                        <div key={idx} className="flex justify-between items-start py-3 border-b border-luxury-tan/10 last:border-0">
                                            <div>
                                                <p className="font-medium text-luxury-primary">{item.name}</p>
                                                <p className="text-sm text-luxury-neutral-muted">Qty: {item.quantity}</p>
                                                {item.variations && item.variations.length > 0 && (
                                                    <p className="text-xs text-luxury-neutral-muted">
                                                        {item.variations.map((v) => v.name).join(", ")}
                                                    </p>
                                                )}
                                            </div>
                                            <p className="font-medium bg-gradient-to-r from-luxury-tan via-amber-500 to-luxury-accent bg-clip-text text-transparent">
                                                LKR {(item.basePrice * item.quantity).toLocaleString()}
                                            </p>
                                        </div>
                                    ))}
                                </div>
                                <div className="mt-4 pt-4 border-t border-luxury-tan/20 flex justify-between">
                                    <span className="text-lg font-semibold text-luxury-primary">Total</span>
                                    <span className="text-lg font-bold bg-gradient-to-r from-luxury-tan via-amber-500 to-luxury-accent bg-clip-text text-transparent">
                                        LKR {order.total.toLocaleString()}
                                    </span>
                                </div>
                            </div>
                        </motion.div>
                    )}
                </div>
            </section>
        </>
    );
}
