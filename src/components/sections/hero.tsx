"use client";

import Link from "next/link";
import Image from "next/image";
import { useRef, useEffect, useState } from "react";
import { motion, useScroll, useTransform, useMotionValue, useSpring } from "framer-motion";

// Luxury decorative line
function LuxuryLine({ className = "" }: { className?: string }) {
  return (
    <div className={`flex items-center gap-3 ${className}`}>
      <motion.div
        initial={{ width: 0 }}
        animate={{ width: 60 }}
        transition={{ duration: 1, delay: 0.5 }}
        className="h-px bg-gradient-to-r from-transparent via-luxury-tan to-transparent"
      />
      <motion.div
        initial={{ scale: 0, rotate: 45 }}
        animate={{ scale: 1, rotate: 45 }}
        transition={{ duration: 0.5, delay: 0.8 }}
        className="w-2 h-2 bg-luxury-tan"
      />
      <motion.div
        initial={{ width: 0 }}
        animate={{ width: 60 }}
        transition={{ duration: 1, delay: 0.5 }}
        className="h-px bg-gradient-to-r from-transparent via-luxury-tan to-transparent"
      />
    </div>
  );
}

// Animated gold border frame
function GoldFrame({ children }: { children: React.ReactNode }) {
  return (
    <div className="relative">
      {/* Corner decorations */}
      <motion.div
        initial={{ opacity: 0, scale: 0 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8, delay: 1 }}
        className="absolute -top-4 -left-4 w-8 h-8 border-l-2 border-t-2 border-luxury-tan/60"
      />
      <motion.div
        initial={{ opacity: 0, scale: 0 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8, delay: 1.1 }}
        className="absolute -top-4 -right-4 w-8 h-8 border-r-2 border-t-2 border-luxury-tan/60"
      />
      <motion.div
        initial={{ opacity: 0, scale: 0 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8, delay: 1.2 }}
        className="absolute -bottom-4 -left-4 w-8 h-8 border-l-2 border-b-2 border-luxury-tan/60"
      />
      <motion.div
        initial={{ opacity: 0, scale: 0 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8, delay: 1.3 }}
        className="absolute -bottom-4 -right-4 w-8 h-8 border-r-2 border-b-2 border-luxury-tan/60"
      />
      {children}
    </div>
  );
}

// Floating food card component with luxury glass effect
function FloatingCard({
  imageSrc,
  title,
  delay,
  className,
}: {
  imageSrc: string;
  title: string;
  delay: number;
  className?: string;
}) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 40, rotateX: -15 }}
      animate={{ opacity: 1, y: 0, rotateX: 0 }}
      transition={{ duration: 1, delay, ease: [0.16, 1, 0.3, 1] }}
      whileHover={{ scale: 1.05, y: -10, rotateY: 5 }}
      onHoverStart={() => setIsHovered(true)}
      onHoverEnd={() => setIsHovered(false)}
      className={`absolute ${className}`}
      style={{ transformStyle: "preserve-3d", perspective: 1000 }}
    >
      <div className="relative group cursor-pointer">
        {/* Premium glow effect */}
        <div
          className={`absolute -inset-3 rounded-3xl bg-gradient-to-br from-luxury-tan/40 via-amber-500/30 to-luxury-accent/20 blur-xl transition-all duration-700 ${isHovered ? 'opacity-100 scale-110' : 'opacity-40'
            }`}
        />

        {/* Luxury glass card with gold border */}
        <div className="relative backdrop-blur-xl bg-gradient-to-br from-white/15 to-white/5 border border-luxury-tan/30 rounded-2xl p-2.5 shadow-2xl">
          <div className="relative w-24 h-24 md:w-32 md:h-32 rounded-xl overflow-hidden ring-1 ring-luxury-tan/20">
            <Image
              src={imageSrc}
              alt={title}
              fill
              className="object-cover"
              sizes="128px"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
          </div>
          <p className="text-white/90 text-xs md:text-sm font-medium text-center mt-2.5 px-1 tracking-wide">
            {title}
          </p>
        </div>
      </div>
    </motion.div>
  );
}

// Elegant animated gradient orb
function GradientOrb({ className, delay = 0 }: { className: string; delay?: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.5 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 2, delay }}
      className={`absolute rounded-full blur-3xl ${className}`}
    >
      <motion.div
        animate={{
          scale: [1, 1.3, 1],
          opacity: [0.2, 0.4, 0.2],
        }}
        transition={{
          duration: 10,
          repeat: Infinity,
          ease: "easeInOut",
          delay,
        }}
        className="w-full h-full rounded-full bg-gradient-to-br from-luxury-tan via-amber-600 to-luxury-accent"
      />
    </motion.div>
  );
}

