"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { LuxurySection, LuxuryHeading, DiamondIcon, GoldParticles } from "@/components/ui/luxury-elements";

export function About() {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });
  const imageY = useTransform(scrollYProgress, [0, 0.35, 0.65, 1], ["4%", "-6%", "-4%", "2%"]);

  return (
    <section ref={sectionRef} id="about" className="relative py-20 md:py-28 bg-luxury-neutral-warm overflow-hidden">
      {/* Luxury background effects */}
      <div className="absolute top-0 right-0 w-1/2 h-1/2 bg-[radial-gradient(ellipse,rgba(215,191,164,0.12),transparent_70%)]" />
      <div className="absolute bottom-0 left-0 w-1/2 h-1/2 bg-[radial-gradient(ellipse,rgba(148,79,28,0.08),transparent_70%)]" />
      <GoldParticles count={10} />

      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <LuxuryHeading
          subtitle="Crafting Memorable Experiences"
          title="More Than Food. We Craft Experiences."
          description="At Mensa, we create more than food — we craft elegant catering experiences designed for celebrations, gifting, and memorable gatherings."
        />

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left side - Image with luxury frame */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6 }}
            className="relative"
          >
            {/* Gold corner decorations */}
            <div className="absolute -top-3 -left-3 w-12 h-12 border-l-2 border-t-2 border-luxury-tan/50 z-10" />
            <div className="absolute -top-3 -right-3 w-12 h-12 border-r-2 border-t-2 border-luxury-tan/50 z-10" />
            <div className="absolute -bottom-3 -left-3 w-12 h-12 border-l-2 border-b-2 border-luxury-tan/50 z-10" />
            <div className="absolute -bottom-3 -right-3 w-12 h-12 border-r-2 border-b-2 border-luxury-tan/50 z-10" />

            <motion.div
              className="relative aspect-[4/3] rounded-2xl overflow-hidden bg-luxury-primary/5 ring-1 ring-luxury-tan/20"
              style={{ y: imageY }}
            >
              <Image
                src="/img/about.jpg"
                alt="Mensa"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
              {/* Subtle overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-luxury-primary/20 to-transparent" />
            </motion.div>

            {/* WhatsApp CTA with luxury styling */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
              className="mt-6 p-5 rounded-xl bg-gradient-to-r from-luxury-accent/10 to-luxury-tan/10 border border-luxury-tan/30 backdrop-blur-sm"
            >
              <div className="flex items-center gap-3 mb-2">
                <DiamondIcon className="w-4 h-4 text-luxury-tan" />
                <h3 className="font-display text-xl font-semibold text-luxury-accent">
                  Contact Us on WhatsApp
                </h3>
              </div>
              <a
                href="https://wa.me/94774702832"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-luxury-primary hover:text-luxury-accent transition-colors font-medium"
              >
                <span>+94 77 470 2832</span>
                <span className="text-luxury-tan">→</span>
              </a>
            </motion.div>
          </motion.div>

          {/* Right side - Content with luxury styling */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6 }}
            className="space-y-8"
          >
            {/* Quote with elegant styling */}
            <div className="relative pl-6 border-l-2 border-luxury-tan/40">
              <p className="text-lg text-luxury-primary/90 italic leading-relaxed">
                <span className="text-luxury-tan text-2xl">&ldquo;</span>
                At Mensa, we are passionate about crafting beautifully curated platters, premium bakery creations, and custom catering experiences that bring joy to every occasion. Using only the finest ingredients, we blend tradition with innovation to create flavors that delight the senses and elevate your events.
                <span className="text-luxury-tan text-2xl">&rdquo;</span>
              </p>
            </div>

            {/* Features with gold checkmarks */}
            <ul className="space-y-4">
              {[
                "We use premium-quality ingredients to ensure exceptional freshness and great taste for your events.",
                "Our culinary team combines time-honored recipes with modern catering techniques.",
                "From lavish food platters to personalized cakes, we make every celebration unforgettable.",
              ].map((item, i) => (
                <motion.li
                  key={i}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.1 * i }}
                  className="flex gap-4 text-luxury-primary/80"
                >
                  <span className="flex-shrink-0 w-6 h-6 rounded-full bg-gradient-to-br from-luxury-tan to-amber-500 flex items-center justify-center text-white text-sm">
                    ✓
                  </span>
                  <span className="leading-relaxed">{item}</span>
                </motion.li>
              ))}
            </ul>

            <p className="text-luxury-primary/70 leading-relaxed">
              Whether you need elegant gift packs or show-stopping event catering, Mensa
              is here to elevate your moments with handcrafted culinary experiences and
              impeccable service.
            </p>

            {/* Video CTA with luxury styling */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 }}
              className="relative inline-block pt-4"
            >
              <a
                href="https://www.youtube.com/watch?v=Y7f98aduVJ8"
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-4 px-6 py-3 rounded-full border border-luxury-tan/30 hover:border-luxury-tan/60 hover:bg-luxury-tan/5 transition-all duration-300"
              >
                <span className="w-12 h-12 rounded-full bg-gradient-to-br from-luxury-tan/20 to-luxury-accent/20 border border-luxury-tan/40 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                  <span className="text-luxury-accent text-lg ml-0.5">▶</span>
                </span>
                <span className="text-luxury-primary font-medium">Watch Our Story</span>
              </a>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
