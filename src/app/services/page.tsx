import { Button } from "@/components/Button";
import { Section } from "@/components/Section";
import Link from "next/link";
import Image from "next/image";

export default function ServicesPage() {
    const services = [
        {
            title: "Individual Coaching",
            description: "One-on-one sessions dedicated entirely to your personal and professional growth. We work intimately to identify your core values, set actionable goals, and overcome the specific hurdles holding you back.",
            features: ["60-minute weekly sessions", "Personalized action plan", "Email support between sessions", "Progress tracking"],
            image: "/images/session-individual.png",
            popular: true,
        },
        {
            title: "Group Coaching",
            description: "Join a small, curated group of peers on a similar journey. Benefit from collective wisdom, shared accountability, and the power of community while receiving expert guidance.",
            features: ["90-minute bi-weekly sessions", "Community access", "Shared learning resources", "Networking opportunities"],
            image: "/images/session-group.png",
            popular: false,
        },
        {
            title: "Online Workshops",
            description: "Intensive, topic-specific workshops designed to give you rapid insights and tools. Transform key areas of your life such as time management, confidence, or leadership skills in a focused setting.",
            features: ["3-hour intensive deep dive", "Workbook & materials", "Q&A session", "Recording access"],
            image: null,
            popular: false,
        }
    ];

    return (
        <>
            <Section background="dark" className="py-20">
                <div className="text-center max-w-4xl mx-auto">
                    <h1 className="text-4xl md:text-5xl font-bold mb-6 font-serif text-white">
                        Coaching Services
                    </h1>
                    <p className="text-xl text-gray-300 mb-8 leading-relaxed">
                        Flexible options to suit your lifestyle and goals. Choose the path that resonates with you.
                    </p>
                </div>
            </Section>

            <Section background="white">
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {services.map((service, index) => (
                        <div key={index} className={`relative rounded-3xl overflow-hidden border transition-all duration-300 flex flex-col group ${service.popular ? 'border-[var(--deep-indigo)] shadow-2xl bg-white scale-105 z-10' : 'border-gray-100 shadow-lg bg-gray-50 hover:shadow-xl'}`}>
                            {service.image && (
                                <div className="relative h-48 w-full">
                                    <Image src={service.image} alt={service.title} fill className="object-cover transition-transform duration-500 group-hover:scale-110" />
                                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
                                </div>
                            )}

                            <div className="p-8 flex flex-col flex-grow">
                                {service.popular && (
                                    <div className="self-start bg-[var(--deep-indigo)] text-white px-4 py-1 rounded-full text-xs font-bold uppercase tracking-wide mb-4">
                                        Most Popular
                                    </div>
                                )}
                                <h2 className="text-2xl font-bold text-[var(--deep-indigo)] mb-4">{service.title}</h2>
                                <p className="text-gray-600 mb-8 leading-relaxed flex-grow">
                                    {service.description}
                                </p>

                                <ul className="space-y-3 mb-8">
                                    {service.features.map((feature, idx) => (
                                        <li key={idx} className="flex items-center text-gray-700 text-sm">
                                            <span className="w-5 h-5 bg-[var(--soft-lavender)]/20 rounded-full flex items-center justify-center text-[var(--deep-indigo)] mr-3 text-xs">✓</span>
                                            {feature}
                                        </li>
                                    ))}
                                </ul>

                                <Link href="/book-session" className="mt-auto">
                                    <Button variant={service.popular ? 'primary' : 'outline'} className="w-full">
                                        Get Started
                                    </Button>
                                </Link>
                            </div>
                        </div>
                    ))}
                </div>
            </Section>

            <Section background="gray" className="py-20">
                <div className="flex flex-col md:flex-row items-center gap-12">
                    <div className="md:w-1/2">
                        <h2 className="text-3xl font-bold text-[var(--deep-indigo)] mb-6 font-serif">How It Works</h2>
                        <div className="space-y-8">
                            {[
                                { step: "01", title: "Discovery Call", desc: "We start with a free 30-minute chat to get to know each other and see if we're a good fit." },
                                { step: "02", title: "Custom Plan", desc: "Based on your goals, I design a roadmap tailored specifically to your needs." },
                                { step: "03", title: "Transformation", desc: "We begin our sessions, working through obstacles and celebrating wins along the way." }
                            ].map((item) => (
                                <div key={item.step} className="flex gap-4">
                                    <span className="text-4xl font-bold text-[var(--soft-lavender)]/40 font-serif">{item.step}</span>
                                    <div>
                                        <h3 className="text-xl font-bold text-[var(--deep-indigo)]">{item.title}</h3>
                                        <p className="text-gray-600">{item.desc}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                    <div className="md:w-1/2 bg-[var(--deep-indigo)] p-8 rounded-3xl text-white relative overflow-hidden">
                        <div className="absolute top-0 right-0 w-64 h-64 bg-[var(--soft-lavender)] rounded-full blur-[80px] opacity-20 pointer-events-none"></div>
                        <h3 className="text-2xl font-bold mb-4 font-serif">Not sure which path is right for you?</h3>
                        <p className="mb-6 text-gray-200">
                            Let's discuss your situation and find the perfect match. I'm here to answer any questions you have.
                        </p>
                        <Link href="/contact">
                            <Button variant="secondary">Contact Me</Button>
                        </Link>
                    </div>
                </div>
            </Section>
        </>
    );
}
