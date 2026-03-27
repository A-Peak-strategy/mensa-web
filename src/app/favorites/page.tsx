"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { HiTrash, HiShoppingCart, HiHeart } from "react-icons/hi";
import { useFavorites } from "@/contexts/favorites-context";
import { useCart } from "@/contexts/cart-context";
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

export default function FavoritesPage() {
    const { favorites, removeFavorite, clearFavorites, favoritesCount } = useFavorites();
    const { addItem } = useCart();

    const handleAddToCart = (item: typeof favorites[0]) => {
        addItem({
            id: item.id,
            name: item.name,
            basePrice: item.basePrice,
            imageUrl: item.imageUrl,
            quantity: 1,
            variations: [],
        });
    };

    return (
        <>
            <PageHero
                title="My Favorites"
                subtitle="Your curated collection of delicious treats"
            />

            <section className="relative py-16 md:py-24 bg-luxury-neutral-warm overflow-hidden">
                {/* Luxury background effects */}
                <div className="absolute top-0 right-0 w-1/2 h-1/2 bg-[radial-gradient(ellipse,rgba(215,191,164,0.1),transparent_70%)]" />
                <div className="absolute bottom-0 left-0 w-1/2 h-1/2 bg-[radial-gradient(ellipse,rgba(148,79,28,0.06),transparent_70%)]" />

                <div className="container mx-auto px-4 md:px-6 max-w-5xl relative z-10">
                    {/* Stats */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-center mb-12"
                    >
                        <div className="flex items-center justify-center gap-3 mb-4">
                            <span className="w-8 h-px bg-luxury-tan" />
                            <DiamondIcon className="w-3 h-3 text-luxury-tan" />
                            <span className="w-8 h-px bg-luxury-tan" />
                        </div>
                        <p className="text-luxury-neutral-muted">
                            {favoritesCount === 0
                                ? "Your favorites list is empty"
                                : `You have ${favoritesCount} item${favoritesCount === 1 ? "" : "s"} saved`}
                        </p>
                    </motion.div>

                    {favorites.length === 0 ? (
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            className="text-center py-16"
                        >
                            <div className="inline-flex items-center justify-center w-24 h-24 rounded-full bg-luxury-tan/10 mb-6">
                                <HiHeart className="w-12 h-12 text-luxury-tan/40" />
                            </div>
                            <p className="text-luxury-neutral-muted mb-8 text-lg">
                                Start adding your favorite items from the menu!
                            </p>
                            <Link
                                href="/menu"
                                className="group relative inline-flex items-center gap-3 px-8 py-4 rounded-full overflow-hidden transition-all hover:scale-105"
                            >
                                {/* Gold gradient background */}
                                <div className="absolute inset-0 bg-gradient-to-r from-luxury-tan via-amber-500 to-luxury-accent" />
                                {/* Shine effect */}
                                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700" />
                                <span className="relative z-10 text-luxury-primary font-semibold tracking-wide">
                                    Browse Menu
                                </span>
                                <span className="relative z-10 text-luxury-primary group-hover:translate-x-1 transition-transform duration-300">
                                    →
                                </span>
                            </Link>
                        </motion.div>
                    ) : (
                        <>
                            {/* Clear All Button */}
                            <motion.div
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                className="flex justify-end mb-8"
                            >
                                <button
                                    type="button"
                                    onClick={clearFavorites}
                                    className="flex items-center gap-2 text-sm text-luxury-neutral-muted hover:text-red-500 transition-colors"
                                >
                                    <HiTrash className="w-4 h-4" />
                                    Clear All
                                </button>
                            </motion.div>

                            {/* Favorites Grid */}
                            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                                {favorites.map((item, i) => (
                                    <motion.div
                                        key={item.id}
                                        initial={{ opacity: 0, y: 20 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        transition={{ delay: i * 0.05 }}
                                        className="group bg-white rounded-2xl shadow-lg overflow-hidden border border-transparent hover:border-luxury-tan/20 hover:shadow-xl transition-all duration-500"
                                    >
                                        <Link href={`/product/${item.id}`} className="block">
                                            <div className="relative aspect-[4/3] overflow-hidden">
                                                <Image
                                                    src={item.imageUrl || "/images/placeholder.svg"}
                                                    alt={item.name}
                                                    fill
                                                    className="object-cover group-hover:scale-110 transition-transform duration-700"
                                                />
                                                <div className="absolute inset-0 bg-gradient-to-t from-luxury-primary/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                                                {/* Heart badge */}
                                                <div className="absolute top-3 right-3 w-10 h-10 rounded-full bg-white/90 backdrop-blur-sm flex items-center justify-center shadow-md">
                                                    <HiHeart className="w-5 h-5 text-red-500" />
                                                </div>
                                            </div>
                                        </Link>

                                        <div className="p-5">
                                            <Link href={`/product/${item.id}`}>
                                                <h3 className="font-display text-lg font-semibold text-luxury-primary group-hover:text-luxury-tan transition-colors">
                                                    {item.name}
                                                </h3>
                                            </Link>
                                            <p className="mt-2">
                                                <span className="text-sm text-luxury-neutral-muted">From </span>
                                                <span className="bg-gradient-to-r from-luxury-tan via-amber-500 to-luxury-accent bg-clip-text text-transparent font-bold text-lg">
                                                    LKR {item.basePrice.toLocaleString()}
                                                </span>
                                            </p>

                                            <div className="flex gap-3 mt-5">
                                                <button
                                                    type="button"
                                                    onClick={() => handleAddToCart(item)}
                                                    className="group/btn relative flex-1 flex items-center justify-center gap-2 py-3 px-4 rounded-xl overflow-hidden transition-all hover:scale-105"
                                                >
                                                    {/* Gold gradient background */}
                                                    <div className="absolute inset-0 bg-gradient-to-r from-luxury-tan via-amber-500 to-luxury-accent" />
                                                    {/* Shine effect */}
                                                    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent -translate-x-full group-hover/btn:translate-x-full transition-transform duration-700" />
                                                    <HiShoppingCart className="w-4 h-4 relative z-10 text-luxury-primary" />
                                                    <span className="relative z-10 text-luxury-primary font-medium text-sm">
                                                        Add to Cart
                                                    </span>
                                                </button>

                                                <button
                                                    type="button"
                                                    onClick={() => removeFavorite(item.id)}
                                                    className="p-3 rounded-xl border border-luxury-tan/20 text-luxury-neutral-muted hover:text-red-500 hover:border-red-200 hover:bg-red-50 transition-all"
                                                    aria-label="Remove from favorites"
                                                >
                                                    <HiTrash className="w-5 h-5" />
                                                </button>
                                            </div>
                                        </div>
                                    </motion.div>
                                ))}
                            </div>

                            {/* Continue Shopping */}
                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.3 }}
                                className="text-center mt-12"
                            >
                                <div className="flex items-center justify-center gap-4 mb-6">
                                    <div className="flex-1 h-px bg-gradient-to-r from-transparent via-luxury-tan/30 to-luxury-tan/30" />
                                    <DiamondIcon className="w-3 h-3 text-luxury-tan/40" />
                                    <div className="flex-1 h-px bg-gradient-to-l from-transparent via-luxury-tan/30 to-luxury-tan/30" />
                                </div>
                                <Link
                                    href="/menu"
                                    className="inline-flex items-center gap-2 text-luxury-tan hover:gap-3 transition-all duration-300 font-medium"
                                >
                                    Continue Shopping <span>→</span>
                                </Link>
                            </motion.div>
                        </>
                    )}
                </div>
            </section>
        </>
    );
}
