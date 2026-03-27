"use client";

import Image from "next/image";
import { FaTwitter, FaFacebookF, FaInstagram, FaLinkedinIn } from "react-icons/fa";
import { motion } from "framer-motion";
import { LuxuryHeading, DiamondIcon, GoldParticles } from "@/components/ui/luxury-elements";

const TEAM = [
  {
    image: "/img/chefs/chefs-1.jpg",
    name: "Tharushi Jayawardena",
    role: "Visionary & Founder",
    bio: "Tharushi Jayawardena is the driving force behind Mensa. Her passion for hospitality, eye for detail, and love for good food laid the foundation for what Mensa is today — a place where people come to celebrate, connect, and indulge.",
  },
  {
    image: "/img/chefs/chefs-2.jpg",
    name: "Dilan Perera",
    role: "Head of Culinary Innovation",
    bio: "Chef Dilan Perera brings 15+ years of gourmet experience to every dish at Mensa. With global training and a passion for fusion cuisine, he curates menus that are both comforting and cutting-edge.",
  },
  {
    image: "/img/chefs/chefs-3.jpg",
    name: "Pahan Dewage",
    role: "Brand Strategist",
    bio: "Pahan ensures that every event and promotion at Mensa reaches the right people in the right way. He blends digital strategy with on-ground experiences to bring our culinary story to life.",
  },
];

const SOCIAL = [
  { icon: FaTwitter, href: "#", label: "Twitter" },
  { icon: FaFacebookF, href: "#", label: "Facebook" },
  { icon: FaInstagram, href: "#", label: "Instagram" },
  { icon: FaLinkedinIn, href: "#", label: "LinkedIn" },
];

export function Chefs() {
  return (
    <section id="chefs" className="relative py-20 md:py-28 bg-luxury-neutral-warm overflow-hidden">
      {/* Luxury background effects */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,rgba(215,191,164,0.08),transparent_50%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_right,rgba(148,79,28,0.06),transparent_50%)]" />
      <GoldParticles count={8} />

      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <LuxuryHeading
          subtitle="Meet The Team"
          title="The Faces Behind the Flavors"
          description="Passionate professionals dedicated to bringing you an extraordinary culinary experience."
        />

        <div className="grid md:grid-cols-3 gap-8 mt-12">
          {TEAM.map((member, i) => (
            <motion.div
              key={member.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15 }}
              className="group relative"
            >
              {/* Card with gold corners */}
              <div className="relative rounded-2xl overflow-hidden bg-luxury-primary border border-luxury-tan/10">
                {/* Gold corner decorations */}
                <div className="absolute top-0 left-0 w-10 h-10 border-l-2 border-t-2 border-luxury-tan/40 rounded-tl-2xl z-10 pointer-events-none" />
                <div className="absolute top-0 right-0 w-10 h-10 border-r-2 border-t-2 border-luxury-tan/40 rounded-tr-2xl z-10 pointer-events-none" />
                <div className="absolute bottom-0 left-0 w-10 h-10 border-l-2 border-b-2 border-luxury-tan/40 rounded-bl-2xl z-10 pointer-events-none" />
                <div className="absolute bottom-0 right-0 w-10 h-10 border-r-2 border-b-2 border-luxury-tan/40 rounded-br-2xl z-10 pointer-events-none" />

                {/* Image */}
                <div className="relative aspect-[3/4] overflow-hidden">
                  <Image
                    src={member.image}
                    alt={member.name}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-110"
                    sizes="(max-width: 768px) 100vw, 33vw"
                  />
                  {/* Gradient overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-luxury-primary via-luxury-primary/20 to-transparent" />

                  {/* Social links on hover */}
                  <div className="absolute inset-0 bg-luxury-primary/60 backdrop-blur-sm opacity-0 group-hover:opacity-100 transition-all duration-500 flex items-center justify-center gap-4">
                    {SOCIAL.map(({ icon: Icon, href, label }) => (
                      <a
                        key={label}
                        href={href}
                        aria-label={label}
                        className="flex h-12 w-12 items-center justify-center rounded-full bg-luxury-tan/20 border border-luxury-tan/30 text-luxury-tan hover:bg-luxury-tan hover:text-luxury-primary transition-all duration-300 transform hover:scale-110"
                      >
                        <Icon className="w-5 h-5" />
                      </a>
                    ))}
                  </div>
                </div>

                {/* Content */}
                <div className="relative p-6">
                  <div className="flex items-center gap-2 mb-2">
                    <DiamondIcon className="w-3 h-3 text-luxury-tan" />
                    <span className="text-luxury-tan text-xs font-medium tracking-wider uppercase">
                      {member.role}
                    </span>
                  </div>
                  <h4 className="font-display text-xl font-bold text-white mb-3">
                    {member.name}
                  </h4>
                  <p className="text-white/60 text-sm leading-relaxed line-clamp-3">
                    {member.bio}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
