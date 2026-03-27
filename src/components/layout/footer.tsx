"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import {
  FaTwitter,
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
} from "react-icons/fa";
import { DiamondIcon, GoldLine } from "@/components/ui/luxury-elements";

const NAV = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/menu", label: "Menu" },
  { href: "/events", label: "Events" },
  { href: "/gallery", label: "Gallery" },
  { href: "/contact", label: "Contact" },
];

const SOCIAL = [
  { href: "#", icon: FaTwitter, label: "Twitter" },
  { href: "#", icon: FaFacebookF, label: "Facebook" },
  { href: "#", icon: FaInstagram, label: "Instagram" },
  { href: "#", icon: FaLinkedinIn, label: "LinkedIn" },
];

export function Footer() {
  return (
    <footer className="relative bg-luxury-primary text-luxury-neutral overflow-hidden">
      {/* Luxury background effects */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(215,191,164,0.05),transparent_60%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_right,rgba(148,79,28,0.08),transparent_50%)]" />

      {/* Gold particles */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(10)].map((_, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 20 }}
            animate={{
              opacity: [0, 0.4, 0],
              y: [20, -80],
            }}
            transition={{
              duration: 8 + Math.random() * 4,
              repeat: Infinity,
              delay: i * 0.8,
            }}
            className="absolute w-0.5 h-0.5 rounded-full bg-luxury-tan/50"
            style={{ left: `${10 + Math.random() * 80}%`, bottom: 0 }}
          />
        ))}
      </div>

      <div className="container mx-auto px-4 md:px-6 py-16 md:py-20 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 lg:gap-8">
          {/* Brand section */}
          <div className="lg:col-span-4">
            <Link href="/" className="inline-flex items-center gap-2 mb-6 group">
              <Image
                src="/images/Logo.svg"
                alt="Mensa"
                width={40}
                height={40}
                className="opacity-80 group-hover:opacity-100 transition-opacity"
              />
              <span className="font-display text-2xl font-semibold text-luxury-neutral">
                mensa
              </span>
              <motion.span
                className="text-luxury-tan text-2xl"
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                .
              </motion.span>
            </Link>

            <div className="space-y-4">
              <div className="flex items-center gap-3 text-luxury-neutral/70 text-sm">
                <DiamondIcon className="w-3 h-3 text-luxury-tan flex-shrink-0" />
                <span className="text-luxury-neutral/90 font-medium">Contact us any time</span>
              </div>
            </div>
          </div>

          {/* Navigation */}
          <div className="lg:col-span-2">
            <p className="flex items-center gap-2 uppercase tracking-[0.2em] text-luxury-tan text-xs font-medium mb-5">
              <span className="w-6 h-px bg-luxury-tan/50" />
              Discover
            </p>
            <ul className="space-y-3">
              {NAV.map(({ href, label }) => (
                <li key={href}>
                  <Link
                    href={href}
                    className="text-luxury-neutral/70 hover:text-luxury-tan transition-colors text-sm inline-flex items-center gap-2 group"
                  >
                    <span className="w-0 group-hover:w-3 h-px bg-luxury-tan transition-all duration-300" />
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="lg:col-span-2">
            <p className="flex items-center gap-2 uppercase tracking-[0.2em] text-luxury-tan text-xs font-medium mb-5">
              <span className="w-6 h-px bg-luxury-tan/50" />
              Contact
            </p>
            <ul className="space-y-3 text-sm text-luxury-neutral/70">
              <li>
                <a
                  href="https://wa.me/94774702832"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-luxury-tan transition-colors inline-flex items-center gap-2"
                >
                  <span className="text-luxury-tan">WhatsApp</span>
                  077 470 2832
                </a>
              </li>
              <li>
                <a href="tel:+94768790273" className="hover:text-luxury-tan transition-colors">
                  +94 76 879 0273
                </a>
              </li>
              <li>
                <a href="mailto:hello@mensa.lk" className="hover:text-luxury-tan transition-colors">
                  hello@mensa.lk
                </a>
              </li>
            </ul>
          </div>

          {/* Actions */}
          <div className="lg:col-span-2">
            <p className="flex items-center gap-2 uppercase tracking-[0.2em] text-luxury-tan text-xs font-medium mb-5">
              <span className="w-6 h-px bg-luxury-tan/50" />
              Quick Links
            </p>
            <ul className="space-y-3">
              <li>
                <Link
                  href="/menu"
                  className="inline-flex items-center gap-2 text-luxury-neutral/70 hover:text-luxury-tan transition-colors text-sm"
                >
                  View Menu →
                </Link>
              </li>
              <li>
                <Link
                  href="/quote"
                  className="inline-flex items-center gap-2 text-luxury-neutral/70 hover:text-luxury-tan transition-colors text-sm"
                >
                  Get a Quote →
                </Link>
              </li>
              <li>
                <Link
                  href="/track-order"
                  className="inline-flex items-center gap-2 text-luxury-neutral/70 hover:text-luxury-tan transition-colors text-sm"
                >
                  Track Order →
                </Link>
              </li>
              <li>
                <Link
                  href="/favorites"
                  className="inline-flex items-center gap-2 text-luxury-neutral/70 hover:text-luxury-tan transition-colors text-sm"
                >
                  My Favorites →
                </Link>
              </li>
            </ul>
          </div>

          {/* Socials */}
          <div className="lg:col-span-2">
            <p className="flex items-center gap-2 uppercase tracking-[0.2em] text-luxury-tan text-xs font-medium mb-5">
              <span className="w-6 h-px bg-luxury-tan/50" />
              Follow Us
            </p>
            <div className="flex gap-3">
              {SOCIAL.map(({ href, icon: Icon, label }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-luxury-neutral/20 text-luxury-neutral/60 hover:border-luxury-tan/50 hover:text-luxury-tan hover:bg-luxury-tan/10 transition-all duration-300"
                >
                  <Icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Divider with diamond */}
        <div className="mt-16 mb-8 flex items-center gap-4">
          <div className="flex-1 h-px bg-gradient-to-r from-transparent via-luxury-neutral/20 to-luxury-neutral/20" />
          <DiamondIcon className="w-3 h-3 text-luxury-tan/40" />
          <div className="flex-1 h-px bg-gradient-to-l from-transparent via-luxury-neutral/20 to-luxury-neutral/20" />
        </div>

        {/* Copyright */}
        <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-luxury-neutral/40 text-sm">
            © {new Date().getFullYear()} <span className="text-luxury-tan">Mensa Eatery</span> · Crafted with passion
          </p>
          <p className="text-luxury-neutral/30 text-xs tracking-wider">
            Premium Dining Experience
          </p>
        </div>
      </div>
    </footer>
  );
}
