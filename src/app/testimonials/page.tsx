import { Section } from "@/components/Section";
import { Button } from "@/components/Button";
import Link from "next/link";

export default function TestimonialsPage() {
    const testimonials = [
        {
            name: "Sarah Jenkins",
            role: "Marketing Director",
            content: "Working with Joy Coaching was the pivot point in my career. I gained the confidence to ask for what I deserve and the strategy to get it.",
            rating: 5,
            image: "bg-blue-100"
        },
        {
            name: "David Chen",
            role: "Startup Founder",
            content: "I was burnt out and losing passion. The coaching sessions helped me realign my business with my values. I'm energized again!",
            rating: 5,
            image: "bg-green-100"
        },
        {
            name: "Emily Rodriguez",
            role: "artist",
            content: "The holistic approach really resonated with me. It wasn't just about 'productivity' but about sustainable creativity and well-being.",
            rating: 4,
            image: "bg-purple-100"
        },
        {
            name: "Michael Ross",
            role: "Senior Exec",
            content: "Direct, insightful, and transformative. Highly recommend specific packages for leadership development.",
            rating: 5,
            image: "bg-yellow-100"
        },
        {
            name: "Anita Patel",
            role: "Small Business Owner",
            content: "I felt supported every step of the way. The strategies we developed are still paying dividends months later.",
            rating: 5,
            image: "bg-red-100"
        },
        {
            name: "James Wilson",
            role: "Freelancer",
            content: "Finally, a coach who listens! The sessions were tailored exactly to my unique situation.",
            rating: 5,
            image: "bg-indigo-100"
        }
    ];

    return (
        <>
            <Section background="brand" className="text-center py-20 text-white">
                <h1 className="text-4xl md:text-5xl font-bold mb-6 font-serif">
                    Success Stories
                </h1>
                <p className="text-xl text-white/90 max-w-2xl mx-auto">
                    Hear from the people who have transformed their lives and careers.
                </p>
            </Section>

            <Section background="white">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {testimonials.map((t, i) => (
                        <div key={i} className="bg-white p-8 rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-all duration-300 flex flex-col">
                            <div className="flex items-center gap-4 mb-6">
                                <div className={`w-12 h-12 rounded-full ${t.image} flex items-center justify-center text-[var(--deep-indigo)] font-bold text-lg`}>
                                    {t.name.charAt(0)}
                                </div>
                                <div>
                                    <h4 className="font-bold text-[var(--deep-indigo)]">{t.name}</h4>
                                    <p className="text-xs text-gray-500 uppercase">{t.role}</p>
                                </div>
                            </div>
                            <div className="flex mb-4 text-yellow-400">
                                {Array.from({ length: 5 }).map((_, starIndex) => (
                                    <span key={starIndex} className={starIndex < t.rating ? "text-yellow-400" : "text-gray-300"}>★</span>
                                ))}
                            </div>
                            <p className="text-gray-600 italic leading-relaxed flex-grow">"{t.content}"</p>
                        </div>
                    ))}
                </div>
            </Section>

            <Section background="gray" className="py-20 text-center">
                <h2 className="text-3xl font-bold text-[var(--deep-indigo)] mb-8 font-serif">Want to be the next success story?</h2>
                <Link href="/book-session">
                    <Button size="lg">Start Your Journey Today</Button>
                </Link>
            </Section>
        </>
    );
}
