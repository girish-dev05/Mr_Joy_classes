import React from 'react';

interface SectionProps {
    children: React.ReactNode;
    className?: string;
    id?: string;
    background?: 'white' | 'gray' | 'dark' | 'brand';
    fullWidth?: boolean;
}

export const Section = ({
    children,
    className = '',
    id = '',
    background = 'white',
    fullWidth = false
}: SectionProps) => {
    const backgrounds = {
        white: "bg-white",
        gray: "bg-gray-50",
        dark: "bg-[var(--deep-indigo)] text-white",
        brand: "bg-[var(--soft-lavender)] text-white",
    };

    return (
        <section id={id} className={`py-12 md:py-24 relative overflow-hidden ${backgrounds[background]} ${className}`}>
            <div className={`${fullWidth ? 'w-full' : 'container mx-auto px-4 md:px-6 lg:px-8 max-w-7xl'}`}>
                {children}
            </div>
        </section>
    );
};
