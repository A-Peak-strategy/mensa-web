"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { HiOutlineMenuAlt3, HiX, HiHeart } from "react-icons/hi";
import { FaCartPlus } from "react-icons/fa";
import { useAuth } from "@/contexts/auth-context";
import { useCart } from "@/contexts/cart-context";
import { useFavorites } from "@/contexts/favorites-context";
import { CartDrawer } from "../cart/cart-drawer";

const NAV = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/menu", label: "Menu" },
  { href: "/events", label: "Events" },
  { href: "/gallery", label: "Gallery" },
  { href: "/contact", label: "Contact" },
];

export function Header() {
  const pathname = usePathname();
  const { user, loading } = useAuth();
  const { totalItems, refresh } = useCart();
  const { favoritesCount } = useFavorites();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const isHome = pathname === "/";
  const isTransparent = !scrolled && isHome;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 48);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    refresh();
  }, [pathname, refresh]);

  return (
    <>
      <motion.header
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${isTransparent
            ? "bg-transparent"
            : "backdrop-blur-xl bg-luxury-primary/80 border-b border-white/10 shadow-[0_8px_32px_rgba(0,0,0,0.12)]"
          }`}
      >
        <div className="container mx-auto px-4 md:px-6 flex h-16 md:h-20 items-center justify-between">
          {/* Logo */}
          <Link
            href="/"
            className="group flex items-center gap-2 transition-all duration-300"
          >
            <motion.div
              whileHover={{ scale: 1.05, rotate: -5 }}
              transition={{ type: "spring", stiffness: 300 }}
            >
              <Image
                src="/images/Logo.svg"
                alt="Mensa"
                width={48}
                height={48}
                className="h-10 w-10 md:h-12 md:w-12 object-contain"
              />
            </motion.div>
            <div className="flex items-baseline">
              <span className={`font-display text-2xl md:text-3xl font-semibold tracking-tight transition-colors duration-300 ${isTransparent ? "text-white" : "text-white"
                }`}>
                Mensa
              </span>
              <motion.span
                className="text-luxury-tan font-display text-2xl"
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
              >
                .
              </motion.span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-1">
            {NAV.map(({ href, label }, i) => {
              const active = pathname === href;
              return (
                <motion.div
                  key={href}
                  initial={{ opacity: 0, y: -20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 * i, duration: 0.5 }}
                >
                  <Link
                    href={href}
                    className={`relative px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                      active
                        ? "text-luxury-tan"
                        : isTransparent
                        ? "text-white/80 hover:text-white hover:bg-white/10"
                        : "text-white/70 hover:text-white hover:bg-white/10"
                    }`}
                  >
                    {active && (
                      <motion.div
                        layoutId="activeNav"
                        className="absolute inset-0 rounded-full bg-white/10 border border-white/20"
                        transition={{ type: "spring", stiffness: 380, damping: 30 }}
                      />
                    )}
                    <span className="relative z-10">{label}</span>
                  </Link>
                </motion.div>
              );
            })}
          </nav>

          {/* Right side actions */}
          <div className="flex items-center gap-2 md:gap-3">
            {/* Favorites */}
            <Link
              href="/favorites"
              className={`relative p-2.5 rounded-full transition-all duration-300 ${isTransparent
                  ? "text-white/80 hover:text-luxury-tan hover:bg-white/10"
                  : "text-white/70 hover:text-luxury-tan hover:bg-white/10"
                }`}
              aria-label="View favorites"
            >
              <HiHeart className="w-5 h-5" />
              {favoritesCount > 0 && (
                <motion.span
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  className="absolute -top-0.5 -right-0.5 flex h-4 w-4 items-center justify-center rounded-full bg-red-500 text-[10px] font-bold text-white"
                >
                  {favoritesCount > 9 ? "9+" : favoritesCount}
                </motion.span>
              )}
            </Link>

            {/* Cart */}
            <button
              type="button"
              onClick={() => setCartOpen(true)}
              className={`relative p-2.5 rounded-full transition-all duration-300 ${isTransparent
                  ? "text-white/80 hover:text-luxury-tan hover:bg-white/10"
                  : "text-white/70 hover:text-luxury-tan hover:bg-white/10"
                }`}
              aria-label="Open cart"
            >
              <FaCartPlus className="w-5 h-5" />
              {totalItems > 0 && (
                <motion.span
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  className="absolute -top-0.5 -right-0.5 flex h-4 w-4 items-center justify-center rounded-full bg-luxury-accent text-[10px] font-bold text-white"
                >
                  {totalItems > 99 ? "99" : totalItems}
                </motion.span>
              )}
            </button>

            {/* User */}
            {!loading && (
              <>
                {user ? (
                  <Link
                    href="/profile"
                    className="hidden md:flex items-center rounded-full overflow-hidden border-2 border-white/20 hover:border-luxury-tan/50 transition-all duration-300 hover:scale-105"
                  >
                    <Image
                      src={user.photoURL || "/img/avatar.png"}
                      alt=""
                      width={36}
                      height={36}
                      className="h-9 w-9 object-cover"
                    />
                  </Link>
                ) : (
                  <Link
                    href="/login"
                    className="hidden md:inline-flex px-5 py-2 rounded-full backdrop-blur-md bg-white/10 border border-white/20 text-white text-sm font-medium hover:bg-white/20 hover:border-white/40 transition-all duration-300"
                  >
                    Login
                  </Link>
                )}
              </>
            )}

            {/* CTA Button */}
            <Link
              href="/quote"
              className="hidden md:inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-gradient-to-r from-luxury-accent to-amber-600 text-white text-sm font-semibold hover:shadow-[0_0_24px_rgba(148,79,28,0.4)] hover:scale-105 transition-all duration-300"
            >
              Get Quote
              <span className="text-xs">→</span>
            </Link>

            {/* Mobile menu button */}
            <button
              type="button"
              onClick={() => setMobileOpen((o) => !o)}
              className={`lg:hidden p-2.5 rounded-full transition-all duration-300 ${isTransparent
                  ? "text-white hover:bg-white/10"
                  : "text-white hover:bg-white/10"
                }`}
              aria-label="Toggle menu"
            >
              <motion.div
                animate={{ rotate: mobileOpen ? 90 : 0 }}
                transition={{ duration: 0.3 }}
              >
                {mobileOpen ? <HiX className="w-6 h-6" /> : <HiOutlineMenuAlt3 className="w-6 h-6" />}
              </motion.div>
            </button>
          </div>
        </div>

        {/* Mobile menu with glassmorphism */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3 }}
              className="lg:hidden overflow-hidden"
            >
              <div className="backdrop-blur-xl bg-luxury-primary/95 border-t border-white/10">
                <nav className="container mx-auto px-4 py-6 flex flex-col gap-1">
                  {NAV.map(({ href, label }, i) => (
                    <motion.div
                      key={href}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.05 }}
                    >
                      <Link
                        href={href}
                        onClick={() => setMobileOpen(false)}
                        className={`block py-3 px-4 rounded-xl font-medium transition-all ${pathname === href
                            ? "text-luxury-tan bg-white/10"
                            : "text-white/80 hover:text-white hover:bg-white/5"
                          }`}
                      >
                        {label}
                      </Link>
                    </motion.div>
                  ))}

                  <div className="border-t border-white/10 mt-4 pt-4 flex flex-col gap-2">
                    <Link
                      href="/favorites"
                      onClick={() => setMobileOpen(false)}
                      className="flex items-center gap-3 py-3 px-4 rounded-xl text-white/80 hover:text-luxury-tan hover:bg-white/5 transition-all"
                    >
                      <HiHeart className="w-5 h-5" />
                      Favorites
                      {favoritesCount > 0 && (
                        <span className="ml-auto px-2 py-0.5 rounded-full bg-red-500 text-xs text-white">
                          {favoritesCount}
                        </span>
                      )}
                    </Link>

                    <Link
                      href="/track-order"
                      onClick={() => setMobileOpen(false)}
                      className="py-3 px-4 rounded-xl text-white/80 hover:text-luxury-tan hover:bg-white/5 transition-all"
                    >
                      Track Order
                    </Link>

                    <Link
                      href="/quote"
                      onClick={() => setMobileOpen(false)}
                      className="mt-2 py-3 text-center rounded-full bg-gradient-to-r from-luxury-accent to-amber-600 text-white font-semibold"
                    >
                      Get a Quote
                    </Link>

                    {user ? (
                      <Link
                        href="/profile"
                        onClick={() => setMobileOpen(false)}
                        className="py-3 px-4 rounded-xl text-luxury-tan font-medium"
                      >
                        My Profile
                      </Link>
                    ) : (
                      <Link
                        href="/login"
                        onClick={() => setMobileOpen(false)}
                        className="py-3 text-center rounded-full border border-white/20 text-white font-medium"
                      >
                        Login / Sign up
                      </Link>
                    )}
                  </div>
                </nav>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.header>

      <CartDrawer open={cartOpen} onClose={() => setCartOpen(false)} />
    </>
  );
}
