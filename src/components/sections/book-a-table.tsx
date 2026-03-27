"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import toast from "react-hot-toast";
import { LuxuryHeading, DiamondIcon, GoldParticles } from "@/components/ui/luxury-elements";

const CATEGORIES = [
  { value: "", label: "Select Category" },
  { value: "birthday", label: "Birthday Cake" },
  { value: "wedding", label: "Wedding Cake" },
  { value: "anniversary", label: "Anniversary Cake" },
  { value: "dessert", label: "Dessert Platter" },
  { value: "custom", label: "Custom Order" },
];

export function BookATable() {
  const [name, setName] = useState("");
  const [contact, setContact] = useState("");
  const [category, setCategory] = useState("");
  const [deliveryDate, setDeliveryDate] = useState("");
  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!name.trim() || !contact.trim() || !category || !deliveryDate) {
      toast.error("Please fill in all required fields.");
      return;
    }
    setSubmitting(true);
    try {
      const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000/api";
      const res = await fetch(`${API_URL}/quotes/create`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name.trim(),
          email: contact.trim(),
          eventType: category,
          eventDate: deliveryDate,
          message: message.trim(),
        }),
      });
      const data = await res.json();
      if (data.status) {
        toast.success("Your quote request was sent successfully! We'll contact you shortly.");
        setName("");
        setContact("");
        setCategory("");
        setDeliveryDate("");
        setMessage("");
      } else {
        toast.error(data.error || "Something went wrong. Please try again.");
      }
    } catch {
      toast.error("Something went wrong. Please try again.");
    } finally {
      setSubmitting(false);
    }
  }

  const inputClasses = "w-full px-5 py-4 rounded-xl bg-white/5 border border-luxury-tan/20 text-white placeholder:text-white/40 focus:outline-none focus:border-luxury-tan focus:ring-2 focus:ring-luxury-tan/20 transition-all backdrop-blur-sm";

  return (
    <section id="book-a-table" className="relative py-20 md:py-28 bg-luxury-primary overflow-hidden">
      {/* Luxury background effects */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(215,191,164,0.1),transparent_60%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_left,rgba(148,79,28,0.08),transparent_60%)]" />
      <GoldParticles count={10} />

      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <LuxuryHeading
          subtitle="Request a Quote"
          title="Get a Custom Quote"
          description="Share your vision with us and we'll create something extraordinary for your special occasion."
          light
        />

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-5xl mx-auto mt-12"
        >
          <div className="relative rounded-2xl overflow-hidden">
            {/* Gold corners */}
            <div className="absolute -top-1 -left-1 w-16 h-16 border-l-2 border-t-2 border-luxury-tan/50 rounded-tl-2xl z-20 pointer-events-none" />
            <div className="absolute -top-1 -right-1 w-16 h-16 border-r-2 border-t-2 border-luxury-tan/50 rounded-tr-2xl z-20 pointer-events-none" />
            <div className="absolute -bottom-1 -left-1 w-16 h-16 border-l-2 border-b-2 border-luxury-tan/50 rounded-bl-2xl z-20 pointer-events-none" />
            <div className="absolute -bottom-1 -right-1 w-16 h-16 border-r-2 border-b-2 border-luxury-tan/50 rounded-br-2xl z-20 pointer-events-none" />

            <div className="grid lg:grid-cols-5 backdrop-blur-xl bg-white/5 border border-luxury-tan/10">
              {/* Image side */}
              <div className="relative hidden lg:block lg:col-span-2 min-h-[500px]">
                <Image
                  src="/img/reservation.jpg"
                  alt="Elegant dining setup"
                  fill
                  className="object-cover"
                  sizes="40vw"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-luxury-primary/80 to-transparent" />

                {/* Left side content */}
                <div className="absolute inset-0 flex flex-col justify-end p-8">
                  <div className="flex items-center gap-3 mb-4">
                    <span className="w-8 h-px bg-luxury-tan" />
                    <DiamondIcon className="w-3 h-3 text-luxury-tan" />
                  </div>
                  <h3 className="font-display text-2xl font-bold text-white mb-2">
                    Premium Service
                  </h3>
                  <p className="text-white/70 text-sm leading-relaxed mb-6">
                    From custom cakes to elaborate dessert platters, we bring your vision to life with artisanal craftsmanship.
                  </p>
                  <Link
                    href="/quote"
                    className="text-luxury-tan text-sm hover:text-amber-400 transition-colors inline-flex items-center gap-2"
                  >
                    Need a detailed quote? <span>→</span>
                  </Link>
                </div>
              </div>

              {/* Form side */}
              <div className="lg:col-span-3 p-8 md:p-12">
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid sm:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-luxury-tan text-sm font-medium mb-2">
                        Your Name <span className="text-luxury-accent">*</span>
                      </label>
                      <input
                        type="text"
                        placeholder="Jane Doe"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className={inputClasses}
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-luxury-tan text-sm font-medium mb-2">
                        Email or Phone <span className="text-luxury-accent">*</span>
                      </label>
                      <input
                        type="text"
                        placeholder="your@email.com"
                        value={contact}
                        onChange={(e) => setContact(e.target.value)}
                        className={inputClasses}
                        required
                      />
                    </div>
                  </div>
                  <div className="grid sm:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-luxury-tan text-sm font-medium mb-2">
                        Category <span className="text-luxury-accent">*</span>
                      </label>
                      <select
                        value={category}
                        onChange={(e) => setCategory(e.target.value)}
                        className={inputClasses}
                        required
                      >
                        {CATEGORIES.map((cat) => (
                          <option key={cat.value} value={cat.value} className="bg-luxury-primary text-white">
                            {cat.label}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label className="block text-luxury-tan text-sm font-medium mb-2">
                        Delivery Date <span className="text-luxury-accent">*</span>
                      </label>
                      <input
                        type="date"
                        value={deliveryDate}
                        onChange={(e) => setDeliveryDate(e.target.value)}
                        className={inputClasses}
                        required
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-luxury-tan text-sm font-medium mb-2">
                      Special Instructions
                    </label>
                    <textarea
                      placeholder="Tell us about your requirements, design ideas, flavors..."
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      rows={4}
                      className={`${inputClasses} resize-none`}
                    />
                  </div>
                  <div className="pt-2">
                    <button
                      type="submit"
                      disabled={submitting}
                      className="group relative inline-flex items-center justify-center gap-3 px-10 py-4 rounded-full overflow-hidden w-full sm:w-auto transition-all hover:scale-105 disabled:opacity-50 disabled:hover:scale-100"
                    >
                      {/* Gold gradient background */}
                      <div className="absolute inset-0 bg-gradient-to-r from-luxury-tan via-amber-500 to-luxury-accent" />
                      {/* Shine effect */}
                      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700" />
                      <span className="relative z-10 text-luxury-primary font-semibold tracking-wide">
                        {submitting ? "Sending…" : "Get My Quote"}
                      </span>
                      {!submitting && (
                        <span className="relative z-10 text-luxury-primary group-hover:translate-x-1 transition-transform duration-300">
                          →
                        </span>
                      )}
                    </button>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
