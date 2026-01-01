import Link from "next/link";
import React from 'react';

export const Footer = () => {
    return (
        <footer className="bg-[var(--deep-indigo)] text-white py-12 md:py-16">
            <div className="container mx-auto px-4 md:px-6 max-w-7xl">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12">
                    {/* Brand */}
                    <div className="space-y-4">
                        <Link href="/" className="text-2xl font-bold font-serif tracking-tight">
                            Mr Joy <span className="text-[var(--soft-lavender)]">Classes</span>
                        </Link>
                        <p className="text-gray-300 text-sm leading-relaxed">
                            Empowering you to achieve your personal and professional goals through expert coaching and guidance.
                        </p>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h3 className="font-semibold text-lg mb-4">Quick Links</h3>
                        <ul className="space-y-2">
                            {[
                                { name: "About Me", href: "/about" },
                                { name: "Services", href: "/services" },
                                { name: "Gallery", href: "/gallery" },
                                { name: "Library", href: "/library" },
                                { name: "Testimonials", href: "/testimonials" },
                                { name: "Blog", href: "/blog" },
                            ].map((link) => (
                                <li key={link.name}>
                                    <Link href={link.href} className="text-gray-400 hover:text-white transition-colors text-sm">
                                        {link.name}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Services */}
                    <div>
                        <h3 className="font-semibold text-lg mb-4">Services</h3>
                        <ul className="space-y-2">
                            <li className="text-gray-400 text-sm">Life Coaching</li>
                            <li className="text-gray-400 text-sm">Business Coaching</li>
                            <li className="text-gray-400 text-sm">Career Growth</li>
                            <li className="text-gray-400 text-sm">Group Sessions</li>
                        </ul>
                    </div>

                    {/* Contact */}
                    <div>
                        <h3 className="font-semibold text-lg mb-4">Contact</h3>
                        <ul className="space-y-2">
                            <li className="text-gray-400 text-sm flex items-start gap-2">
                                <span>📍</span> 123 Coaching Ave, City, State
                            </li>
                            <li className="text-gray-400 text-sm flex items-center gap-2">
                                <span>📧</span> contact@joycoaching.com
                            </li>
                            <li className="text-gray-400 text-sm flex items-center gap-2">
                                <span>📞</span> +1 (555) 123-4567
                            </li>
                        </ul>
                        {/* Social Icons Placeholder */}
                        <div className="flex space-x-4 mt-6">
                            <a href="#" className="w-10 h-10 bg-[var(--soft-lavender)]/20 rounded-full flex items-center justify-center hover:bg-[var(--soft-lavender)] transition-all duration-300">
                                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path fillRule="evenodd" d="M12.315 2c2.43 0 2.784.013 3.808.06 1.064.049 1.791.218 2.427.465a4.902 4.902 0 011.772 1.153 4.902 4.902 0 011.153 1.772c.247.636.416 1.363.465 2.427.048 1.067.06 1.407.06 4.123v.08c0 2.643-.012 2.987-.06 4.043-.049 1.064-.218 1.791-.465 2.427a4.902 4.902 0 01-1.153 1.772 4.902 4.902 0 01-1.772 1.153c-.636.247-1.363.416-2.427.465-1.067.048-1.407.06-4.123.06h-.08c-2.643 0-2.987-.012-4.043-.06-1.064-.049-1.791-.218-2.427-.465a4.902 4.902 0 01-1.772-1.153 4.902 4.902 0 01-1.153-1.772c-.247-.636-.416-1.363-.465-2.427-.047-1.024-.06-1.379-.06-3.808v-.63c0-2.43.013-2.784.06-3.808.049-1.064.218-1.791.465-2.427a4.902 4.902 0 011.153-1.772 4.902 4.902 0 011.772-1.153c.636-.247 1.363-.416 2.427-.465.957-.043 1.235-.049 3.234-.049 1.99 0 2.809.006 3.235.049zM12 7.178c-2.662 0-4.822 2.16-4.822 4.822 0 2.661 2.16 4.822 4.822 4.822 2.661 0 4.822-2.16 4.822-4.822 0-2.662-2.16-4.822-4.822-4.822zm0 8.043a3.22 3.22 0 110-6.44 3.22 3.22 0 010 6.44zM16.89 6a1.1 1.1 0 11-1.1 1.1 1.1 1.1 0 011.1-1.1z" clipRule="evenodd" /></svg>
                            </a>
                            <a href="#" className="w-10 h-10 bg-[var(--soft-lavender)]/20 rounded-full flex items-center justify-center hover:bg-[var(--soft-lavender)] transition-all duration-300">
                                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path fillRule="evenodd" d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" clipRule="evenodd" /></svg>
                            </a>
                        </div>
                    </div>
                </div>

                <div className="border-t border-[var(--muted-slate)] mt-12 pt-8 text-center text-gray-400 text-sm">
                    <p>© {new Date().getFullYear()} Mr Joy Classes. All rights reserved.</p>
                </div>
            </div>
        </footer>
    );
};
