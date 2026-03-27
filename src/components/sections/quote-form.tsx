"use client";

import { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import toast from "react-hot-toast";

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

const EVENT_TYPES = [
    { value: "", label: "Select Event Type" },
    { value: "birthday", label: "Birthday Party" },
    { value: "hightea", label: "High Tea Gathering" },
    { value: "anniversary", label: "Anniversary Celebration" },
    { value: "corporate", label: "Corporate Event" },
    { value: "wedding", label: "Wedding Catering" },
    { value: "custom", label: "Custom Order" },
];

const GUEST_COUNTS = [
    { value: "", label: "Expected Guests" },
    { value: "1-10", label: "1-10 guests" },
    { value: "11-25", label: "11-25 guests" },
    { value: "26-50", label: "26-50 guests" },
    { value: "51-100", label: "51-100 guests" },
    { value: "100+", label: "100+ guests" },
];

export function QuoteForm() {
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [phone, setPhone] = useState("");
    const [eventType, setEventType] = useState("");
    const [guestCount, setGuestCount] = useState("");
    const [eventDate, setEventDate] = useState("");
    const [budget, setBudget] = useState("");
    const [message, setMessage] = useState("");
    const [submitting, setSubmitting] = useState(false);

    async function handleSubmit(e: React.FormEvent) {
        e.preventDefault();
        if (!name.trim() || !email.trim() || !eventType || !eventDate) {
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
                    email: email.trim(),
                    phone: phone.trim(),
                    eventType,
                    guestCount,
                    eventDate,
                    budget: budget.trim(),
                    message: message.trim(),
                }),
            });
            const data = await res.json();
            if (data.status) {
                toast.success(
                    "Your quote request was sent successfully! We'll get back to you within 24 hours."
                );
                setName("");
                setEmail("");
                setPhone("");
                setEventType("");
                setGuestCount("");
                setEventDate("");
                setBudget("");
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

    const inputClasses = "w-full px-5 py-4 rounded-xl bg-white border border-luxury-tan/20 text-luxury-primary placeholder:text-luxury-neutral-muted focus:outline-none focus:border-luxury-tan focus:ring-2 focus:ring-luxury-tan/20 transition-all";
    const labelClasses = "block text-sm font-medium text-luxury-primary mb-2";

    return (
        <section className="relative py-16 md:py-24 bg-luxury-neutral-warm overflow-hidden">
            {/* Luxury background effects */}
            <div className="absolute top-0 right-0 w-1/2 h-1/2 bg-[radial-gradient(ellipse,rgba(215,191,164,0.1),transparent_70%)]" />
            <div className="absolute bottom-0 left-0 w-1/2 h-1/2 bg-[radial-gradient(ellipse,rgba(148,79,28,0.06),transparent_70%)]" />

            <div className="container mx-auto px-4 md:px-6 relative z-10">
                {/* Heading */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center mb-14"
                >
                    <div className="flex items-center justify-center gap-3 mb-4">
                        <span className="w-8 h-px bg-luxury-tan" />
                        <DiamondIcon className="w-3 h-3 text-luxury-tan" />
                        <span className="w-8 h-px bg-luxury-tan" />
                    </div>
                    <p className="text-luxury-tan text-sm font-medium tracking-[0.2em] uppercase mb-4">
                        Let&apos;s Create Something Special
                    </p>
                    <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-luxury-primary">
                        Tell Us About Your{" "}
                        <span className="bg-gradient-to-r from-luxury-tan via-amber-500 to-luxury-accent bg-clip-text text-transparent">
                            Vision
                        </span>
                    </h2>
                    <p className="mt-4 text-luxury-neutral-muted max-w-xl mx-auto">
                        Share the details of your event and we&apos;ll craft a personalized quote tailored to your needs.
                    </p>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="max-w-5xl mx-auto"
                >
                    <div className="grid lg:grid-cols-5 rounded-2xl overflow-hidden bg-white shadow-xl ring-1 ring-luxury-tan/10">
                        {/* Image side */}
                        <div className="relative hidden lg:block lg:col-span-2 min-h-[600px]">
                            <Image
                                src="/img/reservation.jpg"
                                alt="Elegant dining setup"
                                fill
                                className="object-cover"
                                sizes="40vw"
                            />
                            <div className="absolute inset-0 bg-gradient-to-r from-luxury-primary/60 to-transparent" />

                            {/* Overlay content */}
                            <div className="absolute bottom-0 left-0 right-0 p-8">
                                <div className="flex items-center gap-3 mb-4">
                                    <span className="w-6 h-px bg-luxury-tan" />
                                    <DiamondIcon className="w-3 h-3 text-luxury-tan" />
                                </div>
                                <h3 className="font-display text-2xl font-bold text-white mb-2">
                                    Premium Experience
                                </h3>
                                <p className="text-white/80 text-sm leading-relaxed">
                                    From intimate gatherings to grand celebrations, we bring culinary excellence to every occasion.
                                </p>
                            </div>

                            {/* Gold corners */}
                            <div className="absolute top-0 left-0 w-12 h-12 border-l-2 border-t-2 border-luxury-tan/50 pointer-events-none" />
                            <div className="absolute bottom-0 right-0 w-12 h-12 border-r-2 border-b-2 border-luxury-tan/50 pointer-events-none" />
                        </div>

                        {/* Form side */}
                        <div className="lg:col-span-3 p-8 md:p-12">
                            <form onSubmit={handleSubmit} className="space-y-6">
                                {/* Name and Email */}
                                <div className="grid sm:grid-cols-2 gap-5">
                                    <div>
                                        <label className={labelClasses}>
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
                                        <label className={labelClasses}>
                                            Email Address <span className="text-luxury-accent">*</span>
                                        </label>
                                        <input
                                            type="email"
                                            placeholder="jane@example.com"
                                            value={email}
                                            onChange={(e) => setEmail(e.target.value)}
                                            className={inputClasses}
                                            required
                                        />
                                    </div>
                                </div>

                                {/* Phone and Event Type */}
                                <div className="grid sm:grid-cols-2 gap-5">
                                    <div>
                                        <label className={labelClasses}>Phone Number</label>
                                        <input
                                            type="tel"
                                            placeholder="+94 77 123 4567"
                                            value={phone}
                                            onChange={(e) => setPhone(e.target.value)}
                                            className={inputClasses}
                                        />
                                    </div>
                                    <div>
                                        <label className={labelClasses}>
                                            Event Type <span className="text-luxury-accent">*</span>
                                        </label>
                                        <select
                                            value={eventType}
                                            onChange={(e) => setEventType(e.target.value)}
                                            className={inputClasses}
                                            required
                                        >
                                            {EVENT_TYPES.map((type) => (
                                                <option key={type.value} value={type.value}>
                                                    {type.label}
                                                </option>
                                            ))}
                                        </select>
                                    </div>
                                </div>

                                {/* Guest Count and Date */}
                                <div className="grid sm:grid-cols-2 gap-5">
                                    <div>
                                        <label className={labelClasses}>Number of Guests</label>
                                        <select
                                            value={guestCount}
                                            onChange={(e) => setGuestCount(e.target.value)}
                                            className={inputClasses}
                                        >
                                            {GUEST_COUNTS.map((count) => (
                                                <option key={count.value} value={count.value}>
                                                    {count.label}
                                                </option>
                                            ))}
                                        </select>
                                    </div>
                                    <div>
                                        <label className={labelClasses}>
                                            Event Date <span className="text-luxury-accent">*</span>
                                        </label>
                                        <input
                                            type="date"
                                            value={eventDate}
                                            onChange={(e) => setEventDate(e.target.value)}
                                            className={inputClasses}
                                            required
                                        />
                                    </div>
                                </div>

                                {/* Budget */}
                                <div>
                                    <label className={labelClasses}>Estimated Budget (LKR)</label>
                                    <input
                                        type="text"
                                        placeholder="e.g. 50,000 - 100,000"
                                        value={budget}
                                        onChange={(e) => setBudget(e.target.value)}
                                        className={inputClasses}
                                    />
                                </div>

                                {/* Message */}
                                <div>
                                    <label className={labelClasses}>Tell Us More About Your Vision</label>
                                    <textarea
                                        placeholder="Describe your dream event, special requirements, dietary preferences, theme ideas..."
                                        value={message}
                                        onChange={(e) => setMessage(e.target.value)}
                                        rows={4}
                                        className={`${inputClasses} resize-none`}
                                    />
                                </div>

                                {/* Submit Button */}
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
                                        {submitting ? "Sending Request..." : "Request My Quote"}
                                    </span>
                                    {!submitting && (
                                        <span className="relative z-10 text-luxury-primary group-hover:translate-x-1 transition-transform duration-300">
                                            →
                                        </span>
                                    )}
                                </button>

                                {/* Note */}
                                <p className="text-sm text-luxury-neutral-muted mt-4">
                                    <DiamondIcon className="w-3 h-3 inline mr-2 text-luxury-tan" />
                                    We typically respond within 24 hours. For urgent requests, please call us directly.
                                </p>
                            </form>
                        </div>
                    </div>
                </motion.div>

                {/* Additional Info */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="mt-16 grid sm:grid-cols-3 gap-8 max-w-4xl mx-auto"
                >
                    {[
                        { title: "Personalized Service", desc: "Every quote is tailored to your specific needs and preferences" },
                        { title: "Flexible Options", desc: "From intimate dinners to grand celebrations, we accommodate all sizes" },
                        { title: "Premium Quality", desc: "Only the finest ingredients and impeccable presentation" },
                    ].map((item, i) => (
                        <div key={i} className="text-center">
                            <DiamondIcon className="w-5 h-5 text-luxury-tan mx-auto mb-3" />
                            <h4 className="font-display font-semibold text-luxury-primary mb-2">{item.title}</h4>
                            <p className="text-sm text-luxury-neutral-muted">{item.desc}</p>
                        </div>
                    ))}
                </motion.div>
            </div>
        </section>
    );
}
