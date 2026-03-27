'use client';

import React, { forwardRef } from 'react';
import { motion, HTMLMotionProps } from 'framer-motion';
import { cardHover } from '@/lib/animations';

interface CardProps extends Omit<HTMLMotionProps<'div'>, 'ref'> {
    variant?: 'default' | 'elevated' | 'outlined';
    hover?: boolean;
    padding?: 'none' | 'sm' | 'md' | 'lg';
}

const variantStyles = {
    default: 'bg-white shadow-card',
    elevated: 'bg-white shadow-soft-lg',
    outlined: 'bg-white border border-luxury-primary/10',
};

const paddingStyles = {
    none: '',
    sm: 'p-4',
    md: 'p-6',
    lg: 'p-8',
};

/**
 * Reusable Card component with hover animations and variants.
 * Uses Framer Motion for smooth lift effect on hover.
 */
export const Card = forwardRef<HTMLDivElement, CardProps>(
    (
        {
            variant = 'default',
            hover = true,
            padding = 'none',
            children,
            className = '',
            ...props
        },
        ref
    ) => {
        return (
            <motion.div
                ref={ref}
                initial="rest"
                whileHover={hover ? 'hover' : undefined}
                variants={hover ? cardHover : undefined}
                className={`
          rounded-2xl overflow-hidden
          transition-shadow duration-300
          ${variantStyles[variant]}
          ${paddingStyles[padding]}
          ${hover ? 'hover:shadow-card-hover cursor-pointer' : ''}
          ${className}
        `}
                {...props}
            >
                {children}
            </motion.div>
        );
    }
);

Card.displayName = 'Card';

// Card sub-components for structured layouts
interface CardMediaProps {
    src: string;
    alt: string;
    aspectRatio?: 'square' | 'video' | 'portrait' | 'auto';
    className?: string;
    overlay?: boolean;
    children?: React.ReactNode;
}

export function CardMedia({
    src,
    alt,
    aspectRatio = 'video',
    className = '',
    overlay = false,
    children,
}: CardMediaProps) {
    const aspectClasses = {
        square: 'aspect-square',
        video: 'aspect-video',
        portrait: 'aspect-[3/4]',
        auto: '',
    };

    return (
        <div className={`relative overflow-hidden ${aspectClasses[aspectRatio]} ${className}`}>
            <motion.img
                src={src}
                alt={alt}
                className="w-full h-full object-cover"
                variants={{
                    rest: { scale: 1 },
                    hover: { scale: 1.05 },
                }}
                transition={{ duration: 0.4 }}
            />
            {overlay && (
                <div className="absolute inset-0 bg-gradient-card-overlay opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            )}
            {children}
        </div>
    );
}

interface CardContentProps {
    children: React.ReactNode;
    className?: string;
}

export function CardContent({ children, className = '' }: CardContentProps) {
    return <div className={`p-4 ${className}`}>{children}</div>;
}

interface CardTitleProps {
    children: React.ReactNode;
    className?: string;
    as?: 'h2' | 'h3' | 'h4';
}

export function CardTitle({ children, className = '', as: Tag = 'h3' }: CardTitleProps) {
    return (
        <Tag
            className={`font-display text-xl font-semibold text-luxury-primary group-hover:text-luxury-accent transition-colors ${className}`}
        >
            {children}
        </Tag>
    );
}

interface CardDescriptionProps {
    children: React.ReactNode;
    className?: string;
    lines?: number;
}

export function CardDescription({ children, className = '', lines = 2 }: CardDescriptionProps) {
    return (
        <p
            className={`mt-1 text-luxury-neutral-muted text-sm ${className}`}
            style={{
                display: '-webkit-box',
                WebkitLineClamp: lines,
                WebkitBoxOrient: 'vertical',
                overflow: 'hidden',
            }}
        >
            {children}
        </p>
    );
}

interface CardPriceProps {
    amount: number | string;
    currency?: string;
    className?: string;
}

export function CardPrice({ amount, currency = 'LKR', className = '' }: CardPriceProps) {
    const formattedAmount = typeof amount === 'number' ? amount.toLocaleString() : amount;
    return (
        <p className={`mt-2 font-semibold text-luxury-accent ${className}`}>
            {currency} {formattedAmount}
        </p>
    );
}
