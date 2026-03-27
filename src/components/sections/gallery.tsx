"use client";

import { useState, useRef, useEffect, useCallback } from "react";
import Image from "next/image";
import type { MotionValue } from "framer-motion";
import { motion, AnimatePresence, useScroll, useTransform } from "framer-motion";
import { HiChevronLeft, HiChevronRight, HiX } from "react-icons/hi";
import { LuxuryHeading, DiamondIcon, GoldParticles } from "@/components/ui/luxury-elements";
import { fetchGalleryImages, type GalleryImage } from "@/lib/api";

// Fallback static images for when API is empty or unavailable
const FALLBACK_GALLERY = [
  "/img/gallery/gallery-1.jpg",
  "/img/gallery/gallery-2.jpg",
  "/img/gallery/gallery-3.jpg",
  "/img/gallery/gallery-4.png",
  "/img/gallery/gallery-5.jpg",
  "/img/gallery/gallery-6.png",
  "/img/gallery/gallery-7.png",
  "/img/gallery/gallery-8.png",
];

function GalleryTile({
  src,
  title,
  index,
  scrollYProgress,
  onOpen,
}: {
  src: string;
  title?: string;
  index: number;
  scrollYProgress: MotionValue<number>;
  onOpen: () => void;
}) {
  const base = (index % 4) * 3 + Math.floor(index / 4) * 2;
  const y = useTransform(
    scrollYProgress,
    [0, 0.35, 0.65, 1],
    [`${base}px`, `${-base}px`, `${-base * 0.6}px`, `${base * 0.3}px`]
  );

  return (
    <motion.button
      type="button"
      initial={{ opacity: 0, scale: 0.95 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.05 }}
      whileHover={{ scale: 1.02 }}
      onClick={onOpen}
      className="relative aspect-square rounded-2xl overflow-hidden bg-luxury-primary/5 focus:outline-none focus:ring-2 focus:ring-luxury-tan/50 group"
    >
      {/* Gold border on hover */}
      <div className="absolute inset-0 rounded-2xl border-2 border-transparent group-hover:border-luxury-tan/40 transition-colors duration-500 z-10" />

      <motion.div style={{ y }} className="absolute inset-0">
        <Image
          src={src}
          alt={title || "Gallery image"}
          fill
          className="object-cover transition-transform duration-700 group-hover:scale-110"
          sizes="(max-width: 768px) 50vw, 25vw"
        />
        {/* Luxury overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-luxury-primary/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

        {/* View indicator */}
        <div className="absolute inset-0 flex flex-col items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-500">
          <motion.div
            initial={{ scale: 0.5, opacity: 0 }}
            whileHover={{ scale: 1, opacity: 1 }}
            className="w-14 h-14 rounded-full bg-white/10 backdrop-blur-md border border-white/30 flex items-center justify-center"
          >
            <DiamondIcon className="w-5 h-5 text-white" />
          </motion.div>
          <span className="text-white text-sm font-medium mt-3 tracking-wider uppercase">
            View
          </span>
        </div>
      </motion.div>
    </motion.button>
  );
}

