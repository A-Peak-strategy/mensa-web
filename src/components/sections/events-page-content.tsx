"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  FaBirthdayCake,
  FaMugHot,
  FaHeart,
  FaSnowflake,
  FaTimes,
  FaArrowRight,
} from "react-icons/fa";
import { fetchEvents, type Event as ApiEvent } from "@/lib/api";

type EventCategory = "all" | "birthday" | "hightea" | "anniversary" | "seasonal";

const ICON_MAP: Record<string, typeof FaBirthdayCake> = {
  birthday: FaBirthdayCake,
  hightea: FaMugHot,
  anniversary: FaHeart,
  seasonal: FaSnowflake,
};

const FILTERS: { key: EventCategory; label: string }[] = [
  { key: "all", label: "All" },
  { key: "birthday", label: "Birthdays" },
  { key: "hightea", label: "High Tea" },
  { key: "anniversary", label: "Anniversaries" },
  { key: "seasonal", label: "Seasonal" },
];

const PLACEHOLDER_IMAGES: Record<string, string> = {
  birthday: "/img/events-6.jpg",
  hightea: "/img/events-5.jpg",
  anniversary: "/img/events-8.jpg",
  seasonal: "/img/events-7.jpg",
};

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

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.08 },
  },
};

const item = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0 },
};

