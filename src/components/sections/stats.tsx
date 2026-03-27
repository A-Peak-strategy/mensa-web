"use client";

import { useRef, useEffect, useState } from "react";
import Image from "next/image";
import { motion, useInView, useScroll, useTransform } from "framer-motion";
import { DiamondIcon } from "@/components/ui/luxury-elements";

const STATS = [
  { end: 200, label: "Cakes Baked", suffix: "+" },
  { end: 5, label: "Years of Excellence", suffix: "" },
  { end: 191, label: "Happy Customers", suffix: "+" },
  { end: 4.9, label: "Customer Rating", decimals: 1, suffix: "/5" },
];

function animateValue(
  el: HTMLElement,
  start: number,
  end: number,
  duration: number,
  decimals = 0
) {
  const startTime = performance.now();
  const update = (now: number) => {
    const elapsed = now - startTime;
    const progress = Math.min(elapsed / duration, 1);
    const eased = 1 - (1 - progress) ** 3;
    const current = start + (end - start) * eased;
    el.textContent = current.toFixed(decimals);
    if (progress < 1) requestAnimationFrame(update);
  };
  requestAnimationFrame(update);
}

function StatItem({
  end,
  label,
  decimals = 0,
  suffix = "",
  delay,
  index,
}: {
  end: number;
  label: string;
  decimals?: number;
  suffix?: string;
  delay: number;
  index: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const [done, setDone] = useState(false);

  useEffect(() => {
    if (!inView || !ref.current || done) return;
    const el = ref.current.querySelector("[data-value]") as HTMLElement;
    if (!el) return;
    setDone(true);
    const t = setTimeout(() => {
      animateValue(el, 0, end, 1500, decimals);
    }, delay);
    return () => clearTimeout(t);
  }, [inView, end, decimals, delay, done]);

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      className="relative text-center group"
    >
      {/* Gold border glow on hover */}
      <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-luxury-tan/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

      <div className="relative p-6 rounded-2xl border border-white/10 backdrop-blur-sm group-hover:border-luxury-tan/30 transition-colors duration-500">
        <div className="flex items-center justify-center gap-2 mb-4">
          <span className="w-6 h-px bg-luxury-tan/50" />
          <DiamondIcon className="w-3 h-3 text-luxury-tan" />
          <span className="w-6 h-px bg-luxury-tan/50" />
        </div>
        <div className="flex items-baseline justify-center gap-1">
          <span
            data-value
            className="font-display text-4xl md:text-5xl lg:text-6xl font-bold bg-gradient-to-r from-luxury-tan via-amber-400 to-luxury-accent bg-clip-text text-transparent"
          >
            0
          </span>
          <span className="text-luxury-tan text-xl font-semibold">{suffix}</span>
        </div>
        <p className="mt-3 text-white/70 text-sm tracking-wide">{label}</p>
      </div>
    </motion.div>
  );
}

export function Stats() {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 0.5, 1], ["10%", "-5%", "-10%"]);
  const scale = useTransform(scrollYProgress, [0, 0.5], [1.1, 1.2]);

  return (
    <section
      ref={sectionRef}
      id="stats"
      className="relative py-20 md:py-28 overflow-hidden"
    >
      {/* Parallax background */}
      <div className="absolute inset-0">
        <motion.div
          className="absolute inset-0 -top-[20%] -bottom-[20%]"
          style={{ y, scale }}
        >
          <Image
            src="/img/stats-bg.jpg"
            alt=""
            fill
            className="object-cover"
          />
        </motion.div>
        {/* Dark overlay with gradient */}
        <div className="absolute inset-0 bg-gradient-to-b from-luxury-primary/90 via-luxury-primary/85 to-luxury-primary/90" />
        {/* Gold radial accents */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(215,191,164,0.1),transparent_50%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom,rgba(148,79,28,0.08),transparent_50%)]" />
      </div>

      <div className="container mx-auto px-4 md:px-6 relative z-10">
        {/* Section title */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <p className="text-luxury-tan text-sm font-medium tracking-[0.2em] uppercase mb-3">
            Our Achievements
          </p>
          <h2 className="font-display text-3xl md:text-4xl font-bold text-white">
            Numbers That{" "}
            <span className="bg-gradient-to-r from-luxury-tan via-amber-400 to-luxury-accent bg-clip-text text-transparent">
              Speak
            </span>
          </h2>
        </motion.div>

        {/* Stats grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8 max-w-5xl mx-auto">
          {STATS.map((s, i) => (
            <StatItem
              key={s.label}
              end={s.end}
              label={s.label}
              decimals={"decimals" in s ? (s.decimals ?? 0) : 0}
              suffix={s.suffix}
              delay={i * 150}
              index={i}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
