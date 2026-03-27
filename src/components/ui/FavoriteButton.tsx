'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { HiHeart, HiOutlineHeart } from 'react-icons/hi';
import { useFavorites } from '@/contexts/favorites-context';

interface FavoriteButtonProps {
    item: {
        id: string;
        name: string;
        basePrice: number;
        imageUrl?: string;
    };
    className?: string;
    size?: 'sm' | 'md' | 'lg';
    showLabel?: boolean;
}

const sizeClasses = {
    sm: 'w-8 h-8',
    md: 'w-10 h-10',
    lg: 'w-12 h-12',
};

const iconSizes = {
    sm: 'w-4 h-4',
    md: 'w-5 h-5',
    lg: 'w-6 h-6',
};

/**
 * Heart button to toggle favorite status for a menu item.
 * Shows filled heart when favorited.
 */
export function FavoriteButton({
    item,
    className = '',
    size = 'md',
    showLabel = false,
}: FavoriteButtonProps) {
    const { isFavorite, toggleFavorite } = useFavorites();
    const favorited = isFavorite(item.id);

    const handleClick = (e: React.MouseEvent) => {
        e.preventDefault();
        e.stopPropagation();
        toggleFavorite(item);
    };

    return (
        <motion.button
            type="button"
            onClick={handleClick}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            className={`inline-flex items-center justify-center gap-2 rounded-full transition-colors ${favorited
                    ? 'bg-red-50 text-red-500 hover:bg-red-100'
                    : 'bg-white/80 text-gray-400 hover:text-red-500 hover:bg-white'
                } ${sizeClasses[size]} ${className}`}
            aria-label={favorited ? 'Remove from favorites' : 'Add to favorites'}
        >
            <motion.div
                key={favorited ? 'filled' : 'outline'}
                initial={{ scale: 0.5, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ type: 'spring', stiffness: 300, damping: 20 }}
            >
                {favorited ? (
                    <HiHeart className={iconSizes[size]} />
                ) : (
                    <HiOutlineHeart className={iconSizes[size]} />
                )}
            </motion.div>
            {showLabel && (
                <span className="text-sm font-medium">
                    {favorited ? 'Saved' : 'Save'}
                </span>
            )}
        </motion.button>
    );
}
