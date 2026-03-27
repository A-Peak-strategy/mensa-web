/**
 * Centralized Framer Motion animation variants for consistent animations across the app.
 * Import these variants in components to maintain a unified motion design system.
 */
import { Variants, Transition } from 'framer-motion';

// Smooth easing curves
export const smoothEasing = [0.16, 1, 0.3, 1];
export const bounceEasing = [0.68, -0.55, 0.265, 1.55];

// Standard transition configs
export const smoothTransition: Transition = {
    duration: 0.6,
    ease: smoothEasing,
};

export const springTransition: Transition = {
    type: 'spring',
    stiffness: 300,
    damping: 30,
};

// Fade animations
export const fadeIn: Variants = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: smoothTransition,
    },
};

export const fadeInUp: Variants = {
    hidden: { opacity: 0, y: 24 },
    visible: {
        opacity: 1,
        y: 0,
        transition: smoothTransition,
    },
};

export const fadeInDown: Variants = {
    hidden: { opacity: 0, y: -24 },
    visible: {
        opacity: 1,
        y: 0,
        transition: smoothTransition,
    },
};

export const fadeInLeft: Variants = {
    hidden: { opacity: 0, x: -24 },
    visible: {
        opacity: 1,
        x: 0,
        transition: smoothTransition,
    },
};

export const fadeInRight: Variants = {
    hidden: { opacity: 0, x: 24 },
    visible: {
        opacity: 1,
        x: 0,
        transition: smoothTransition,
    },
};

// Scale animations
export const scaleIn: Variants = {
    hidden: { opacity: 0, scale: 0.9 },
    visible: {
        opacity: 1,
        scale: 1,
        transition: smoothTransition,
    },
};

export const scaleInBounce: Variants = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: {
        opacity: 1,
        scale: 1,
        transition: springTransition,
    },
};

// Stagger container for child animations
export const staggerContainer: Variants = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: {
            staggerChildren: 0.08,
            delayChildren: 0.1,
        },
    },
};

export const staggerContainerFast: Variants = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: {
            staggerChildren: 0.05,
            delayChildren: 0.05,
        },
    },
};

// Card hover animation
export const cardHover = {
    rest: {
        scale: 1,
        y: 0,
        transition: { duration: 0.3, ease: 'easeOut' },
    },
    hover: {
        scale: 1.02,
        y: -4,
        transition: { duration: 0.3, ease: 'easeOut' },
    },
};

// Button press animation
export const buttonTap = {
    scale: 0.97,
    transition: { duration: 0.1 },
};

// Image zoom on hover
export const imageZoom = {
    rest: { scale: 1, transition: { duration: 0.4 } },
    hover: { scale: 1.05, transition: { duration: 0.4 } },
};

// Slide in from sides
export const slideInLeft: Variants = {
    hidden: { x: '-100%', opacity: 0 },
    visible: {
        x: 0,
        opacity: 1,
        transition: { duration: 0.4, ease: smoothEasing },
    },
    exit: {
        x: '-100%',
        opacity: 0,
        transition: { duration: 0.3 },
    },
};

export const slideInRight: Variants = {
    hidden: { x: '100%', opacity: 0 },
    visible: {
        x: 0,
        opacity: 1,
        transition: { duration: 0.4, ease: smoothEasing },
    },
    exit: {
        x: '100%',
        opacity: 0,
        transition: { duration: 0.3 },
    },
};

// Modal/overlay animations
export const modalBackdrop: Variants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1 },
    exit: { opacity: 0 },
};

export const modalContent: Variants = {
    hidden: { opacity: 0, scale: 0.95, y: 20 },
    visible: {
        opacity: 1,
        scale: 1,
        y: 0,
        transition: { duration: 0.3, ease: smoothEasing },
    },
    exit: {
        opacity: 0,
        scale: 0.95,
        y: 20,
        transition: { duration: 0.2 },
    },
};

// Hero section parallax helper
export const parallaxY = (offset: number = 50) => ({
    rest: { y: 0 },
    scroll: { y: offset },
});

// Text reveal animation (character by character)
export const textRevealContainer: Variants = {
    hidden: { opacity: 1 },
    visible: {
        opacity: 1,
        transition: {
            staggerChildren: 0.03,
        },
    },
};

export const textRevealChar: Variants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
        opacity: 1,
        y: 0,
        transition: { duration: 0.4, ease: smoothEasing },
    },
};

// List item animations
export const listItem: Variants = {
    hidden: { opacity: 0, x: -16 },
    visible: {
        opacity: 1,
        x: 0,
        transition: smoothTransition,
    },
    exit: {
        opacity: 0,
        x: 16,
        transition: { duration: 0.2 },
    },
};
