"use client";

import Link from "next/link";
import { FaMugHot, FaBirthdayCake, FaFire } from "react-icons/fa";
import { motion } from "framer-motion";
import { DiamondIcon, GoldParticles } from "@/components/ui/luxury-elements";

const POINTS = [
  {
    icon: FaMugHot,
    title: "Fresh & Handmade",
    text: "Every product is baked fresh daily using premium ingredients sourced from trusted suppliers.",
  },
  {
    icon: FaBirthdayCake,
    title: "Custom Creations",
    text: "Personalized cakes and desserts designed to make your special occasions unforgettable.",
  },
  {
    icon: FaFire,
    title: "Quality You Can Taste",
    text: "No artificial preservatives, just pure, authentic flavors crafted with passion.",
  },
];

export function WhyUs() {
  return (
    <section id="why-us" className="relative py-20 md:py-28 bg-luxury-primary overflow-hidden">
      {/* Luxury background effects */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(215,191,164,0.08),transparent_60%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_left,rgba(148,79,28,0.06),transparent_60%)]" />
      <GoldParticles count={8} />

      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="grid lg:grid-cols-12 gap-12 items-stretch">
          {/* Left intro card */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-4 relative"
          >
            <div className="relative h-full rounded-2xl backdrop-blur-xl bg-white/5 border border-luxury-tan/20 p-8 flex flex-col">
              {/* Gold corner frames */}
              <div className="absolute -top-1 -left-1 w-12 h-12 border-l-2 border-t-2 border-luxury-tan/40 rounded-tl-2xl pointer-events-none" />
              <div className="absolute -bottom-1 -right-1 w-12 h-12 border-r-2 border-b-2 border-luxury-tan/40 rounded-br-2xl pointer-events-none" />

              <div className="flex items-center gap-3 mb-6">
                <DiamondIcon className="w-4 h-4 text-luxury-tan" />
                <span className="text-luxury-tan text-sm font-medium tracking-[0.15em] uppercase">
                  Why Mensa
                </span>
              </div>

              <h3 className="font-display text-2xl md:text-3xl font-bold text-white mb-4">
                Why Choose{" "}
                <span className="bg-gradient-to-r from-luxury-tan via-amber-400 to-luxury-accent bg-clip-text text-transparent">
                  Mensa
                </span>
              </h3>

              <p className="text-white/70 flex-1 leading-relaxed">
                At Mensa Eatery, we believe that great baking is an art, and every
                treat should be a masterpiece. Using only the finest ingredients,
                we craft our pastries, cakes, and savory delights with care and
                precision that you can taste in every bite.
              </p>

              <Link
                href="/about"
                className="group mt-6 inline-flex items-center gap-3 text-luxury-tan hover:text-amber-400 font-medium transition-colors"
              >
                Learn More About Us
                <span className="group-hover:translate-x-1 transition-transform duration-300">→</span>
              </Link>
            </div>
          </motion.div>

          {/* Right feature cards */}
          <div className="lg:col-span-8 grid sm:grid-cols-3 gap-6">
            {POINTS.map(({ icon: Icon, title, text }, i) => (
              <motion.div
                key={title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.15 }}
                className="group relative"
              >
                <div className="relative h-full rounded-2xl backdrop-blur-xl bg-white/5 border border-luxury-tan/10 p-6 flex flex-col items-center text-center hover:border-luxury-tan/30 transition-all duration-500 hover:bg-white/[0.08]">
                  {/* Glow effect on hover */}
                  <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 shadow-[0_0_40px_rgba(215,191,164,0.1)]" />

                  {/* Icon */}
                  <div className="relative flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-luxury-tan/20 to-luxury-accent/10 border border-luxury-tan/20 mb-5 group-hover:scale-110 transition-transform duration-500">
                    <Icon className="w-7 h-7 text-luxury-tan" />
                  </div>

                  {/* Diamond divider */}
                  <div className="flex items-center gap-2 mb-4">
                    <span className="w-4 h-px bg-luxury-tan/30" />
                    <DiamondIcon className="w-2 h-2 text-luxury-tan/50" />
                    <span className="w-4 h-px bg-luxury-tan/30" />
                  </div>

                  <h4 className="font-display text-lg font-semibold text-white mb-3">
                    {title}
                  </h4>

                  <p className="text-white/60 text-sm leading-relaxed">
                    {text}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
