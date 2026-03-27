"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { fetchEvents } from "@/lib/api";
import { LuxuryHeading, DiamondIcon, GoldParticles } from "@/components/ui/luxury-elements";

const PLACEHOLDERS: Record<string, string> = {
  birthday: "/img/events-6.jpg",
  hightea: "/img/events-5.jpg",
  anniversary: "/img/events-8.jpg",
  seasonal: "/img/events-7.jpg",
};

export function Events() {
  const [events, setEvents] = useState<Awaited<ReturnType<typeof fetchEvents>>>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let mounted = true;
    fetchEvents()
      .then((data) => { if (mounted) setEvents(data); })
      .catch(() => { if (mounted) setEvents([]); })
      .finally(() => { if (mounted) setLoading(false); });
    return () => { mounted = false; };
  }, []);

  return (
    <section id="events" className="relative py-20 md:py-28 bg-luxury-primary overflow-hidden">
      {/* Luxury background effects */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(215,191,164,0.06),transparent_60%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_right,rgba(148,79,28,0.1),transparent_50%)]" />
      <GoldParticles count={10} />

      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <LuxuryHeading
          subtitle="Special Events"
          title="From Kitchen to Occasion"
          description="Whether it's a cozy indoor brunch or a lavish garden celebration, our full-service catering turns any location into a five-star dining experience."
          light
        />

        {loading ? (
          <div className="flex justify-center py-16">
            <div className="relative">
              <div className="h-12 w-12 animate-spin rounded-full border-2 border-luxury-tan border-t-transparent" />
              <DiamondIcon className="absolute inset-0 m-auto w-4 h-4 text-luxury-tan animate-pulse" />
            </div>
          </div>
        ) : events.length === 0 ? (
          <div className="text-center py-16">
            <DiamondIcon className="w-8 h-8 text-luxury-tan/40 mx-auto mb-4" />
            <p className="text-white/60">No events at the moment. Check back soon.</p>
          </div>
        ) : (
          <div className="flex gap-6 overflow-x-auto snap-x snap-mandatory pb-4 -mx-4 px-4 scrollbar-hide">
            {events.map((event, i) => {
              const imgSrc = event.image?.url ?? PLACEHOLDERS[event.category] ?? "/images/placeholder.svg";
              return (
                <motion.div
                  key={event.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  whileHover={{ y: -8, scale: 1.02 }}
                  className="flex-shrink-0 w-[85vw] sm:w-[70vw] md:w-[45%] lg:w-[380px] snap-center group"
                >
                  <Link href="/events" className="block">
                    <div className="relative aspect-[4/3] rounded-2xl overflow-hidden bg-luxury-primary/30">
                      {/* Gold border on hover */}
                      <div className="absolute inset-0 rounded-2xl border-2 border-transparent group-hover:border-luxury-tan/40 transition-colors duration-500 z-10" />

                      {/* Glow effect */}
                      <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 shadow-[0_0_40px_rgba(215,191,164,0.2)]" />

                      <Image
                        src={imgSrc}
                        alt={event.title}
                        fill
                        className="object-cover transition-transform duration-700 group-hover:scale-110"
                        sizes="(max-width: 768px) 85vw, 45vw"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-luxury-primary via-luxury-primary/40 to-transparent" />

                      {/* Content */}
                      <div className="absolute bottom-0 left-0 right-0 p-6">
                        {/* Category badge */}
                        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 mb-3">
                          <DiamondIcon className="w-2.5 h-2.5 text-luxury-tan" />
                          <span className="text-luxury-tan text-xs font-medium uppercase tracking-wider">
                            {event.category}
                          </span>
                        </div>

                        <h3 className="font-display text-2xl font-semibold text-white">
                          {event.title}
                        </h3>
                        <p className="text-luxury-tan font-semibold mt-1">
                          {event.price}
                        </p>
                        <p className="text-white/70 text-sm mt-2 line-clamp-2">
                          {event.description}
                        </p>

                        {/* View more indicator */}
                        <div className="flex items-center gap-2 mt-4 text-luxury-tan text-sm font-medium opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                          <span>View Details</span>
                          <span className="group-hover:translate-x-1 transition-transform duration-300">→</span>
                        </div>
                      </div>
                    </div>
                  </Link>
                </motion.div>
              );
            })}
          </div>
        )}

        {/* View all events link */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mt-12"
        >
          <Link
            href="/events"
            className="group inline-flex items-center gap-3 px-8 py-4 rounded-full backdrop-blur-xl bg-white/5 border border-luxury-tan/30 text-white font-medium hover:bg-white/10 hover:border-luxury-tan/50 transition-all duration-500"
          >
            <span>View All Events</span>
            <span className="group-hover:translate-x-1 transition-transform duration-300">→</span>
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
