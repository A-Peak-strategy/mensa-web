"use client";

import { useState, useEffect } from "react";
import { useParams } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import toast from "react-hot-toast";
import { HiHeart, HiOutlineHeart } from "react-icons/hi";
import { fetchFood, fetchAllFoods, type Food, type Variation } from "@/lib/api";
import { useCart } from "@/contexts/cart-context";
import { useFavorites } from "@/contexts/favorites-context";
import type { CartItem } from "@/lib/cart";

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

function getOptionDisplay(v: Variation) {
  return v.options?.map((o) => ({
    name: o.name,
    additionalPrice: o.additionalPrice ?? 0,
  })) ?? [];
}

export default function ProductPage() {
  const params = useParams();
  const id = params.id as string;
  const { addItem } = useCart();
  const { isFavorite, addFavorite, removeFavorite } = useFavorites();

  const [food, setFood] = useState<Food | null>(null);
  const [related, setRelated] = useState<Food[]>([]);
  const [loading, setLoading] = useState(true);
  const [mainImage, setMainImage] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [selections, setSelections] = useState<Record<string, { name: string; additionalPrice: number }>>({});

  useEffect(() => {
    if (!id) return;
    setLoading(true);
    Promise.all([fetchFood(id), fetchAllFoods()])
      .then(([f, all]) => {
        setFood(f ?? null);
        const rest = (all ?? []).filter((x) => x.id !== id).slice(0, 6);
        setRelated(rest);
        if (f?.variations) {
          const init: Record<string, { name: string; additionalPrice: number }> = {};
          f.variations.forEach((v) => {
            const opts = getOptionDisplay(v);
            if (opts.length) init[v.name] = opts[0];
          });
          setSelections(init);
        }
      })
      .catch(() => setFood(null))
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center pt-24">
        <div className="h-12 w-12 animate-spin rounded-full border-2 border-luxury-tan border-t-transparent" />
      </div>
    );
  }

  if (!food) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center pt-24 px-4 bg-luxury-neutral-warm">
        <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-luxury-tan/10 mb-6">
          <DiamondIcon className="w-8 h-8 text-luxury-tan/40" />
        </div>
        <p className="text-luxury-neutral-muted text-lg mb-6">Product not found.</p>
        <Link
          href="/menu"
          className="group relative inline-flex items-center gap-2 px-8 py-4 rounded-full overflow-hidden transition-all hover:scale-105"
        >
          <div className="absolute inset-0 bg-gradient-to-r from-luxury-tan via-amber-500 to-luxury-accent" />
          <span className="relative z-10 text-luxury-primary font-semibold">Browse Menu</span>
        </Link>
      </div>
    );
  }

  const images = food.imageUrls ?? [];
  const mainSrc = images[mainImage]?.url ?? "/images/placeholder.svg";
  const isFav = isFavorite(food.id);

  let unitPrice = Number(food.basePrice) || 0;
  Object.values(selections).forEach((s) => {
    unitPrice += Number(s.additionalPrice) || 0;
  });
  const totalPrice = unitPrice * quantity;

  const addToCart = () => {
    const variations = Object.entries(selections).map(([name, s]) => ({
      name,
      option: s.name,
      additionalPrice: s.additionalPrice,
    }));
    const item: CartItem = {
      id: food.id,
      name: food.name,
      quantity,
      basePrice: food.basePrice,
      variations,
      imageUrl: images[0]?.url ?? null,
    };
    addItem(item);
    toast.success(`${quantity} ${food.name} added to cart`);
  };

  const toggleFavorite = () => {
    if (isFav) {
      removeFavorite(food.id);
      toast.success("Removed from favorites");
    } else {
      addFavorite({
        id: food.id,
        name: food.name,
        basePrice: food.basePrice,
        imageUrl: images[0]?.url ?? null,
      });
      toast.success("Added to favorites");
    }
  };

  return (
    <div className="pt-24 pb-16 bg-luxury-neutral-warm min-h-screen">
      {/* Background effects */}
      <div className="fixed top-0 right-0 w-1/2 h-1/2 bg-[radial-gradient(ellipse,rgba(215,191,164,0.08),transparent_70%)] pointer-events-none" />
      <div className="fixed bottom-0 left-0 w-1/2 h-1/2 bg-[radial-gradient(ellipse,rgba(148,79,28,0.05),transparent_70%)] pointer-events-none" />

      <div className="container mx-auto px-4 md:px-6 relative">
        {/* Breadcrumb */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="mb-8"
        >
          <Link href="/menu" className="text-luxury-tan hover:underline text-sm">
            ← Back to Menu
          </Link>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Image Section */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
          >
            <div className="relative aspect-[4/3] rounded-2xl overflow-hidden bg-white shadow-lg">
              {/* Gold corner decorations */}
              <div className="absolute top-0 left-0 w-12 h-12 border-l-2 border-t-2 border-luxury-tan/30 rounded-tl-2xl z-10 pointer-events-none" />
              <div className="absolute top-0 right-0 w-12 h-12 border-r-2 border-t-2 border-luxury-tan/30 rounded-tr-2xl z-10 pointer-events-none" />
              <div className="absolute bottom-0 left-0 w-12 h-12 border-l-2 border-b-2 border-luxury-tan/30 rounded-bl-2xl z-10 pointer-events-none" />
              <div className="absolute bottom-0 right-0 w-12 h-12 border-r-2 border-b-2 border-luxury-tan/30 rounded-br-2xl z-10 pointer-events-none" />

              <Image
                src={mainSrc}
                alt={food.name}
                fill
                className="object-cover"
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </div>

            {images.length > 1 && (
              <div className="flex gap-3 overflow-x-auto pb-2 mt-4">
                {images.map((img, i) => (
                  <button
                    key={i}
                    type="button"
                    onClick={() => setMainImage(i)}
                    className={`relative h-20 w-20 shrink-0 rounded-xl overflow-hidden border-2 transition-all ${mainImage === i
                        ? "border-luxury-tan ring-2 ring-luxury-tan/20"
                        : "border-luxury-tan/20 hover:border-luxury-tan/40"
                      }`}
                  >
                    <Image src={img.url} alt="" fill className="object-cover" sizes="80px" />
                  </button>
                ))}
              </div>
            )}
          </motion.div>

          {/* Details Section */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <div className="flex items-center gap-3 mb-3">
                  <span className="w-6 h-px bg-luxury-tan" />
                  <DiamondIcon className="w-2 h-2 text-luxury-tan" />
                  <span className="text-xs text-luxury-neutral-muted uppercase tracking-wider">
                    {food.categoryName || "Delicacy"}
                  </span>
                </div>
                <h1 className="font-display text-3xl md:text-4xl font-bold text-luxury-primary">
                  {food.name}
                </h1>
              </div>
              <button
                type="button"
                onClick={toggleFavorite}
                className="p-3 rounded-full border border-luxury-tan/20 hover:border-luxury-tan/40 transition-colors"
                aria-label={isFav ? "Remove from favorites" : "Add to favorites"}
              >
                {isFav ? (
                  <HiHeart className="w-6 h-6 text-red-500" />
                ) : (
                  <HiOutlineHeart className="w-6 h-6 text-luxury-neutral-muted" />
                )}
              </button>
            </div>

            <p className="mt-6">
              <span className="text-sm text-luxury-neutral-muted">From </span>
              <span className="text-3xl font-bold bg-gradient-to-r from-luxury-tan via-amber-500 to-luxury-accent bg-clip-text text-transparent">
                LKR {totalPrice.toLocaleString()}
              </span>
            </p>

            <p className="mt-4 text-luxury-primary/80 leading-relaxed">{food.description}</p>

            {food.variations && food.variations.length > 0 && (
              <div className="mt-8 space-y-5">
                {food.variations.map((v) => {
                  const opts = getOptionDisplay(v);
                  if (!opts.length) return null;
                  return (
                    <div key={v.name}>
                      <label className="block text-sm font-medium text-luxury-primary mb-2">
                        {v.name.charAt(0).toUpperCase() + v.name.slice(1)}
                      </label>
                      <select
                        value={selections[v.name]?.name ?? ""}
                        onChange={(e) => {
                          const o = opts.find((x) => x.name === e.target.value);
                          if (o) setSelections((s) => ({ ...s, [v.name]: o }));
                        }}
                        className="w-full max-w-xs px-4 py-3 rounded-xl bg-white border border-luxury-tan/20 text-luxury-primary focus:outline-none focus:border-luxury-tan focus:ring-2 focus:ring-luxury-tan/20 transition-all"
                      >
                        {opts.map((o) => (
                          <option key={o.name} value={o.name}>
                            {o.name}
                            {o.additionalPrice > 0 ? ` (+LKR ${o.additionalPrice})` : ""}
                          </option>
                        ))}
                      </select>
                    </div>
                  );
                })}
              </div>
            )}

            <div className="mt-8 flex flex-wrap items-center gap-4">
              {/* Quantity Selector */}
              <div className="flex items-center rounded-xl border border-luxury-tan/20 overflow-hidden bg-white">
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  className="h-12 w-12 flex items-center justify-center text-luxury-primary/70 hover:bg-luxury-tan/5 transition-colors text-lg"
                >
                  −
                </button>
                <span className="h-12 w-12 flex items-center justify-center font-semibold text-luxury-primary border-x border-luxury-tan/10">
                  {quantity}
                </span>
                <button
                  type="button"
                  onClick={() => setQuantity((q) => q + 1)}
                  className="h-12 w-12 flex items-center justify-center text-luxury-primary/70 hover:bg-luxury-tan/5 transition-colors text-lg"
                >
                  +
                </button>
              </div>

              {/* Add to Cart */}
              <button
                type="button"
                onClick={addToCart}
                className="group relative flex-1 min-w-[200px] flex items-center justify-center gap-2 py-4 rounded-xl overflow-hidden transition-all hover:scale-[1.02]"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-luxury-tan via-amber-500 to-luxury-accent" />
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700" />
                <span className="relative z-10 text-luxury-primary font-semibold">Add to Cart</span>
              </button>
            </div>

            {/* Accordions */}
            <div className="mt-10 space-y-3">
              <details className="rounded-xl border border-luxury-tan/20 bg-white overflow-hidden group">
                <summary className="p-4 cursor-pointer font-medium text-luxury-primary flex items-center justify-between hover:bg-luxury-tan/5 transition-colors">
                  Product Details
                  <span className="text-luxury-tan">+</span>
                </summary>
                <div className="p-4 pt-0 text-luxury-primary/70 text-sm">
                  {food.description}
                </div>
              </details>
              <details className="rounded-xl border border-luxury-tan/20 bg-white overflow-hidden group">
                <summary className="p-4 cursor-pointer font-medium text-luxury-primary flex items-center justify-between hover:bg-luxury-tan/5 transition-colors">
                  Delivery Information
                  <span className="text-luxury-tan">+</span>
                </summary>
                <div className="p-4 pt-0 text-luxury-primary/70 text-sm space-y-2">
                  <p>We deliver within the city with a minimum order of LKR 500. Delivery charges may apply based on distance.</p>
                  <p>Orders placed before 12 PM can be delivered the same day. For larger orders, please place at least 24 hours in advance.</p>
                </div>
              </details>
            </div>
          </motion.div>
        </div>

        {/* Related Products */}
        {related.length > 0 && (
          <section className="mt-24">
            <div className="text-center mb-10">
              <div className="flex items-center justify-center gap-3 mb-4">
                <span className="w-8 h-px bg-luxury-tan" />
                <DiamondIcon className="w-3 h-3 text-luxury-tan" />
                <span className="w-8 h-px bg-luxury-tan" />
              </div>
              <h2 className="font-display text-2xl md:text-3xl font-bold text-luxury-primary">
                You May Also Like
              </h2>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {related.map((r, i) => (
                <motion.div
                  key={r.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.05 }}
                >
                  <Link
                    href={`/product/${r.id}`}
                    className="group block rounded-2xl overflow-hidden bg-white shadow-lg border border-transparent hover:border-luxury-tan/20 transition-all"
                  >
                    <div className="relative aspect-[4/3] overflow-hidden">
                      <Image
                        src={r.imageUrls?.[0]?.url ?? "/images/placeholder.svg"}
                        alt={r.name}
                        fill
                        className="object-cover group-hover:scale-110 transition-transform duration-700"
                        sizes="(max-width: 768px) 100vw, 33vw"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-luxury-primary/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                    </div>
                    <div className="p-5">
                      <h3 className="font-display text-lg font-semibold text-luxury-primary group-hover:text-luxury-tan transition-colors">
                        {r.name}
                      </h3>
                      <p className="text-luxury-neutral-muted text-sm mt-1 line-clamp-1">
                        {r.description}
                      </p>
                      <p className="mt-3 font-bold bg-gradient-to-r from-luxury-tan via-amber-500 to-luxury-accent bg-clip-text text-transparent">
                        LKR {r.basePrice.toLocaleString()}
                      </p>
                    </div>
                  </Link>
                </motion.div>
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
