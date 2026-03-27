'use client';

import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import toast from 'react-hot-toast';

interface FavoriteItem {
    id: string;
    name: string;
    basePrice: number;
    imageUrl?: string;
    addedAt: number;
}

interface FavoritesContextType {
    favorites: FavoriteItem[];
    addFavorite: (item: Omit<FavoriteItem, 'addedAt'>) => void;
    removeFavorite: (id: string) => void;
    isFavorite: (id: string) => boolean;
    toggleFavorite: (item: Omit<FavoriteItem, 'addedAt'>) => void;
    clearFavorites: () => void;
    favoritesCount: number;
}

const FavoritesContext = createContext<FavoritesContextType | undefined>(undefined);

const STORAGE_KEY = 'mensa_favorites';

export function FavoritesProvider({ children }: { children: React.ReactNode }) {
    const [favorites, setFavorites] = useState<FavoriteItem[]>([]);
    const [mounted, setMounted] = useState(false);

    // Load from localStorage on mount
    useEffect(() => {
        setMounted(true);
        try {
            const stored = localStorage.getItem(STORAGE_KEY);
            if (stored) {
                setFavorites(JSON.parse(stored));
            }
        } catch {
            // Ignore parse errors
        }
    }, []);

    // Save to localStorage on changes
    useEffect(() => {
        if (mounted) {
            localStorage.setItem(STORAGE_KEY, JSON.stringify(favorites));
        }
    }, [favorites, mounted]);

    const addFavorite = useCallback((item: Omit<FavoriteItem, 'addedAt'>) => {
        setFavorites((prev) => {
            if (prev.some((f) => f.id === item.id)) return prev;
            return [...prev, { ...item, addedAt: Date.now() }];
        });
        toast.success(`${item.name} added to favorites`);
    }, []);

    const removeFavorite = useCallback((id: string) => {
        setFavorites((prev) => {
            const item = prev.find((f) => f.id === id);
            if (item) {
                toast.success(`${item.name} removed from favorites`);
            }
            return prev.filter((f) => f.id !== id);
        });
    }, []);

    const isFavorite = useCallback((id: string) => {
        return favorites.some((f) => f.id === id);
    }, [favorites]);

    const toggleFavorite = useCallback((item: Omit<FavoriteItem, 'addedAt'>) => {
        if (isFavorite(item.id)) {
            removeFavorite(item.id);
        } else {
            addFavorite(item);
        }
    }, [isFavorite, removeFavorite, addFavorite]);

    const clearFavorites = useCallback(() => {
        setFavorites([]);
        toast.success('All favorites cleared');
    }, []);

    const favoritesCount = favorites.length;

    // Prevent flash by not rendering until mounted
    if (!mounted) {
        return <>{children}</>;
    }

    return (
        <FavoritesContext.Provider
            value={{
                favorites,
                addFavorite,
                removeFavorite,
                isFavorite,
                toggleFavorite,
                clearFavorites,
                favoritesCount,
            }}
        >
            {children}
        </FavoritesContext.Provider>
    );
}

export function useFavorites() {
    const context = useContext(FavoritesContext);
    if (!context) {
        // Return a safe default when used outside provider (SSR)
        return {
            favorites: [],
            addFavorite: () => { },
            removeFavorite: () => { },
            isFavorite: () => false,
            toggleFavorite: () => { },
            clearFavorites: () => { },
            favoritesCount: 0,
        };
    }
    return context;
}
