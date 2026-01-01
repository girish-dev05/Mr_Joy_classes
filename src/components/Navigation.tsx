"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Button } from "./Button";
import { usePathname } from "next/navigation";

export const Navigation = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [isScrolled, setIsScrolled] = useState(false);
    const pathname = usePathname();

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 20);
        };
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    const navLinks = [
        { name: "Home", href: "/" },
        { name: "About", href: "/about" },
        { name: "Services", href: "/services" },
        { name: "Gallery", href: "/gallery" },
        { name: "Library", href: "/library" },
        { name: "Testimonials", href: "/testimonials" },
        { name: "Blog", href: "/blog" },
        { name: "Contact", href: "/contact" },
    ];

    return (
        <nav
            className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? "bg-white/95 backdrop-blur-md shadow-sm py-4" : "bg-transparent py-6"
                }`}
        >
            <div className="container mx-auto px-4 md:px-6 flex items-center justify-between max-w-7xl">
                {/* Logo */}
                <Link href="/" className="flex items-center gap-3 group">
                    <div className="relative w-10 h-10 overflow-hidden rounded-lg shadow-sm">
                        <img src="/images/logo-smile.svg" alt="Mr Joy Classes Logo" className="object-cover w-full h-full transform group-hover:scale-105 transition-transform duration-300" />
                    </div>
                    <span className="text-xl font-bold font-serif tracking-tight text-[var(--deep-indigo)]">
                        Mr Joy <span className="text-[var(--soft-lavender)]">Classes</span>
                    </span>
                </Link>

                {/* Desktop Nav */}
                <div className="hidden lg:flex items-center space-x-8">
                    {navLinks.map((link) => (
                        <Link
                            key={link.name}
                            href={link.href}
                            className={`text-sm font-medium transition-colors hover:text-[var(--soft-lavender)] ${pathname === link.href ? "text-[var(--deep-indigo)] font-bold" : "text-gray-600"
                                }`}
                        >
                            {link.name}
                        </Link>
                    ))}
                    <Link href="/book-session">
                        <Button size="sm" variant="primary">Book a Session</Button>
                    </Link>
                </div>

                {/* Mobile Menu Button */}
                <button
                    className="lg:hidden text-[var(--deep-indigo)] focus:outline-none"
                    onClick={() => setIsOpen(!isOpen)}
                >
                    {isOpen ? (
                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                        </svg>
                    ) : (
                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                        </svg>
                    )}
                </button>
            </div>

            {/* Mobile Menu Overlay */}
            {isOpen && (
                <div className="absolute top-full left-0 right-0 bg-white border-t border-gray-100 shadow-xl lg:hidden py-4 px-4 flex flex-col space-y-4">
                    {navLinks.map((link) => (
                        <Link
                            key={link.name}
                            href={link.href}
                            onClick={() => setIsOpen(false)}
                            className={`text-base font-medium transition-colors hover:text-[var(--deep-indigo)] ${pathname === link.href ? "text-[var(--deep-indigo)] bg-gray-50 p-2 rounded" : "text-gray-600 p-2"
                                }`}
                        >
                            {link.name}
                        </Link>
                    ))}
                    <Link href="/book-session" onClick={() => setIsOpen(false)} className="pt-2">
                        <Button className="w-full">Book a Session</Button>
                    </Link>
                </div>
            )}
        </nav>
    );
};
