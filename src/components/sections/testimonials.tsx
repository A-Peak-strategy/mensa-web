"use client";

import { motion } from "framer-motion";
import { FaStar, FaQuoteLeft } from "react-icons/fa";
import { LuxuryHeading, DiamondIcon, GoldParticles } from "@/components/ui/luxury-elements";

const REVIEWS = [
  {
    source: "Google",
    quote: "Always so delicious. The staff is incredible and attentive. My favorite bakery in town.",
    author: "James T.",
    stars: 5,
  },
  {
    source: "Google",
    quote: "The restaurant is very clean, food is amazing and servers very attentive. You will not regret eating here.",
    author: "Elizabeth M.",
    stars: 5,
  },
  {
    source: "Google",
    quote: "I had some of the best pastries around… everything was incredible. Highly recommend!",
    author: "Rahul S.",
    stars: 5,
  },
];

export function Testimonials() {
  return (
    <section id="testimonials" className="relative py-20 md:py-28 bg-luxury-neutral-warm overflow-hidden">
      {/* Luxury background effects */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(215,191,164,0.06),transparent_70%)]" />
      <GoldParticles count={6} />

      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <LuxuryHeading
          subtitle="Testimonials"
          title="What Our Guests Say"
          description="Real experiences from our valued customers who've made us their favorite."
        />

        <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto mt-12">
          {REVIEWS.map((r, i) => (
            <motion.div
              key={r.author}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15 }}
              className="group relative"
            >
              {/* Card */}
              <div className="relative h-full rounded-2xl bg-white border border-luxury-tan/10 p-8 shadow-lg hover:shadow-xl transition-shadow duration-500">
                {/* Gold corner accents */}
                <div className="absolute top-0 left-0 w-8 h-8 border-l-2 border-t-2 border-luxury-tan/30 rounded-tl-2xl pointer-events-none" />
                <div className="absolute bottom-0 right-0 w-8 h-8 border-r-2 border-b-2 border-luxury-tan/30 rounded-br-2xl pointer-events-none" />

                {/* Quote icon */}
                <div className="flex items-center justify-center w-12 h-12 rounded-full bg-gradient-to-br from-luxury-tan/20 to-luxury-accent/10 mb-6">
                  <FaQuoteLeft className="w-5 h-5 text-luxury-tan" />
                </div>

                {/* Stars */}
                <div className="flex gap-1 mb-4">
                  {Array.from({ length: r.stars }).map((_, j) => (
                    <FaStar key={j} className="w-4 h-4 text-amber-400" />
                  ))}
                </div>

                {/* Quote */}
                <p className="text-luxury-primary/80 leading-relaxed mb-6">
                  &ldquo;{r.quote}&rdquo;
                </p>

                {/* Author */}
                <div className="flex items-center gap-3 pt-4 border-t border-luxury-tan/10">
                  <div className="flex items-center justify-center w-10 h-10 rounded-full bg-gradient-to-br from-luxury-tan to-luxury-accent text-white font-semibold text-sm">
                    {r.author.charAt(0)}
                  </div>
                  <div>
                    <p className="font-semibold text-luxury-primary">{r.author}</p>
                    <p className="text-xs text-luxury-neutral-muted">via {r.source}</p>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Overall rating */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-16 flex flex-col items-center"
        >
          <div className="flex items-center gap-3 mb-4">
            <span className="w-12 h-px bg-luxury-tan/30" />
            <DiamondIcon className="w-4 h-4 text-luxury-tan" />
            <span className="w-12 h-px bg-luxury-tan/30" />
          </div>

          <div className="flex items-center gap-3 mb-2">
            <div className="flex gap-1">
              {Array.from({ length: 5 }).map((_, i) => (
                <FaStar key={i} className="w-5 h-5 text-amber-400" />
              ))}
            </div>
          </div>

          <div className="flex items-baseline gap-2">
            <span className="font-display text-4xl font-bold bg-gradient-to-r from-luxury-tan via-amber-500 to-luxury-accent bg-clip-text text-transparent">
              4.9
            </span>
            <span className="text-luxury-neutral-muted">/ 5</span>
          </div>

          <p className="mt-2 text-luxury-neutral-muted text-sm">
            Based on <span className="text-luxury-tan font-medium">191+</span> verified reviews
          </p>
        </motion.div>
      </div>
    </section>
  );
}
