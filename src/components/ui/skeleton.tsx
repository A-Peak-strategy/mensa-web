'use client';

import React from 'react';

interface SkeletonProps {
    className?: string;
    variant?: 'text' | 'rectangular' | 'circular' | 'card';
    width?: string | number;
    height?: string | number;
    lines?: number;
}

/**
 * Skeleton loading component for better UX during data fetching.
 * Use to show placeholder content while loading.
 */
export function Skeleton({
    className = '',
    variant = 'rectangular',
    width,
    height,
    lines = 1,
}: SkeletonProps) {
    const baseClasses = 'skeleton animate-pulse';

    const variantClasses = {
        text: 'h-4 rounded',
        rectangular: 'rounded-lg',
        circular: 'rounded-full',
        card: 'rounded-2xl',
    };

    const style: React.CSSProperties = {
        width: width ?? (variant === 'text' ? '100%' : undefined),
        height: height ?? (variant === 'text' ? '1rem' : undefined),
    };

    if (variant === 'text' && lines > 1) {
        return (
            <div className={`space-y-2 ${className}`}>
                {Array.from({ length: lines }).map((_, i) => (
                    <div
                        key={i}
                        className={`${baseClasses} ${variantClasses.text}`}
                        style={{
                            ...style,
                            width: i === lines - 1 ? '75%' : '100%',
                        }}
                    />
                ))}
            </div>
        );
    }

    return (
        <div
            className={`${baseClasses} ${variantClasses[variant]} ${className}`}
            style={style}
        />
    );
}

/**
 * Pre-built skeleton for menu cards
 */
export function MenuCardSkeleton() {
    return (
        <div className="rounded-2xl overflow-hidden">
            <Skeleton variant="rectangular" className="aspect-[4/3] w-full" />
            <div className="p-4 space-y-3">
                <Skeleton variant="text" width="70%" height="1.5rem" />
                <Skeleton variant="text" lines={2} />
                <Skeleton variant="text" width="30%" height="1.25rem" />
            </div>
        </div>
    );
}

/**
 * Grid of menu card skeletons
 */
export function MenuGridSkeleton({ count = 6 }: { count?: number }) {
    return (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {Array.from({ length: count }).map((_, i) => (
                <MenuCardSkeleton key={i} />
            ))}
        </div>
    );
}

/**
 * Event card skeleton
 */
export function EventCardSkeleton() {
    return (
        <div className="flex-shrink-0 w-[85vw] sm:w-[70vw] md:w-[45%] lg:w-[380px]">
            <div className="relative aspect-[4/3] rounded-2xl overflow-hidden">
                <Skeleton variant="card" className="absolute inset-0" />
                <div className="absolute bottom-0 left-0 right-0 p-6 space-y-2">
                    <Skeleton variant="text" width="60%" height="1.75rem" className="bg-white/10" />
                    <Skeleton variant="text" width="30%" className="bg-white/10" />
                    <Skeleton variant="text" lines={2} className="bg-white/10" />
                </div>
            </div>
        </div>
    );
}