export function Gallery() {
  const [images, setImages] = useState<{ src: string; title?: string }[]>([]);
  const [loading, setLoading] = useState(true);
  const [lightbox, setLightbox] = useState<number | null>(null);
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  useEffect(() => {
    let mounted = true;
    fetchGalleryImages()
      .then((data: GalleryImage[]) => {
        if (mounted) {
          if (data.length > 0) {
            setImages(
              data.map((img) => ({
                src: img.image?.url || "/images/placeholder.svg",
                title: img.title,
              }))
            );
          } else {
            // Use fallback if no images from API
            setImages(FALLBACK_GALLERY.map((src) => ({ src })));
          }
        }
      })
      .catch(() => {
        if (mounted) {
          setImages(FALLBACK_GALLERY.map((src) => ({ src })));
        }
      })
      .finally(() => {
        if (mounted) setLoading(false);
      });
    return () => {
      mounted = false;
    };
  }, []);

  const goNext = useCallback(() => {
    if (lightbox !== null) {
      setLightbox((lightbox + 1) % images.length);
    }
  }, [lightbox, images.length]);

  const goPrev = useCallback(() => {
    if (lightbox !== null) {
      setLightbox((lightbox - 1 + images.length) % images.length);
    }
  }, [lightbox, images.length]);

  const closeLightbox = useCallback(() => setLightbox(null), []);

  // Keyboard navigation
  useEffect(() => {
    if (lightbox === null) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      switch (e.key) {
        case 'Escape':
          closeLightbox();
          break;
        case 'ArrowRight':
          goNext();
          break;
        case 'ArrowLeft':
          goPrev();
          break;
      }
    };

    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [lightbox, goNext, goPrev, closeLightbox]);

  return (
    <section ref={sectionRef} id="gallery" className="relative py-20 md:py-28 bg-luxury-neutral-warm overflow-hidden">
      {/* Luxury background effects */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(215,191,164,0.08),transparent_70%)]" />
      <GoldParticles count={8} />

      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <LuxuryHeading
          subtitle="Our Catering Portfolio"
          title="Culinary Artistry"
          description="A visual journey through our finest creations and memorable moments."
        />

        {loading ? (
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
            {[1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
              <div
                key={i}
                className="aspect-square rounded-2xl bg-luxury-primary/10 animate-pulse"
              />
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
            {images.map((img, i) => (
              <GalleryTile
                key={`${img.src}-${i}`}
                src={img.src}
                title={img.title}
                index={i}
                scrollYProgress={scrollYProgress}
                onOpen={() => setLightbox(i)}
              />
            ))}
          </div>
        )}
      </div>

      {/* Luxury Lightbox */}
      <AnimatePresence>
        {lightbox !== null && images[lightbox] && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[70] bg-luxury-primary/98 backdrop-blur-xl flex items-center justify-center"
            onClick={closeLightbox}
          >
            {/* Decorative elements */}
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(215,191,164,0.05),transparent_60%)]" />

            {/* Close button */}
            <button
              type="button"
              className="absolute top-6 right-6 z-10 p-3 text-white/70 hover:text-luxury-tan border border-white/20 hover:border-luxury-tan/50 rounded-full transition-all duration-300"
              onClick={closeLightbox}
              aria-label="Close (Esc)"
            >
              <HiX className="w-5 h-5" />
            </button>

            {/* Image counter with gold styling */}
            <div className="absolute top-6 left-6 flex items-center gap-3">
              <DiamondIcon className="w-4 h-4 text-luxury-tan" />
              <span className="text-luxury-tan text-sm font-medium tracking-wider">
                {lightbox + 1} / {images.length}
              </span>
            </div>

            {/* Previous button */}
            <button
              type="button"
              className="absolute left-6 top-1/2 -translate-y-1/2 z-10 p-4 text-white/70 hover:text-luxury-tan border border-white/20 hover:border-luxury-tan/50 rounded-full transition-all duration-300 hover:scale-110"
              onClick={(e) => { e.stopPropagation(); goPrev(); }}
              aria-label="Previous image (←)"
            >
              <HiChevronLeft className="w-6 h-6" />
            </button>

            {/* Next button */}
            <button
              type="button"
              className="absolute right-6 top-1/2 -translate-y-1/2 z-10 p-4 text-white/70 hover:text-luxury-tan border border-white/20 hover:border-luxury-tan/50 rounded-full transition-all duration-300 hover:scale-110"
              onClick={(e) => { e.stopPropagation(); goNext(); }}
              aria-label="Next image (→)"
            >
              <HiChevronRight className="w-6 h-6" />
            </button>

            {/* Image with gold frame */}
            <motion.div
              key={lightbox}
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="relative max-w-5xl max-h-[85vh] w-full mx-20"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Gold corner decorations */}
              <div className="absolute -top-4 -left-4 w-8 h-8 border-l-2 border-t-2 border-luxury-tan/50" />
              <div className="absolute -top-4 -right-4 w-8 h-8 border-r-2 border-t-2 border-luxury-tan/50" />
              <div className="absolute -bottom-4 -left-4 w-8 h-8 border-l-2 border-b-2 border-luxury-tan/50" />
              <div className="absolute -bottom-4 -right-4 w-8 h-8 border-r-2 border-b-2 border-luxury-tan/50" />

              <Image
                src={images[lightbox].src}
                alt={images[lightbox].title || `Gallery image ${lightbox + 1}`}
                width={1200}
                height={800}
                className="w-full h-auto max-h-[85vh] object-contain rounded-xl ring-1 ring-luxury-tan/30"
                priority
              />

              {/* Title */}
              {images[lightbox].title && (
                <div className="absolute bottom-4 left-1/2 -translate-x-1/2 px-6 py-2 bg-luxury-primary/80 backdrop-blur-md rounded-full">
                  <span className="text-white text-sm font-medium">{images[lightbox].title}</span>
                </div>
              )}
            </motion.div>

            {/* Keyboard hint */}
            <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex items-center gap-4 text-white/40 text-xs tracking-wider">
              <span>← → Navigate</span>
              <DiamondIcon className="w-2 h-2" />
              <span>ESC Close</span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
