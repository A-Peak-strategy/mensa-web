'use client';

import { motion } from 'framer-motion';

// Luxury decorative line with diamond
export function LuxuryDivider({ className = '' }: { className?: string }) {
    return (
        <div className={`flex items-center justify-center gap-4 ${className}`}>
            <motion.div
                initial={{ width: 0 }}
                whileInView={{ width: 80 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
                className="h-px bg-gradient-to-r from-transparent via-luxury-tan to-luxury-tan/50"
            />
            <motion.div
                initial={{ scale: 0, rotate: 45 }}
                whileInView={{ scale: 1, rotate: 45 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.3 }}
                className="w-2 h-2 bg-luxury-tan"
            />
            <motion.div
                initial={{ width: 0 }}
                whileInView={{ width: 80 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
                className="h-px bg-gradient-to-l from-transparent via-luxury-tan to-luxury-tan/50"
            />
        </div>
    );
}

// Section heading with luxury styling
export function LuxuryHeading({
    tag = 'h2',
    subtitle,
    title,
    description,
    align = 'center',
    light = false,
}: {
    tag?: 'h1' | 'h2' | 'h3';
    subtitle?: string;
    title: string;
    description?: string;
    align?: 'left' | 'center' | 'right';
    light?: boolean;
}) {
    const Tag = tag;
    const alignClass = align === 'center' ? 'text-center items-center' : align === 'right' ? 'text-right items-end' : 'text-left items-start';

    return (
        <div className={`flex flex-col ${alignClass} mb-12 md:mb-16`}>
            {subtitle && (
                <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5 }}
                    className="flex items-center gap-3 mb-4"
                >
                    <span className="w-8 h-px bg-luxury-tan" />
                    <span className={`text-sm font-medium tracking-[0.2em] uppercase ${light ? 'text-luxury-tan' : 'text-luxury-accent'}`}>
                        {subtitle}
                    </span>
                    <span className="w-8 h-px bg-luxury-tan" />
                </motion.div>
            )}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.1 }}
            >
                <Tag className={`font-display text-3xl md:text-4xl lg:text-5xl font-bold ${light ? 'text-white' : 'text-luxury-primary'}`}>
                    {title.split(' ').map((word, i, arr) => (
                        <span key={i}>
                            {i === arr.length - 1 ? (
                                <span className="bg-gradient-to-r from-luxury-tan via-amber-500 to-luxury-accent bg-clip-text text-transparent">
                                    {word}
                                </span>
                            ) : (
                                word + ' '
                            )}
                        </span>
                    ))}
                </Tag>
            </motion.div>
            {description && (
                <motion.p
                    initial={{ opacity: 0, y: 15 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: 0.2 }}
                    className={`mt-4 text-lg max-w-2xl ${light ? 'text-white/70' : 'text-luxury-neutral-muted'}`}
                >
                    {description}
                </motion.p>
            )}
        </div>
    );
}

// Luxury card with gold border hover
export function LuxuryCard({
    children,
    className = '',
    hover = true,
}: {
    children: React.ReactNode;
    className?: string;
    hover?: boolean;
}) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            whileHover={hover ? { y: -8, scale: 1.02 } : undefined}
            transition={{ duration: 0.4 }}
            className={`group relative bg-white rounded-2xl overflow-hidden shadow-lg ${className}`}
        >
            {/* Gold border on hover */}
            <div className="absolute inset-0 rounded-2xl border-2 border-transparent group-hover:border-luxury-tan/30 transition-colors duration-500" />
            {/* Subtle glow on hover */}
            <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 shadow-[0_0_40px_rgba(215,191,164,0.2)]" />
            <div className="relative">{children}</div>
        </motion.div>
    );
}

// Luxury button styles
export function LuxuryButton({
    children,
    variant = 'primary',
    className = '',
    href,
    onClick,
}: {
    children: React.ReactNode;
    variant?: 'primary' | 'outline' | 'ghost';
    className?: string;
    href?: string;
    onClick?: () => void;
}) {
    const baseStyles = 'relative inline-flex items-center gap-2 px-7 py-3.5 rounded-full font-medium transition-all duration-300 overflow-hidden';

    const variants = {
        primary: 'bg-gradient-to-r from-luxury-tan via-amber-500 to-luxury-accent text-luxury-primary hover:shadow-[0_0_30px_rgba(215,191,164,0.4)] hover:scale-105',
        outline: 'border border-luxury-tan/40 text-luxury-primary hover:bg-luxury-tan/10 hover:border-luxury-tan',
        ghost: 'text-luxury-accent hover:bg-luxury-accent/10',
    };

    const Comp = href ? 'a' : 'button';

    return (
        <Comp
            href={href}
            onClick={onClick}
            className={`${baseStyles} ${variants[variant]} ${className}`}
        >
            {variant === 'primary' && (
                <span className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700" />
            )}
            <span className="relative z-10">{children}</span>
        </Comp>
    );
}

// Section wrapper with luxury background
export function LuxurySection({
    children,
    className = '',
    dark = false,
    id,
}: {
    children: React.ReactNode;
    className?: string;
    dark?: boolean;
    id?: string;
}) {
    return (
        <section
            id={id}
            className={`relative py-20 md:py-28 overflow-hidden ${dark ? 'bg-luxury-primary' : 'bg-luxury-neutral-warm'
                } ${className}`}
        >
            {/* Subtle gradient overlays */}
            {dark ? (
                <>
                    <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(215,191,164,0.08),transparent_60%)]" />
                    <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_left,rgba(148,79,28,0.1),transparent_60%)]" />
                </>
            ) : (
                <>
                    <div className="absolute top-0 right-0 w-1/2 h-1/2 bg-[radial-gradient(ellipse,rgba(215,191,164,0.15),transparent_70%)]" />
                    <div className="absolute bottom-0 left-0 w-1/2 h-1/2 bg-[radial-gradient(ellipse,rgba(148,79,28,0.08),transparent_70%)]" />
                </>
            )}
            <div className="container mx-auto px-4 md:px-6 relative z-10">{children}</div>
        </section>
    );
}

// Gold accent line
export function GoldLine({ className = '', vertical = false }: { className?: string; vertical?: boolean }) {
    return (
        <div
            className={`bg-gradient-to-${vertical ? 'b' : 'r'} from-transparent via-luxury-tan to-transparent ${vertical ? 'w-px h-full' : 'h-px w-full'
                } ${className}`}
        />
    );
}

// Diamond icon
export function DiamondIcon({ className = '' }: { className?: string }) {
    return (
        <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
            <path d="M12 2L2 9L12 22L22 9L12 2Z" />
            <path d="M2 9H22" />
            <path d="M12 2L8 9L12 22L16 9L12 2Z" />
        </svg>
    );
}

// Animated gold particles
export function GoldParticles({ count = 15 }: { count?: number }) {
    return (
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
            {Array.from({ length: count }).map((_, i) => (
                <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 50 }}
                    animate={{
                        opacity: [0, 0.6, 0],
                        y: [50, -100],
                        x: [0, Math.random() * 40 - 20],
                    }}
                    transition={{
                        duration: 6 + Math.random() * 4,
                        repeat: Infinity,
                        delay: i * 0.5,
                        ease: 'linear',
                    }}
                    className="absolute w-1 h-1 rounded-full bg-luxury-tan/60"
                    style={{ left: `${Math.random() * 100}%`, bottom: 0 }}
                />
            ))}
        </div>
    );
}
