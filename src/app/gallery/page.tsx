"use client";

import { useState } from "react";
import Image from "next/image";
import { Section } from "@/components/Section";

// Note: Framer Motion would be ideal here if available, but for now we use CSS animations
// to ensure it works without npm install errors on restricted environments.

const years = [
    { id: 2024, label: "2024" },
    { id: 2023, label: "2023" },
    { id: 2022, label: "2022" },
];

const galleryData = [
    { id: 1, year: 2024, src: "/images/session-group.png", title: "Winter Workshop", category: "Event" },
    { id: 2, year: 2024, src: "/images/session-individual.png", title: "1-on-1 Breakthrough", category: "Coaching" },
    { id: 3, year: 2024, src: "/images/coach-portrait.png", title: "Keynote Speech", category: "Speaking" },
    { id: 4, year: 2024, src: "/images/hero-bg.png", title: "Meditation Retreat", category: "Retreat" },
    { id: 5, year: 2023, src: "/images/coach-portrait.png", title: "Award Ceremony", category: "Awards" },
    { id: 6, year: 2023, src: "/images/session-group.png", title: "Team Building", category: "Corporate" },
    { id: 7, year: 2023, src: "/images/hero-bg.png", title: "Summer Camp", category: "Event" },
    { id: 8, year: 2022, src: "/images/session-individual.png", title: "Private Session", category: "Coaching" },
    { id: 9, year: 2022, src: "/images/coach-portrait.png", title: "Book Launch", category: "Event" },
];

export default function GalleryPage() {
    const [activeYear, setActiveYear] = useState(2024);
    const [selectedImage, setSelectedImage] = useState<typeof galleryData[0] | null>(null);

    const filteredImages = galleryData.filter((img) => img.year === activeYear);

    return (
        <>
            {/* Hero Section */}
            <Section background="dark" className="py-20 text-center">
                <h1 className="text-4xl md:text-6xl font-bold font-serif text-white mb-6 animate-fade-in-up">
                    Moments of Joy
                </h1>
                <p className="text-xl text-gray-300 max-w-2xl mx-auto animate-fade-in-up delay-100">
                    A visual journey through our workshops, sessions, and transformative experiences over the years.
                </p>
            </Section>

            {/* Year Navigation */}
            <div className="sticky top-20 z-40 bg-white/80 backdrop-blur-md border-b border-gray-200 py-4 shadow-sm">
                <div className="container mx-auto px-4 flex justify-center gap-4 overflow-x-auto">
                    {years.map((year) => (
                        <button
                            key={year.id}
                            onClick={() => setActiveYear(year.id)}
                            className={`px-8 py-3 rounded-full text-lg font-bold transition-all duration-300 transform hover:scale-105 ${activeYear === year.id
                                    ? "bg-[var(--deep-indigo)] text-white shadow-lg shadow-[var(--deep-indigo)]/30"
                                    : "bg-gray-100 text-gray-500 hover:bg-gray-200"
                                }`}
                        >
                            {year.label}
                        </button>
                    ))}
                </div>
            </div>

            {/* Gallery Grid */}
            <Section background="white" className="min-h-screen">
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                    {filteredImages.map((image, idx) => (
                        <div
                            key={image.id}
                            className="group relative aspect-[4/3] overflow-hidden rounded-2xl shadow-md cursor-pointer bg-gray-100"
                            onClick={() => setSelectedImage(image)}
                            style={{
                                animation: `fadeInUp 0.5s ease-out forwards`,
                                animationDelay: `${idx * 100}ms`,
                                opacity: 0 // Start hidden for animation
                            }}
                        >
                            <Image
                                src={image.src}
                                alt={image.title}
                                fill
                                className="object-cover transition-transform duration-700 group-hover:scale-110"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-[var(--deep-indigo)] via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6">
                                <span className="text-[var(--soft-lavender)] text-xs font-bold uppercase tracking-wider mb-2 translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                                    {image.category}
                                </span>
                                <h3 className="text-white text-xl font-bold font-serif translate-y-4 group-hover:translate-y-0 transition-transform duration-300 delay-75">
                                    {image.title}
                                </h3>
                            </div>
                        </div>
                    ))}
                </div>

                {filteredImages.length === 0 && (
                    <div className="text-center py-20 text-gray-400">
                        <p className="text-xl">No images found for this year.</p>
                    </div>
                )}
            </Section>

            {/* Lightbox Modal */}
            {selectedImage && (
                <div
                    className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-[var(--deep-indigo)]/95 backdrop-blur-sm animate-fade-in"
                    onClick={() => setSelectedImage(null)}
                >
                    <div
                        className="relative max-w-5xl w-full max-h-[90vh] aspect-video rounded-2xl overflow-hidden shadow-2xl transform transition-all duration-300 scale-100"
                        onClick={(e) => e.stopPropagation()} // Prevent close on inner click
                    >
                        <Image
                            src={selectedImage.src}
                            alt={selectedImage.title}
                            fill
                            className="object-contain"
                        />
                        <button
                            onClick={() => setSelectedImage(null)}
                            className="absolute top-4 right-4 bg-white/10 hover:bg-white/20 text-white rounded-full p-2 transition-colors"
                        >
                            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
                        </button>
                        <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-8 text-white">
                            <h3 className="text-2xl font-bold font-serif mb-2">{selectedImage.title}</h3>
                            <p className="text-gray-300">{selectedImage.category} • {selectedImage.year}</p>
                        </div>
                    </div>
                </div>
            )}

            <style jsx global>{`
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .animate-fade-in-up {
            animation: fadeInUp 0.8s ease-out forwards;
        }
        .delay-100 {
            animation-delay: 100ms;
        }
      `}</style>
        </>
    );
}
