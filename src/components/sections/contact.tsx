"use client";

import { useState } from "react";
import { FaWhatsapp, FaPhone, FaEnvelope, FaClock } from "react-icons/fa";
import { motion } from "framer-motion";
import toast from "react-hot-toast";
import { LuxuryHeading, DiamondIcon, GoldParticles } from "@/components/ui/luxury-elements";

export function Contact() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !subject.trim() || !message.trim()) {
      toast.error("Please fill in all fields.");
      return;
    }
    setSubmitting(true);
    try {
      const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000/api";
      const res = await fetch(`${API_URL}/contacts/create`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          subject: subject.trim(),
          message: message.trim(),
        }),
      });
      const data = await res.json();
      if (data.status) {
        toast.success("Your message has been sent. Thank you!");
        setName("");
        setEmail("");
        setSubject("");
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

  return (
    <section id="contact" className="relative py-20 md:py-28 bg-luxury-primary overflow-hidden">
      {/* Luxury background effects */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(215,191,164,0.08),transparent_60%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_left,rgba(148,79,28,0.1),transparent_60%)]" />
      <GoldParticles count={12} />

      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <LuxuryHeading
          subtitle="Get In Touch"
          title="Contact Us"
          description="We'd love to hear from you. Reach out for inquiries, reservations, or special requests."
          light
        />

        {/* Contact cards with luxury styling */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {[
            {
              icon: FaWhatsapp,
              title: "WhatsApp",
              content: (
                <a
                  href="https://wa.me/94774702832"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-luxury-tan hover:text-amber-400 transition-colors"
                >
                  077 470 2832
                </a>
              ),
            },
            {
              icon: FaPhone,
              title: "Call Us",
              content: (
                <a
                  href="tel:+94768790273"
                  className="text-luxury-tan hover:text-amber-400 transition-colors"
                >
                  076 879 0273
                </a>
              ),
            },
            {
              icon: FaEnvelope,
              title: "Email Us",
              content: (
                <a
                  href="mailto:hello@mensa.lk"
                  className="text-luxury-tan hover:text-amber-400 transition-colors"
                >
                  hello@mensa.lk
                </a>
              ),
            },
            {
              icon: FaClock,
              title: "Opening Hours",
              content: (
                <span className="text-white/60">
                  <span className="text-luxury-tan">Mon–Sat:</span> 11AM – 11PM
                  <br />
                  <span className="text-luxury-tan">Sunday:</span> Closed
                </span>
              ),
            },
          ].map(({ icon: Icon, title, content }, i) => (
            <motion.div
              key={title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              whileHover={{ y: -5, scale: 1.02 }}
              className="group relative p-6 rounded-2xl backdrop-blur-xl bg-white/5 border border-luxury-tan/20 hover:border-luxury-tan/40 transition-all duration-500"
            >
              {/* Glow effect */}
              <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 shadow-[0_0_30px_rgba(215,191,164,0.15)]" />

              <div className="relative">
                <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-gradient-to-br from-luxury-tan/20 to-luxury-accent/20 border border-luxury-tan/30 text-luxury-tan mb-4 group-hover:scale-110 transition-transform duration-300">
                  <Icon className="w-6 h-6" />
                </div>
                <h3 className="font-display text-lg font-semibold text-white mb-2">
                  {title}
                </h3>
                <div className="text-white/70">{content}</div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Contact form with luxury styling */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-2xl mx-auto"
        >
          {/* Gold corner decorations */}
          <div className="relative">
            <div className="absolute -top-4 -left-4 w-10 h-10 border-l-2 border-t-2 border-luxury-tan/40" />
            <div className="absolute -top-4 -right-4 w-10 h-10 border-r-2 border-t-2 border-luxury-tan/40" />
            <div className="absolute -bottom-4 -left-4 w-10 h-10 border-l-2 border-b-2 border-luxury-tan/40" />
            <div className="absolute -bottom-4 -right-4 w-10 h-10 border-r-2 border-b-2 border-luxury-tan/40" />

            <form
              onSubmit={handleSubmit}
              className="p-8 rounded-2xl backdrop-blur-xl bg-white/5 border border-luxury-tan/20 space-y-5"
            >
              <div className="grid sm:grid-cols-2 gap-5">
                <div>
                  <label className="block text-luxury-tan text-sm font-medium mb-2">Your Name</label>
                  <input
                    type="text"
                    placeholder="Enter your name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder:text-white/40 focus:outline-none focus:border-luxury-tan/50 focus:ring-2 focus:ring-luxury-tan/20 transition-all"
                    required
                  />
                </div>
                <div>
                  <label className="block text-luxury-tan text-sm font-medium mb-2">Email Address</label>
                  <input
                    type="email"
                    placeholder="Enter your email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder:text-white/40 focus:outline-none focus:border-luxury-tan/50 focus:ring-2 focus:ring-luxury-tan/20 transition-all"
                    required
                  />
                </div>
              </div>
              <div>
                <label className="block text-luxury-tan text-sm font-medium mb-2">Subject</label>
                <input
                  type="text"
                  placeholder="What is this about?"
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder:text-white/40 focus:outline-none focus:border-luxury-tan/50 focus:ring-2 focus:ring-luxury-tan/20 transition-all"
                  required
                />
              </div>
              <div>
                <label className="block text-luxury-tan text-sm font-medium mb-2">Message</label>
                <textarea
                  placeholder="Tell us more about your inquiry..."
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  rows={5}
                  className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder:text-white/40 focus:outline-none focus:border-luxury-tan/50 focus:ring-2 focus:ring-luxury-tan/20 transition-all resize-none"
                  required
                />
              </div>
              <div className="text-center pt-4">
                <button
                  type="submit"
                  disabled={submitting}
                  className="group relative inline-flex items-center gap-3 px-10 py-4 rounded-full overflow-hidden disabled:opacity-50 transition-all hover:scale-105"
                >
                  {/* Gold gradient background */}
                  <div className="absolute inset-0 bg-gradient-to-r from-luxury-tan via-amber-500 to-luxury-accent" />
                  {/* Shine effect */}
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700" />
                  <span className="relative z-10 text-luxury-primary font-semibold tracking-wide">
                    {submitting ? "Sending…" : "Send Message"}
                  </span>
                  <span className="relative z-10 text-luxury-primary">→</span>
                </button>
              </div>
            </form>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
