'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { HiArrowUp } from 'react-icons/hi';

interface BackToTopProps {
    showAfter?: number; // Pixels scrolled before button appears
    smooth?: boolean;
}

/**
 * Floating back-to-top button that appears after scrolling down.
 * Features smooth scroll animation and appear/disappear transitions.
 */
export function BackToTop({ showAfter = 400, smooth = true }: BackToTopProps) {
    const [isVisible, setIsVisible] = useState(false);
    const [isHovered, setIsHovered] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setIsVisible(window.scrollY > showAfter);
        };

        window.addEventListener('scroll', handleScroll, { passive: true });
        handleScroll(); // Check initial position

        return () => window.removeEventListener('scroll', handleScroll);
    }, [showAfter]);

    const scrollToTop = () => {
        window.scrollTo({
            top: 0,
            behavior: smooth ? 'smooth' : 'auto',
        });
    };

    return (
        <AnimatePresence>
            {isVisible && (
                <motion.button
                    initial={{ opacity: 0, y: 20, scale: 0.8 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 20, scale: 0.8 }}
                    transition={{ duration: 0.3, ease: 'easeOut' }}
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={scrollToTop}
                    onMouseEnter={() => setIsHovered(true)}
                    onMouseLeave={() => setIsHovered(false)}
                    aria-label="Back to top"
                    className="fixed bottom-6 right-6 z-50 flex items-center justify-center w-12 h-12 rounded-full bg-luxury-accent text-white shadow-lg hover:shadow-xl transition-shadow duration-300 focus:outline-none focus:ring-2 focus:ring-luxury-accent focus:ring-offset-2"
                >
                    <motion.div
                        animate={{ y: isHovered ? -2 : 0 }}
                        transition={{ repeat: isHovered ? Infinity : 0, repeatType: 'reverse', duration: 0.4 }}
                    >
                        <HiArrowUp className="w-5 h-5" />
                    </motion.div>
                </motion.button>
            )}
        </AnimatePresence>
    );
}
