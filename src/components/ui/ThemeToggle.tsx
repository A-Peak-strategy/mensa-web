'use client';

import { useTheme } from '@/contexts/theme-context';
import { motion } from 'framer-motion';
import { HiSun, HiMoon } from 'react-icons/hi';

interface ThemeToggleProps {
    className?: string;
}

/**
 * Theme toggle button for switching between light and dark modes.
 * Features smooth icon transition animation.
 */
export function ThemeToggle({ className = '' }: ThemeToggleProps) {
    const { theme, toggleTheme } = useTheme();

    return (
        <motion.button
            type="button"
            onClick={toggleTheme}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className={`relative flex items-center justify-center w-10 h-10 rounded-lg bg-luxury-primary/5 hover:bg-luxury-primary/10 text-luxury-primary transition-colors duration-300 ${className}`}
            aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
        >
            <motion.div
                initial={false}
                animate={{ rotate: theme === 'dark' ? 180 : 0 }}
                transition={{ duration: 0.3 }}
            >
                {theme === 'light' ? (
                    <HiMoon className="w-5 h-5" />
                ) : (
                    <HiSun className="w-5 h-5 text-luxury-accent" />
                )}
            </motion.div>
        </motion.button>
    );
}