// Elegant particle with gold color
function GoldParticle({ delay }: { delay: number }) {
  const left = Math.random() * 100;
  const duration = 8 + Math.random() * 6;

  return (
    <motion.div
      initial={{ opacity: 0, y: 100 }}
      animate={{
        opacity: [0, 0.8, 0],
        y: [100, -150],
        x: [0, Math.random() * 60 - 30],
      }}
      transition={{
        duration,
        repeat: Infinity,
        delay,
        ease: "linear",
      }}
      className="absolute w-1 h-1 rounded-full bg-gradient-to-t from-luxury-tan to-amber-300"
      style={{ left: `${left}%`, bottom: 0 }}
    />
  );
}

// Decorative diamond icon
function DiamondIcon({ className = "" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
      <path d="M12 2L2 9L12 22L22 9L12 2Z" />
      <path d="M2 9H22" />
      <path d="M12 2L8 9L12 22L16 9L12 2Z" />
    </svg>
  );
}

export function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  // Smooth parallax transforms
  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "-20%"]);
  const bgScale = useTransform(scrollYProgress, [0, 0.5], [1, 1.15]);
  const contentY = useTransform(scrollYProgress, [0, 0.6], [0, 100]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.4], [1, 0]);
  const cardsY = useTransform(scrollYProgress, [0, 0.5], [0, 150]);
  const cardsOpacity = useTransform(scrollYProgress, [0, 0.3], [1, 0]);

  // Mouse parallax for 3D effect
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const springConfig = { stiffness: 50, damping: 20 };
  const mouseXSpring = useSpring(mouseX, springConfig);
  const mouseYSpring = useSpring(mouseY, springConfig);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      const { clientX, clientY } = e;
      const { innerWidth, innerHeight } = window;
      mouseX.set((clientX / innerWidth - 0.5) * 20);
      mouseY.set((clientY / innerHeight - 0.5) * 20);
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, [mouseX, mouseY]);

  return (
    <section
      ref={sectionRef}
      id="hero"
      className="relative min-h-[100vh] flex items-center overflow-hidden bg-luxury-primary"
      style={{ perspective: "1000px" }}
    >
      {/* Luxury gradient orbs */}
      <GradientOrb className="w-[700px] h-[700px] -top-64 -left-64 opacity-15" delay={0} />
      <GradientOrb className="w-[500px] h-[500px] top-1/4 -right-48 opacity-10" delay={0.5} />
      <GradientOrb className="w-[400px] h-[400px] -bottom-48 left-1/3 opacity-10" delay={1} />

      {/* Elegant gold particles */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {Array.from({ length: 25 }).map((_, i) => (
          <GoldParticle key={i} delay={i * 0.4} />
        ))}
      </div>

      {/* Background image with parallax */}
      <div className="absolute inset-0">
        <motion.div
          className="absolute inset-0 -top-[15%] -bottom-[15%]"
          style={{ y: bgY, scale: bgScale }}
        >
          <Image
            src="/img/about-2.jpg"
            alt=""
            fill
            className="object-cover"
            priority
            sizes="100vw"
          />
        </motion.div>

        {/* Sophisticated gradient overlays */}
        <div className="absolute inset-0 bg-gradient-to-r from-luxury-primary via-luxury-primary/80 to-luxury-primary/60" />
        <div className="absolute inset-0 bg-gradient-to-t from-luxury-primary via-transparent to-luxury-primary/70" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(215,191,164,0.1),transparent_50%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_left,rgba(148,79,28,0.15),transparent_50%)]" />

        {/* Subtle noise texture overlay */}
        <div className="absolute inset-0 opacity-[0.015] bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIzMDAiIGhlaWdodD0iMzAwIj48ZmlsdGVyIGlkPSJhIiB4PSIwIiB5PSIwIj48ZmVUdXJidWxlbmNlIHR5cGU9ImZyYWN0YWxOb2lzZSIgYmFzZUZyZXF1ZW5jeT0iLjc1IiBzdGl0Y2hUaWxlcz0ic3RpdGNoIi8+PC9maWx0ZXI+PHJlY3Qgd2lkdGg9IjMwMCIgaGVpZ2h0PSIzMDAiIGZpbHRlcj0idXJsKCNhKSIgb3BhY2l0eT0iMC4wNSIvPjwvc3ZnPg==')]" />
      </div>

      {/* Main content */}
      <motion.div
        style={{
          y: contentY,
          opacity: contentOpacity,
          x: mouseXSpring,
        }}
        className="container mx-auto px-4 md:px-6 relative z-10 pt-28 pb-20 md:py-24 w-full"
      >
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left content with luxury styling */}
          <div className="max-w-2xl">
            {/* Elegant top decoration */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3 }}
              className="flex items-center gap-4 mb-8"
            >
              <LuxuryLine />
            </motion.div>

            {/* Premium badge with gold accent */}
            <motion.div
              initial={{ opacity: 0, y: 20, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center gap-3 px-5 py-2.5 rounded-full backdrop-blur-xl bg-gradient-to-r from-white/10 to-white/5 border border-luxury-tan/30 mb-8 shadow-lg"
            >
              <DiamondIcon className="w-4 h-4 text-luxury-tan" />
              <span className="text-luxury-tan text-sm font-medium tracking-widest uppercase">
                Premium Dining
              </span>
              <span className="w-1.5 h-1.5 rounded-full bg-luxury-tan animate-pulse" />
            </motion.div>

            {/* Luxurious heading with gold frame */}
            <GoldFrame>
              <motion.h1
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
                className="font-display text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold leading-[1.05] tracking-tight py-4"
              >
                <span className="text-white">The Art of</span>
                <br />
                <span className="relative">
                  <span className="bg-gradient-to-r from-luxury-tan via-amber-300 to-luxury-tan bg-clip-text text-transparent">
                    Luxury Catering
                  </span>
                  {/* Animated underline */}
                  <motion.span
                    initial={{ width: "0%" }}
                    animate={{ width: "100%" }}
                    transition={{ duration: 1.2, delay: 0.8 }}
                    className="absolute -bottom-2 left-0 h-0.5 bg-gradient-to-r from-luxury-tan via-amber-400 to-transparent"
                  />
                </span>
              </motion.h1>
            </GoldFrame>

            {/* Elegant tagline */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="mt-10"
            >
              <p className="text-lg md:text-xl text-white/70 font-light max-w-lg leading-relaxed tracking-wide">
                <span className="text-luxury-tan font-medium italic">&ldquo;Beautifully curated platters,</span> premium bakery creations, and customized catering experiences tailored for every occasion.
                Experience the perfect harmony of authentic flavors, stunning presentation, and effortless service.
              </p>
            </motion.div>

            {/* Luxury CTA buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.5 }}
              className="mt-12 flex flex-wrap gap-5"
            >
              <Link
                href="/menu"
                className="group relative inline-flex items-center gap-3 px-8 py-4 rounded-full overflow-hidden transition-all hover:scale-105"
              >
                {/* Gold gradient background */}
                <div className="absolute inset-0 bg-gradient-to-r from-luxury-tan via-amber-500 to-luxury-accent" />
                {/* Animated shine effect */}
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700" />
                {/* Glow */}
                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 shadow-[0_0_40px_rgba(215,191,164,0.5)]" />
                <span className="relative z-10 text-luxury-primary font-semibold tracking-wide">Explore Packages</span>
                <motion.span
                  className="relative z-10 text-luxury-primary"
                  animate={{ x: [0, 5, 0] }}
                  transition={{ duration: 1.5, repeat: Infinity }}
                >
                  →
                </motion.span>
              </Link>

              <a
                href="https://www.youtube.com/watch?v=Y7f98aduVJ8"
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-4 px-8 py-4 rounded-full backdrop-blur-xl bg-white/5 border border-luxury-tan/30 text-white font-medium hover:bg-white/10 hover:border-luxury-tan/50 transition-all duration-500"
              >
                <span className="w-10 h-10 rounded-full bg-gradient-to-br from-luxury-tan/30 to-transparent border border-luxury-tan/40 flex items-center justify-center group-hover:scale-110 group-hover:border-luxury-tan/60 transition-all duration-300">
                  <span className="text-luxury-tan ml-0.5">▶</span>
                </span>
                <span className="tracking-wide">Watch Our Story</span>
              </a>
            </motion.div>

            {/* Elegant divider */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.8 }}
              className="my-12"
            >
              <div className="flex items-center gap-4">
                <div className="flex-1 h-px bg-gradient-to-r from-transparent via-luxury-tan/30 to-transparent" />
                <DiamondIcon className="w-3 h-3 text-luxury-tan/50" />
                <div className="flex-1 h-px bg-gradient-to-r from-transparent via-luxury-tan/30 to-transparent" />
              </div>
            </motion.div>

            {/* Premium stats with gold accents hidden for now
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.7 }}
              className="flex gap-10 md:gap-14"
            >
              {[
                { value: "15+", label: "Years of Excellence" },
                { value: "50+", label: "Signature Dishes" },
                { value: "4.9", label: "Guest Rating" },
              ].map((stat, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.8 + i * 0.1 }}
                  className="text-center group"
                >
                  <div className="text-3xl md:text-4xl font-display font-bold bg-gradient-to-b from-luxury-tan to-amber-600 bg-clip-text text-transparent group-hover:from-amber-300 group-hover:to-luxury-tan transition-all duration-500">
                    {stat.value}
                  </div>
                  <div className="text-xs md:text-sm text-white/50 mt-1.5 tracking-wider uppercase">
                    {stat.label}
                  </div>
                </motion.div>
              ))}
            </motion.div>
            */}
          </div>

          {/* Right side - Elegant floating 3D cards */}
          <motion.div
            style={{ y: cardsY, opacity: cardsOpacity }}
            className="relative h-[400px] md:h-[500px] hidden lg:block"
          >
            {/* Central featured card with luxury frame */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8, rotateY: -20 }}
              animate={{ opacity: 1, scale: 1, rotateY: 0 }}
              transition={{ duration: 1.2, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
              whileHover={{ scale: 1.02, rotateY: 5 }}
              className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-20"
              style={{ transformStyle: "preserve-3d" }}
            >
              <div className="relative">
                {/* Premium golden glow */}
                <div className="absolute -inset-6 rounded-3xl bg-gradient-to-br from-luxury-tan/50 via-amber-500/30 to-luxury-accent/20 blur-2xl animate-pulse" />

                {/* Gold border frame */}
                <div className="absolute -inset-1 rounded-3xl bg-gradient-to-br from-luxury-tan/50 via-amber-500/30 to-luxury-tan/50 p-px">
                  <div className="w-full h-full rounded-3xl bg-luxury-primary" />
                </div>

                {/* Card content */}
                <div className="relative backdrop-blur-xl bg-gradient-to-br from-white/15 to-white/5 border border-luxury-tan/40 rounded-3xl p-5 shadow-2xl">
                  <div className="relative w-56 h-56 rounded-2xl overflow-hidden ring-2 ring-luxury-tan/30">
                    <Image
                      src="/img/signature dishes.png"
                      alt="Signature Dish"
                      fill
                      className="object-cover"
                      sizes="224px"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                    <div className="absolute bottom-4 left-4 right-4">
                      <p className="text-luxury-tan font-display text-lg font-semibold">Signature Collection</p>
                      <p className="text-white/70 text-sm tracking-wide">Curated Packages</p>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Floating accent cards */}
            <FloatingCard
              imageSrc="/img/food platter.png"
              title="Food Platters"
              delay={0.5}
              className="top-4 left-0 z-10"
            />
            <FloatingCard
              imageSrc="/img/cake.png"
              title="Bakery & Cakes"
              delay={0.7}
              className="top-8 right-4 z-10"
            />
            <FloatingCard
              imageSrc="/img/gift packs.png"
              title="Gift Packages"
              delay={0.9}
              className="bottom-8 left-8 z-10"
            />
            <FloatingCard
              imageSrc="/img/side dish.png"
              title="Event Catering"
              delay={1.1}
              className="bottom-4 right-0 z-10"
            />
          </motion.div>
        </div>
      </motion.div>

      {/* Elegant scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="flex flex-col items-center gap-3"
        >
          <span className="text-luxury-tan/60 text-xs uppercase tracking-[0.2em] font-light">Discover</span>
          <div className="w-5 h-9 rounded-full border border-luxury-tan/40 flex justify-center pt-2">
            <motion.div
              animate={{ y: [0, 10, 0], opacity: [1, 0.3, 1] }}
              transition={{ duration: 1.5, repeat: Infinity }}
              className="w-1 h-1 rounded-full bg-luxury-tan"
            />
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
}
