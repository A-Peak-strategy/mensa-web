"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";

type PageHeroProps = {
  title: string;
  subtitle?: string;
  image?: string;
};

// Self-contained diamond icon
function DiamondIcon({ className = "" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
      <path d="M12 2L2 9L12 22L22 9L12 2Z" />
      <path d="M2 9H22" />
      <path d="M12 2L8 9L12 22L16 9L12 2Z" />
    </svg>
  );
}

// Gold particles for non-image heroes
function GoldParticles({ count = 8 }: { count?: number }) {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {Array.from({ length: count }).map((_, i) => (
        <motion.div
          key={i}
          className="absolute w-1 h-1 rounded-full bg-gradient-to-r from-luxury-tan to-amber-400"
          style={{
            left: `${10 + (i * 80) / count}%`,
            top: `${20 + Math.sin(i) * 30}%`,
          }}
          animate={{
            y: [0, -20, 0],
            opacity: [0.2, 0.6, 0.2],
            scale: [1, 1.5, 1],
          }}
          transition={{
            duration: 3 + i * 0.5,
            repeat: Infinity,
            delay: i * 0.3,
          }}
        />
      ))}
    </div>
  );
}

export function PageHero({ title, subtitle, image }: PageHeroProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "-25%"]);
  const scale = useTransform(scrollYProgress, [0, 0.5], [1, 1.1]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  return (
    <div
      ref={containerRef}
      className={`relative pt-28 pb-20 md:pt-36 md:pb-28 overflow-hidden ${image ? "min-h-[45vh] md:min-h-[55vh] flex flex-col justify-end" : "bg-luxury-primary"
        }`}
    >
      {/* Background image with parallax */}
      {image && (
        <>
          <motion.div
            className="absolute inset-0 -top-[15%] -bottom-[15%] left-0 right-0"
            style={{ y, scale }}
          >
            <Image
              src={image}
              alt=""
              fill
              className="object-cover"
              sizes="100vw"
              priority
            />
          </motion.div>
          {/* Multiple luxury gradient overlays */}
          <div className="absolute inset-0 bg-gradient-to-b from-luxury-primary/60 via-luxury-primary/40 to-luxury-primary/90" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,transparent_40%,rgba(12,7,2,0.5)_100%)]" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_right,rgba(215,191,164,0.15),transparent_50%)]" />

          {/* Gold vignette corners */}
          <div className="absolute top-0 left-0 w-32 h-32 bg-gradient-to-br from-luxury-tan/10 to-transparent pointer-events-none" />
          <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl from-luxury-tan/10 to-transparent pointer-events-none" />
        </>
      )}

      {/* Dark background effects for non-image heroes */}
      {!image && (
        <>
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(215,191,164,0.12),transparent_50%)]" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_left,rgba(148,79,28,0.1),transparent_50%)]" />
          <GoldParticles count={10} />
        </>
      )}

      <motion.div
        style={{ opacity }}
        className={`container mx-auto px-4 md:px-6 relative z-10 ${image ? "text-center" : ""
          }`}
      >
        {/* Decorative top element */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1, duration: 0.6 }}
          className={`flex items-center gap-4 mb-6 ${image ? "justify-center" : ""}`}
        >
          <motion.span
            initial={{ width: 0 }}
            animate={{ width: 40 }}
            transition={{ delay: 0.3, duration: 0.6 }}
            className="h-px bg-gradient-to-r from-transparent to-luxury-tan"
          />
          <DiamondIcon className="w-4 h-4 text-luxury-tan" />
          <motion.span
            initial={{ width: 0 }}
            animate={{ width: 40 }}
            transition={{ delay: 0.3, duration: 0.6 }}
            className="h-px bg-gradient-to-l from-transparent to-luxury-tan"
          />
        </motion.div>

        {/* Badge */}
        {image && (
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15 }}
            className="text-luxury-tan text-sm font-medium tracking-[0.25em] uppercase mb-5"
          >
            Mensa Eatery
          </motion.p>
        )}

        {/* Title with gradient on last word */}
        <motion.h1
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.7 }}
          className="font-display text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight"
        >
          {title.split(' ').map((word, i, arr) => (
            <span key={i}>
              {i === arr.length - 1 ? (
                <span className="bg-gradient-to-r from-luxury-tan via-amber-400 to-luxury-accent bg-clip-text text-transparent">
                  {word}
                </span>
              ) : (
                word + ' '
              )}
            </span>
          ))}
        </motion.h1>

        {subtitle && (
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.6 }}
            className={`mt-5 max-w-2xl text-lg md:text-xl text-white/75 leading-relaxed ${image ? "mx-auto" : ""}`}
          >
            {subtitle}
          </motion.p>
        )}

        {/* Bottom decorative line */}
        <motion.div
          initial={{ width: 0, opacity: 0 }}
          animate={{ width: 100, opacity: 1 }}
          transition={{ delay: 0.5, duration: 0.8 }}
          className={`h-px bg-gradient-to-r from-luxury-tan via-amber-400 to-transparent mt-10 ${image ? "mx-auto" : ""}`}
        />

        {/* Scroll indicator for image heroes */}
        {image && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8 }}
            className="absolute bottom-6 left-1/2 -translate-x-1/2"
          >
            <motion.div
              animate={{ y: [0, 8, 0] }}
              transition={{ duration: 1.5, repeat: Infinity }}
              className="flex flex-col items-center gap-2 text-luxury-tan/60"
            >
              <span className="text-xs uppercase tracking-widest">Scroll</span>
              <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <path d="M19 14l-7 7m0 0l-7-7m7 7V3" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </motion.div>
          </motion.div>
        )}
      </motion.div>
    </div>
  );
}
