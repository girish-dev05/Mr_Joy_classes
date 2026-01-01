import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
    variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'white';
    size?: 'sm' | 'md' | 'lg';
    children: React.ReactNode;
    className?: string;
}

export const Button = ({
    variant = 'primary',
    size = 'md',
    children,
    className = '',
    ...props
}: ButtonProps) => {
    const baseStyles = "inline-flex items-center justify-center rounded-lg font-medium transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed transform hover:-translate-y-0.5 active:translate-y-0";

    const variants = {
        primary: "bg-[var(--deep-indigo)] text-white hover:bg-[var(--dark-navy)] shadow-lg shadow-[var(--deep-indigo)]/30 border border-transparent",
        secondary: "bg-[var(--soft-lavender)] text-white hover:bg-[var(--muted-slate)] shadow-lg shadow-[var(--soft-lavender)]/30 border border-transparent",
        outline: "bg-transparent border-2 border-[var(--deep-indigo)] text-[var(--deep-indigo)] hover:bg-[var(--deep-indigo)] hover:text-white",
        ghost: "bg-transparent text-[var(--deep-indigo)] hover:bg-[var(--deep-indigo)]/5",
        white: "bg-white text-[var(--deep-indigo)] hover:bg-gray-100 shadow-xl border border-transparent hover:shadow-2xl",
    };

    const sizes = {
        sm: "px-4 py-2 text-sm",
        md: "px-6 py-3 text-base",
        lg: "px-8 py-4 text-lg",
    };

    return (
        <button
            className={`${baseStyles} ${variants[variant]} ${sizes[size]} ${className}`}
            {...props}
        >
            {children}
        </button>
    );
};
