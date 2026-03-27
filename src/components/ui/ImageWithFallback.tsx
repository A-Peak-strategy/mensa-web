'use client';

import React, { useState } from 'react';
import Image, { type ImageProps } from 'next/image';

interface ImageWithFallbackProps extends Omit<ImageProps, 'onError'> {
    fallbackSrc?: string;
    fallbackElement?: React.ReactNode;
}

/**
 * Default fallback - a styled placeholder div with icon.
 * Used when no fallbackSrc is provided.
 */
function DefaultFallback({ alt, className }: { alt: string; className?: string }) {
    return (
        <div
            className={`flex items-center justify-center bg-luxury-primary/5 ${className || ''}`}
            style={{ width: '100%', height: '100%' }}
            role="img"
            aria-label={alt}
        >
            <svg
                className="w-12 h-12 text-luxury-primary/20"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
            >
                <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={1.5}
                    d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
                />
            </svg>
        </div>
    );
}

/**
 * Image component with fallback support.
 * Shows a local placeholder when image fails to load.
 */
export function ImageWithFallback({
    src,
    alt,
    fallbackSrc,
    fallbackElement,
    className,
    ...props
}: ImageWithFallbackProps) {
    const [hasError, setHasError] = useState(false);
    const [usedFallbackSrc, setUsedFallbackSrc] = useState(false);

    // If there's an error and no fallback src, show the fallback element
    if (hasError && !fallbackSrc) {
        return fallbackElement || <DefaultFallback alt={alt} className={className} />;
    }

    // If first src failed and we have a fallback, try that
    if (hasError && usedFallbackSrc) {
        return fallbackElement || <DefaultFallback alt={alt} className={className} />;
    }

    const currentSrc = hasError ? fallbackSrc : src;

    return (
        <Image
            {...props}
            src={currentSrc || ''}
            alt={alt}
            className={className}
            onError={() => {
                if (!hasError) {
                    setHasError(true);
                    if (fallbackSrc) {
                        setUsedFallbackSrc(true);
                    }
                } else {
                    setUsedFallbackSrc(true);
                }
            }}
        />
    );
}

/**
 * Returns safe image source, using placeholder if undefined/empty.
 */
export function getSafeImageSrc(src: string | undefined | null): string {
    if (!src || src.trim() === '') {
        return '/images/placeholder.svg';
    }
    return src;
}

/**
 * Placeholder image data URI - lightweight inline SVG.
 * Use when you need an immediate fallback without a network request.
 */
export const PLACEHOLDER_DATA_URI =
    "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='400' height='300' viewBox='0 0 400 300'%3E%3Crect fill='%23f5f3f0' width='400' height='300'/%3E%3Cpath d='M175 130h50v40h-50z' fill='%23d4cec4'/%3E%3Cpath d='M170 160l30-25 30 25-15 15h-30z' fill='%23c4beb4'/%3E%3Ccircle cx='220' cy='120' r='12' fill='%23d4cec4'/%3E%3C/svg%3E";

/**
 * Map of placeholder images for different content types.
 */
export const PLACEHOLDER_IMAGES = {
    food: PLACEHOLDER_DATA_URI,
    event: PLACEHOLDER_DATA_URI,
    product: PLACEHOLDER_DATA_URI,
    default: PLACEHOLDER_DATA_URI,
} as const;