export function EventsPageContent() {
  const [events, setEvents] = useState<ApiEvent[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState<EventCategory>("all");
  const [modalEvent, setModalEvent] = useState<ApiEvent | null>(null);

  const filtered = events.filter((e) => filter === "all" || e.category === filter);

  useEffect(() => {
    let mounted = true;
    fetchEvents()
      .then((data) => { if (mounted) setEvents(data); })
      .catch(() => { if (mounted) setEvents([]); })
      .finally(() => { if (mounted) setLoading(false); });
    return () => { mounted = false; };
  }, []);

  useEffect(() => {
    const onEscape = (e: KeyboardEvent) => e.key === "Escape" && setModalEvent(null);
    if (modalEvent) {
      document.body.style.overflow = "hidden";
      window.addEventListener("keydown", onEscape);
    }
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onEscape);
    };
  }, [modalEvent]);

  return (
    <>
      {/* Events Grid Section */}
      <section className="relative py-16 md:py-24 bg-luxury-neutral-warm overflow-hidden">
        {/* Luxury background effects */}
        <div className="absolute top-0 right-0 w-1/2 h-1/2 bg-[radial-gradient(ellipse,rgba(215,191,164,0.1),transparent_70%)]" />
        <div className="absolute bottom-0 left-0 w-1/2 h-1/2 bg-[radial-gradient(ellipse,rgba(148,79,28,0.06),transparent_70%)]" />

        <div className="container mx-auto px-4 md:px-6 relative z-10">
          {/* Luxury heading */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-14"
          >
            <div className="flex items-center justify-center gap-3 mb-4">
              <span className="w-8 h-px bg-luxury-tan" />
              <DiamondIcon className="w-3 h-3 text-luxury-tan" />
              <span className="w-8 h-px bg-luxury-tan" />
            </div>
            <p className="text-luxury-tan text-sm font-medium tracking-[0.2em] uppercase mb-4">
              Special Occasions
            </p>
            <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-luxury-primary">
              From Our Kitchen{" "}
              <span className="bg-gradient-to-r from-luxury-tan via-amber-500 to-luxury-accent bg-clip-text text-transparent">
                to Your Occasion
              </span>
            </h2>
            <p className="mt-4 text-luxury-neutral-muted max-w-2xl mx-auto text-lg">
              Whether it&apos;s a cozy brunch or a lavish celebration, we bring full-service
              catering and style to your day.
            </p>
          </motion.div>

          {/* Luxury Filter Tabs */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="flex flex-wrap justify-center gap-3 mb-12"
          >
            {FILTERS.map(({ key, label }, i) => (
              <motion.button
                key={key}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05 }}
                type="button"
                onClick={() => setFilter(key)}
                className={`relative rounded-full px-6 py-3 text-sm font-medium transition-all duration-300 ${filter === key
                  ? "bg-luxury-primary text-white shadow-lg"
                  : "bg-white text-luxury-neutral-muted hover:text-luxury-primary border border-luxury-tan/20 hover:border-luxury-tan/40"
                  }`}
              >
                {filter === key && (
                  <motion.div
                    layoutId="activeEventFilter"
                    className="absolute inset-0 rounded-full bg-luxury-primary -z-10"
                    transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                  />
                )}
                <span className="relative z-10">{label}</span>
              </motion.button>
            ))}
          </motion.div>

          {loading ? (
            <div className="flex justify-center py-16">
              <div className="relative">
                <div className="h-12 w-12 animate-spin rounded-full border-2 border-luxury-tan border-t-transparent" />
                <DiamondIcon className="absolute inset-0 m-auto w-4 h-4 text-luxury-tan animate-pulse" />
              </div>
            </div>
          ) : filtered.length === 0 ? (
            <div className="text-center py-16">
              <DiamondIcon className="w-8 h-8 text-luxury-tan/30 mx-auto mb-4" />
              <p className="text-luxury-neutral-muted">No events yet. Check back soon.</p>
            </div>
          ) : (
            <motion.div
              variants={container}
              initial="hidden"
              animate="show"
              className="grid sm:grid-cols-2 gap-6 lg:gap-8 max-w-5xl mx-auto"
            >
              <AnimatePresence mode="popLayout">
                {filtered.map((event) => {
                  const Icon = ICON_MAP[event.category] ?? FaHeart;
                  const imgSrc = event.image?.url ?? PLACEHOLDER_IMAGES[event.category] ?? "/images/placeholder.svg";
                  return (
                    <motion.article
                      key={event.id}
                      layout
                      variants={item}
                      exit={{ opacity: 0, scale: 0.96 }}
                      transition={{ duration: 0.3 }}
                      className="group"
                    >
                      <button
                        type="button"
                        onClick={() => setModalEvent(event)}
                        className="w-full text-left block rounded-2xl overflow-hidden bg-white shadow-lg hover:shadow-xl transition-all duration-500 hover:-translate-y-2 border border-transparent hover:border-luxury-tan/20"
                      >
                        <div className="relative aspect-[4/3] overflow-hidden">
                          <Image
                            src={imgSrc}
                            alt={event.title}
                            fill
                            className="object-cover transition-transform duration-700 group-hover:scale-110"
                            sizes="(max-width: 640px) 100vw, 50vw"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-luxury-primary via-luxury-primary/30 to-transparent" />

                          {/* Category icon */}
                          <div className="absolute top-4 left-4 flex h-12 w-12 items-center justify-center rounded-xl bg-white/10 backdrop-blur-md border border-white/20 text-white group-hover:scale-110 transition-transform duration-300">
                            <Icon className="w-5 h-5" />
                          </div>

                          {/* Category badge */}
                          <div className="absolute top-4 right-4 px-3 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/20">
                            <span className="text-luxury-tan text-xs font-medium uppercase tracking-wider">
                              {event.category}
                            </span>
                          </div>

                          <div className="absolute bottom-0 left-0 right-0 p-6">
                            <h3 className="font-display text-xl md:text-2xl font-semibold text-white">
                              {event.title}
                            </h3>
                            <p className="text-luxury-tan font-semibold mt-1 text-lg">
                              {event.price}
                            </p>
                            <p className="text-white/80 text-sm mt-2 line-clamp-2">
                              {event.description}
                            </p>
                            <span className="inline-flex items-center gap-2 mt-4 text-sm font-medium text-luxury-tan group-hover:gap-3 transition-all duration-300">
                              Learn more <FaArrowRight className="w-3.5 h-3.5" />
                            </span>
                          </div>
                        </div>
                      </button>
                    </motion.article>
                  );
                })}
              </AnimatePresence>
            </motion.div>
          )}
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative py-20 md:py-28 bg-luxury-primary overflow-hidden">
        {/* Luxury background effects */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(215,191,164,0.08),transparent_60%)]" />

        <div className="container mx-auto px-4 md:px-6 text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            className="max-w-2xl mx-auto"
          >
            <div className="flex items-center justify-center gap-4 mb-6">
              <span className="w-12 h-px bg-luxury-tan/50" />
              <DiamondIcon className="w-4 h-4 text-luxury-tan" />
              <span className="w-12 h-px bg-luxury-tan/50" />
            </div>

            <h2 className="font-display text-2xl md:text-4xl font-bold text-white">
              Plan Your{" "}
              <span className="bg-gradient-to-r from-luxury-tan via-amber-400 to-luxury-accent bg-clip-text text-transparent">
                Perfect Event
              </span>
            </h2>
            <p className="mt-4 text-white/70 text-lg max-w-lg mx-auto">
              Tell us your vision — we&apos;ll handle the rest. Custom menus, styling, and
              seamless service for any occasion.
            </p>

            <Link
              href="/quote"
              className="group relative inline-flex items-center gap-3 px-10 py-4 rounded-full overflow-hidden mt-10 transition-all hover:scale-105"
            >
              {/* Gold gradient background */}
              <div className="absolute inset-0 bg-gradient-to-r from-luxury-tan via-amber-500 to-luxury-accent" />
              {/* Shine effect */}
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700" />
              <span className="relative z-10 text-luxury-primary font-semibold tracking-wide">
                Get a Custom Quote
              </span>
              <span className="relative z-10 text-luxury-primary group-hover:translate-x-1 transition-transform duration-300">
                →
              </span>
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Modal */}
      <AnimatePresence>
        {modalEvent && (
          <>
            <motion.div
              key="event-overlay"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-50 bg-luxury-primary/90 backdrop-blur-xl cursor-pointer"
              onClick={() => setModalEvent(null)}
              aria-hidden="true"
            />
            <motion.div
              key="event-dialog"
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              transition={{ type: "spring", damping: 25, stiffness: 300 }}
              onClick={(e) => e.stopPropagation()}
              className="fixed inset-4 md:inset-auto md:left-1/2 md:top-1/2 md:-translate-x-1/2 md:-translate-y-1/2 z-50 md:w-full md:max-w-2xl md:max-h-[90vh] bg-luxury-neutral rounded-2xl shadow-2xl overflow-hidden flex flex-col ring-1 ring-luxury-tan/20"
              role="dialog"
              aria-modal="true"
              aria-labelledby="event-modal-title"
            >
              {/* Gold corners */}
              <div className="absolute top-0 left-0 w-10 h-10 border-l-2 border-t-2 border-luxury-tan/40 rounded-tl-2xl z-20 pointer-events-none" />
              <div className="absolute top-0 right-0 w-10 h-10 border-r-2 border-t-2 border-luxury-tan/40 rounded-tr-2xl z-20 pointer-events-none" />
              <div className="absolute bottom-0 left-0 w-10 h-10 border-l-2 border-b-2 border-luxury-tan/40 rounded-bl-2xl z-20 pointer-events-none" />
              <div className="absolute bottom-0 right-0 w-10 h-10 border-r-2 border-b-2 border-luxury-tan/40 rounded-br-2xl z-20 pointer-events-none" />

              <div className="relative aspect-[16/10] md:aspect-video flex-shrink-0">
                <Image
                  src={modalEvent.image?.url ?? PLACEHOLDER_IMAGES[modalEvent.category] ?? "/images/placeholder.svg"}
                  alt={modalEvent.title}
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, 672px"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-luxury-primary via-luxury-primary/40 to-transparent" />

                {/* Close button */}
                <div className="absolute top-4 right-4">
                  <button
                    type="button"
                    onClick={() => setModalEvent(null)}
                    className="flex h-11 w-11 items-center justify-center rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-white hover:bg-white/20 hover:border-luxury-tan/50 transition-all duration-300"
                    aria-label="Close"
                  >
                    <FaTimes className="w-4 h-4" />
                  </button>
                </div>

                {/* Category badge */}
                <div className="absolute top-4 left-4 px-4 py-2 rounded-full bg-white/10 backdrop-blur-md border border-white/20">
                  <span className="flex items-center gap-2 text-luxury-tan text-sm font-medium uppercase tracking-wider">
                    <DiamondIcon className="w-3 h-3" />
                    {modalEvent.category}
                  </span>
                </div>

                <div className="absolute bottom-0 left-0 right-0 p-6 md:p-8">
                  <h2
                    id="event-modal-title"
                    className="font-display text-2xl md:text-3xl font-bold text-white"
                  >
                    {modalEvent.title}
                  </h2>
                  <p className="text-luxury-tan font-semibold mt-2 text-xl">
                    {modalEvent.price}
                  </p>
                </div>
              </div>

              <div className="flex-1 overflow-y-auto p-6 md:p-8">
                <p className="text-luxury-primary/80 leading-relaxed text-lg">
                  {modalEvent.longDescription || modalEvent.description}
                </p>

                {/* Divider */}
                <div className="flex items-center gap-4 my-8">
                  <div className="flex-1 h-px bg-gradient-to-r from-transparent via-luxury-tan/30 to-luxury-tan/30" />
                  <DiamondIcon className="w-3 h-3 text-luxury-tan/40" />
                  <div className="flex-1 h-px bg-gradient-to-l from-transparent via-luxury-tan/30 to-luxury-tan/30" />
                </div>

                <Link
                  href="/quote"
                  onClick={() => setModalEvent(null)}
                  className="group relative inline-flex items-center justify-center gap-3 px-8 py-4 rounded-full overflow-hidden w-full md:w-auto transition-all hover:scale-105"
                >
                  {/* Gold gradient background */}
                  <div className="absolute inset-0 bg-gradient-to-r from-luxury-tan via-amber-500 to-luxury-accent" />
                  {/* Shine effect */}
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700" />
                  <span className="relative z-10 text-luxury-primary font-semibold tracking-wide">
                    Request a Quote
                  </span>
                  <span className="relative z-10 text-luxury-primary">→</span>
                </Link>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
