import { Button } from "@/components/Button";
import { Section } from "@/components/Section";
import Link from "next/link";

export default function ProgramsPage() {
    return (
        <>
            <Section background="gray" className="py-20 text-center">
                <h1 className="text-4xl md:text-5xl font-bold text-[var(--deep-indigo)] mb-6 font-serif">
                    Coaching Packages
                </h1>
                <p className="text-xl text-gray-600 max-w-2xl mx-auto">
                    Choose a program that fits your commitment level. All packages include a free initial discovery call.
                </p>
            </Section>

            <Section background="white">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-7xl mx-auto">
                    {/* Basic Tier */}
                    <div className="bg-white p-8 rounded-2xl border border-gray-100 shadow-lg hover:shadow-xl transition-all duration-300 flex flex-col">
                        <div className="mb-6">
                            <h3 className="text-xl font-bold text-[var(--deep-indigo)] mb-2">Kickstarter</h3>
                            <p className="text-gray-500 text-sm">Perfect for specific short-term goals.</p>
                        </div>
                        <div className="mb-6">
                            <span className="text-4xl font-bold text-[var(--deep-indigo)]">$499</span>
                            <span className="text-gray-500"> / month</span>
                        </div>
                        <ul className="space-y-4 mb-8 flex-grow">
                            <li className="flex items-center text-gray-600 text-sm">
                                <span className="text-[var(--soft-lavender)] mr-2">✓</span> 2 x 60min Sessions/mo
                            </li>
                            <li className="flex items-center text-gray-600 text-sm">
                                <span className="text-[var(--soft-lavender)] mr-2">✓</span> Email Support
                            </li>
                            <li className="flex items-center text-gray-600 text-sm">
                                <span className="text-[var(--soft-lavender)] mr-2">✓</span> Basic Resources
                            </li>
                        </ul>
                        <Link href="/book-session">
                            <Button variant="outline" className="w-full">Select Plan</Button>
                        </Link>
                    </div>

                    {/* Popular Tier */}
                    <div className="bg-[var(--deep-indigo)] p-8 rounded-2xl border border-[var(--deep-indigo)] shadow-2xl transform md:-translate-y-4 flex flex-col relative text-white">
                        <div className="absolute top-0 right-0 bg-[var(--soft-lavender)] text-white text-xs font-bold px-3 py-1 rounded-bl-lg rounded-tr-lg">
                            MOST POPULAR
                        </div>
                        <div className="mb-6">
                            <h3 className="text-xl font-bold mb-2">Transformation</h3>
                            <p className="text-gray-300 text-sm">Comprehensive growth & support.</p>
                        </div>
                        <div className="mb-6">
                            <span className="text-4xl font-bold">$999</span>
                            <span className="text-gray-300"> / month</span>
                        </div>
                        <ul className="space-y-4 mb-8 flex-grow">
                            <li className="flex items-center text-gray-100 text-sm">
                                <span className="text-[var(--soft-lavender)] mr-2">✓</span> 4 x 60min Sessions/mo
                            </li>
                            <li className="flex items-center text-gray-100 text-sm">
                                <span className="text-[var(--soft-lavender)] mr-2">✓</span> Priority Email & Chat
                            </li>
                            <li className="flex items-center text-gray-100 text-sm">
                                <span className="text-[var(--soft-lavender)] mr-2">✓</span> Full Template Library
                            </li>
                            <li className="flex items-center text-gray-100 text-sm">
                                <span className="text-[var(--soft-lavender)] mr-2">✓</span> Quarterly Review
                            </li>
                        </ul>
                        <Link href="/book-session">
                            <Button variant="secondary" className="w-full">Select Plan</Button>
                        </Link>
                    </div>

                    {/* Premium Tier */}
                    <div className="bg-white p-8 rounded-2xl border border-gray-100 shadow-lg hover:shadow-xl transition-all duration-300 flex flex-col">
                        <div className="mb-6">
                            <h3 className="text-xl font-bold text-[var(--deep-indigo)] mb-2">Executive</h3>
                            <p className="text-gray-500 text-sm">Maximum impact for leaders.</p>
                        </div>
                        <div className="mb-6">
                            <span className="text-4xl font-bold text-[var(--deep-indigo)]">$2499</span>
                            <span className="text-gray-500"> / month</span>
                        </div>
                        <ul className="space-y-4 mb-8 flex-grow">
                            <li className="flex items-center text-gray-600 text-sm">
                                <span className="text-[var(--soft-lavender)] mr-2">✓</span> Weekly 90min Sessions
                            </li>
                            <li className="flex items-center text-gray-600 text-sm">
                                <span className="text-[var(--soft-lavender)] mr-2">✓</span> 24/7 Access
                            </li>
                            <li className="flex items-center text-gray-600 text-sm">
                                <span className="text-[var(--soft-lavender)] mr-2">✓</span> Custom Workshops
                            </li>
                            <li className="flex items-center text-gray-600 text-sm">
                                <span className="text-[var(--soft-lavender)] mr-2">✓</span> Team Access (up to 3)
                            </li>
                        </ul>
                        <Link href="/book-session">
                            <Button variant="outline" className="w-full">Select Plan</Button>
                        </Link>
                    </div>
                </div>
            </Section>

            {/* Comparison Table (Simplified) */}
            <Section background="gray">
                <div className="max-w-4xl mx-auto">
                    <h2 className="text-3xl font-bold text-[var(--deep-indigo)] mb-10 text-center font-serif">Feature Comparison</h2>
                    <div className="overflow-x-auto">
                        <table className="w-full text-left border-collapse">
                            <thead>
                                <tr>
                                    <th className="p-4 border-b-2 border-gray-200">Features</th>
                                    <th className="p-4 border-b-2 border-gray-200 text-center">Kickstarter</th>
                                    <th className="p-4 border-b-2 border-[var(--deep-indigo)] text-[var(--deep-indigo)] font-bold text-center bg-white rounded-t-lg">Transformation</th>
                                    <th className="p-4 border-b-2 border-gray-200 text-center">Executive</th>
                                </tr>
                            </thead>
                            <tbody className="bg-white">
                                <tr>
                                    <td className="p-4 border-b border-gray-100 font-medium">Session Duration</td>
                                    <td className="p-4 border-b border-gray-100 text-center text-gray-500">60 mins</td>
                                    <td className="p-4 border-b border-gray-100 text-center font-bold text-[var(--deep-indigo)]">60 mins</td>
                                    <td className="p-4 border-b border-gray-100 text-center text-gray-500">90 mins</td>
                                </tr>
                                <tr>
                                    <td className="p-4 border-b border-gray-100 font-medium">Support</td>
                                    <td className="p-4 border-b border-gray-100 text-center text-gray-500">Email</td>
                                    <td className="p-4 border-b border-gray-100 text-center font-bold text-[var(--deep-indigo)]">Priority Email & Chat</td>
                                    <td className="p-4 border-b border-gray-100 text-center text-gray-500">24/7 Direct</td>
                                </tr>
                                <tr>
                                    <td className="p-4 border-b border-gray-100 font-medium">Resources</td>
                                    <td className="p-4 border-b border-gray-100 text-center text-gray-500">Basic</td>
                                    <td className="p-4 border-b border-gray-100 text-center font-bold text-[var(--deep-indigo)]">Full Library</td>
                                    <td className="p-4 border-b border-gray-100 text-center text-gray-500">Full + Custom</td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                </div>
            </Section>
        </>
    );
}
