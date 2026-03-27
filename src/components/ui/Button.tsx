'use client';

import React, { forwardRef } from 'react';
import { motion, HTMLMotionProps } from 'framer-motion';

type ButtonVariant = 'primary' | 'outline' | 'ghost' | 'danger';
type ButtonSize = 'sm' | 'md' | 'lg';

interface ButtonProps extends Omit<HTMLMotionProps<'button'>, 'ref' | 'children'> {
    variant?: ButtonVariant;
    size?: ButtonSize;
    isLoading?: boolean;
    leftIcon?: React.ReactNode;
    rightIcon?: React.ReactNode;
    fullWidth?: boolean;
    children?: React.ReactNode;
}

const variantStyles: Record<ButtonVariant, string> = {
    primary: `
    bg-luxury-accent text-white
    hover:bg-luxury-accent-hover hover:shadow-lg hover:shadow-luxury-accent/30
    active:bg-luxury-accent
  `,
    outline: `
    border border-luxury-primary/15 bg-transparent text-luxury-primary
    hover:border-luxury-accent hover:text-luxury-accent hover:bg-luxury-accent/5
  `,
    ghost: `
    bg-transparent text-luxury-primary
    hover:bg-luxury-primary/5 hover:text-luxury-accent
  `,
    danger: `
    bg-red-600 text-white
    hover:bg-red-700 hover:shadow-lg hover:shadow-red-600/30
  `,
};

const sizeStyles: Record<ButtonSize, string> = {
    sm: 'px-4 py-2 text-sm gap-1.5',
    md: 'px-6 py-3 text-base gap-2',
    lg: 'px-8 py-4 text-lg gap-2.5',
};

/**
 * Reusable Button component with variants, sizes, loading state, and micro-animations.
 * Uses Framer Motion for smooth hover/tap interactions.
 */
export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
    (
        {
            variant = 'primary',
            size = 'md',
            isLoading = false,
            leftIcon,
            rightIcon,
            fullWidth = false,
            children,
            className = '',
            disabled,
            ...props
        },
        ref
    ) => {
        const isDisabled = disabled || isLoading;

        return (
            <motion.button
                ref={ref}
                whileTap={isDisabled ? undefined : { scale: 0.97 }}
                className={`
          inline-flex items-center justify-center
          font-body font-medium tracking-wide
          rounded-lg
          transition-all duration-300
          focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-luxury-accent
          disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none
          ${variantStyles[variant]}
          ${sizeStyles[size]}
          ${fullWidth ? 'w-full' : ''}
          ${className}
        `}
                disabled={isDisabled}
                {...props}
            >
                {isLoading ? (
                    <>
                        <LoadingSpinner size={size} />
                        <span className="ml-2">{children}</span>
                    </>
                ) : (
                    <>
                        {leftIcon && <span className="flex-shrink-0">{leftIcon}</span>}
                        {children}
                        {rightIcon && <span className="flex-shrink-0">{rightIcon}</span>}
                    </>
                )}
            </motion.button>
        );
    }
);

Button.displayName = 'Button';

// Loading spinner component
function LoadingSpinner({ size }: { size: ButtonSize }) {
    const sizeMap = { sm: 'w-4 h-4', md: 'w-5 h-5', lg: 'w-6 h-6' };

    return (
        <svg
            className={`animate-spin ${sizeMap[size]}`}
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
        >
            <circle
                className="opacity-25"
                cx="12"
                cy="12"
                r="10"
                stroke="currentColor"
                strokeWidth="4"
            />
            <path
                className="opacity-75"
                fill="currentColor"
                d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
            />
        </svg>
    );
}

// Icon button variant for icon-only buttons
interface IconButtonProps extends Omit<ButtonProps, 'leftIcon' | 'rightIcon' | 'children'> {
    icon: React.ReactNode;
    'aria-label': string;
}

export const IconButton = forwardRef<HTMLButtonElement, IconButtonProps>(
    ({ icon, size = 'md', className = '', ...props }, ref) => {
        const iconSizeStyles = {
            sm: 'p-2',
            md: 'p-2.5',
            lg: 'p-3',
        };

        return (
            <Button
                ref={ref}
                size={size}
                className={`${iconSizeStyles[size]} ${className}`}
                {...props}
            >
                {icon}
            </Button>
        );
    }
);

IconButton.displayName = 'IconButton';
