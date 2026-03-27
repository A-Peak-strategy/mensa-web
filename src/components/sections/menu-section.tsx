"use client";

import { useState, useEffect, useMemo } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { HiSearch, HiX, HiAdjustments } from "react-icons/hi";
import { fetchCategories, fetchFoodsByCategory, fetchAllFoods, type Category, type Food } from "@/lib/api";
import { TiltCardSimple } from "@/components/ui/TiltCard";
import { MenuCardSkeleton } from "@/components/ui/skeleton";

function capitalize(s: string) {
  return s.charAt(0).toUpperCase() + s.slice(1);
}

const PRICE_RANGES = [
  { label: "All Prices", min: 0, max: Infinity },
  { label: "Under LKR 500", min: 0, max: 500 },
  { label: "LKR 500 - 1,000", min: 500, max: 1000 },
  { label: "LKR 1,000 - 2,500", min: 1000, max: 2500 },
  { label: "Over LKR 2,500", min: 2500, max: Infinity },
];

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

export function MenuSection() {
  const [categories, setCategories] = useState<Category[]>([]);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [foods, setFoods] = useState<Food[]>([]);
  const [loading, setLoading] = useState(true);
  const [loadingFoods, setLoadingFoods] = useState(false);

  // Search and filter state
  const [searchQuery, setSearchQuery] = useState("");
  const [priceRange, setPriceRange] = useState(0);
  const [showFilters, setShowFilters] = useState(false);

  useEffect(() => {
    let mounted = true;
    fetchCategories()
      .then((data) => {
        if (mounted) {
          const filteredData = (data || []).filter(c => c.name.toLowerCase() !== "all");
          setCategories([{ id: "all", name: "All" }, ...filteredData]);
          setSelectedId("all");
        }
      })
      .catch(() => {
        if (mounted) {
          setCategories([{ id: "all", name: "All" }]);
          setSelectedId("all");
        }
      })
      .finally(() => {
        if (mounted) setLoading(false);
      });
    return () => { mounted = false; };
  }, []);

  useEffect(() => {
    if (!selectedId) return;
    setLoadingFoods(true);

    const fetchPromise = selectedId === "all"
      ? fetchAllFoods()
      : fetchFoodsByCategory(selectedId);

    fetchPromise
      .then(setFoods)
      .catch(() => setFoods([]))
      .finally(() => setLoadingFoods(false));
  }, [selectedId]);

  // Filter foods based on search and price range
  const filteredFoods = useMemo(() => {
    const range = PRICE_RANGES[priceRange];
    return foods.filter((food) => {
      const matchesSearch = searchQuery === "" ||
        food.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        food.description?.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesPrice = food.basePrice >= range.min && food.basePrice <= range.max;
      return matchesSearch && matchesPrice;
    });
  }, [foods, searchQuery, priceRange]);

  const selected = categories.find((c) => c.id === selectedId);
  const hasActiveFilters = searchQuery !== "" || priceRange !== 0;

  const clearFilters = () => {
    setSearchQuery("");
    setPriceRange(0);
  };

  return (
    <section id="menu" className="relative py-20 md:py-28 bg-luxury-neutral-warm overflow-hidden">
      {/* Luxury background effects */}
      <div className="absolute top-0 right-0 w-1/2 h-1/2 bg-[radial-gradient(ellipse,rgba(215,191,164,0.1),transparent_70%)]" />
      <div className="absolute bottom-0 left-0 w-1/2 h-1/2 bg-[radial-gradient(ellipse,rgba(148,79,28,0.06),transparent_70%)]" />

      <div className="container mx-auto px-4 md:px-6 relative z-10">
        {/* Luxury heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          className="text-center mb-14"
        >
          <div className="flex items-center justify-center gap-3 mb-4">
            <span className="w-8 h-px bg-luxury-tan" />
            <DiamondIcon className="w-3 h-3 text-luxury-tan" />
            <span className="w-8 h-px bg-luxury-tan" />
          </div>
          <p className="text-luxury-tan text-sm font-medium tracking-[0.2em] uppercase mb-4">
            Curated Platters & Boxes
          </p>
          <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-luxury-primary">
            Signature <span className="bg-gradient-to-r from-luxury-tan via-amber-500 to-luxury-accent bg-clip-text text-transparent">Collections</span>
          </h2>
          <p className="mt-4 text-luxury-neutral-muted max-w-xl mx-auto">
            Discover our carefully curated selection of artisanal dishes, crafted with passion and the finest ingredients.
          </p>
        </motion.div>

        {loading ? (
          <div className="flex justify-center py-16">
            <div className="relative">
              <div className="h-12 w-12 animate-spin rounded-full border-2 border-luxury-tan border-t-transparent" />
              <DiamondIcon className="absolute inset-0 m-auto w-4 h-4 text-luxury-tan animate-pulse" />
            </div>
          </div>
        ) : categories.length === 0 ? (
          <div className="text-center py-16">
            <DiamondIcon className="w-8 h-8 text-luxury-tan/30 mx-auto mb-4" />
            <p className="text-luxury-neutral-muted">No categories found.</p>
          </div>
        ) : (
          <>
            {/* Luxury Search and Filter Bar */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="mb-10"
            >
              <div className="flex flex-col sm:flex-row gap-4 max-w-2xl mx-auto">
                {/* Search Input with gold accent */}
                <div className="relative flex-1 group">
                  <HiSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-luxury-neutral-muted group-focus-within:text-luxury-tan w-5 h-5 transition-colors" />
                  <input
                    type="text"
                    placeholder="Search menu items..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full pl-12 pr-10 py-3.5 rounded-full bg-white border border-luxury-tan/20 text-luxury-primary placeholder:text-luxury-neutral-muted focus:outline-none focus:border-luxury-tan focus:ring-2 focus:ring-luxury-tan/20 transition-all shadow-sm"
                  />
                  {searchQuery && (
                    <button
                      type="button"
                      onClick={() => setSearchQuery("")}
                      className="absolute right-4 top-1/2 -translate-y-1/2 text-luxury-neutral-muted hover:text-luxury-tan transition-colors"
                    >
                      <HiX className="w-5 h-5" />
                    </button>
                  )}
                </div>

                {/* Filter Toggle with gold styling */}
                <button
                  type="button"
                  onClick={() => setShowFilters(!showFilters)}
                  className={`flex items-center gap-2 px-6 py-3.5 rounded-full font-medium transition-all duration-300 ${showFilters || hasActiveFilters
                    ? "bg-gradient-to-r from-luxury-tan via-amber-500 to-luxury-accent text-luxury-primary shadow-lg"
                    : "bg-white border border-luxury-tan/20 text-luxury-neutral-muted hover:border-luxury-tan hover:text-luxury-tan"
                    }`}
                >
                  <HiAdjustments className="w-5 h-5" />
                  <span>Filter</span>
                  {hasActiveFilters && (
                    <span className={`w-2 h-2 rounded-full ${showFilters || hasActiveFilters ? "bg-luxury-primary" : "bg-luxury-tan"}`} />
                  )}
                </button>
              </div>

              {/* Price Range Filter with luxury styling */}
              <AnimatePresence>
                {showFilters && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.2 }}
                    className="overflow-hidden"
                  >
                    <div className="flex flex-wrap justify-center gap-2 mt-6 pt-6 border-t border-luxury-tan/20">
                      {PRICE_RANGES.map((range, idx) => (
                        <button
                          key={range.label}
                          type="button"
                          onClick={() => setPriceRange(idx)}
                          className={`px-4 py-2.5 rounded-full text-sm font-medium transition-all duration-300 ${priceRange === idx
                            ? "bg-gradient-to-r from-luxury-tan to-amber-500 text-luxury-primary shadow-md"
                            : "bg-white text-luxury-neutral-muted hover:bg-luxury-tan/10 hover:text-luxury-tan border border-luxury-tan/20"
                            }`}
                        >
                          {range.label}
                        </button>
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>

            {/* Category Tabs with luxury styling */}
            <div className="flex flex-wrap justify-center gap-3 mb-12">
              {categories.map((c, i) => (
                <motion.button
                  key={c.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.05 }}
                  type="button"
                  onClick={() => setSelectedId(c.id)}
                  className={`relative rounded-full px-6 py-3 text-sm font-medium transition-all duration-300 ${selectedId === c.id
                    ? "bg-luxury-primary text-white shadow-lg"
                    : "bg-white text-luxury-neutral-muted hover:text-luxury-primary border border-luxury-tan/20 hover:border-luxury-tan/40"
                    }`}
                >
                  {selectedId === c.id && (
                    <motion.div
                      layoutId="activeCategory"
                      className="absolute inset-0 rounded-full bg-luxury-primary -z-10"
                      transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                    />
                  )}
                  <span className="relative z-10">{capitalize(c.name)}</span>
                </motion.button>
              ))}
            </div>

            {selected && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="text-center mb-10"
              >
                <div className="flex items-center justify-center gap-4 mb-2">
                  <span className="w-12 h-px bg-gradient-to-r from-transparent to-luxury-tan/50" />
                  <p className="text-luxury-tan text-xs uppercase tracking-[0.2em]">Menu</p>
                  <span className="w-12 h-px bg-gradient-to-l from-transparent to-luxury-tan/50" />
                </div>
                <h3 className="font-display text-2xl font-semibold bg-gradient-to-r from-luxury-tan via-amber-500 to-luxury-accent bg-clip-text text-transparent">
                  {capitalize(selected.name)}
                </h3>
                {hasActiveFilters && (
                  <button
                    type="button"
                    onClick={clearFilters}
                    className="mt-3 text-sm text-luxury-tan hover:text-amber-500 transition-colors"
                  >
                    Clear filters ({filteredFoods.length} of {foods.length} items)
                  </button>
                )}
              </motion.div>
            )}

            {loadingFoods ? (
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {[1, 2, 3, 4, 5, 6].map((i) => (
                  <MenuCardSkeleton key={i} />
                ))}
              </div>
            ) : filteredFoods.length === 0 ? (
              <div className="text-center py-4">
                {/* <DiamondIcon className="w-8 h-8 text-luxury-tan/30 mx-auto mb-4" />
                <p className="text-luxury-neutral-muted">
                  {hasActiveFilters
                    ? "No items match your search criteria."
                    : "No items in this category."}
                </p> */}
                {/* <div className="relative w-full max-w-[380px] sm:max-w-[480px] aspect-[4/3] mx-auto mt-8 opacity-90 drop-shadow-sm">
                  <Image
                    src="/images/no-items-found.png"
                    alt="No items found"
                    fill
                    className="object-contain"
                  />
                </div> */}
                <div className="relative w-full max-w-[600px] lg:max-w-[800px] aspect-[4/3] mx-auto mt-12 opacity-95">
                  <Image
                    src="/images/no-items-found.png"
                    alt="No items found"
                    fill
                    className="object-contain"
                    priority
                  />
                </div>
                {hasActiveFilters && (
                  <button
                    type="button"
                    onClick={clearFilters}
                    className="mt-6 text-luxury-tan hover:text-amber-500 transition-colors"
                  >
                    Clear filters
                  </button>
                )}
              </div>
            ) : (
              <motion.div
                layout
                className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6"
              >
                <AnimatePresence mode="popLayout">
                  {filteredFoods.map((item, i) => (
                    <motion.div
                      key={item.id}
                      layout
                      initial={{ opacity: 0, y: 24 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.4, delay: i * 0.05, ease: "easeOut" }}
                    >
                      <TiltCardSimple className="group bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-500 hover:-translate-y-1 border border-transparent hover:border-luxury-tan/20">
                        <Link href={`/product/${item.id}`} className="block p-4">
                          <div className="relative aspect-[4/3] rounded-xl overflow-hidden bg-luxury-primary/5 mb-4 ring-1 ring-luxury-tan/10">
                            <Image
                              src={
                                item.imageUrls?.[0]?.url ||
                                "/images/placeholder.svg"
                              }
                              alt={item.name}
                              fill
                              className="object-cover transition-transform duration-700 group-hover:scale-110"
                              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-luxury-primary/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-end justify-center pb-6">
                              <span className="px-5 py-2 rounded-full bg-white/20 backdrop-blur-sm border border-white/30 text-white text-sm font-medium">
                                View Details →
                              </span>
                            </div>
                          </div>
                          <h4 className="font-display text-xl font-semibold text-luxury-primary group-hover:text-luxury-accent transition-colors">
                            {item.name}
                          </h4>
                          <p className="mt-1 text-luxury-neutral-muted text-sm line-clamp-2">
                            {item.description}
                          </p>
                          <div className="mt-3 flex items-center justify-between">
                            <p className="font-semibold bg-gradient-to-r from-luxury-tan to-amber-500 bg-clip-text text-transparent text-lg">
                              LKR {item.basePrice.toLocaleString()}
                            </p>
                            <DiamondIcon className="w-3 h-3 text-luxury-tan/40 group-hover:text-luxury-tan transition-colors" />
                          </div>
                        </Link>
                      </TiltCardSimple>
                    </motion.div>
                  ))}
                </AnimatePresence>
              </motion.div>
            )}
          </>
        )}
      </div>
    </section>
  );
}
