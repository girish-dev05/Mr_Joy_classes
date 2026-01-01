import { Button } from "@/components/Button";
import { Section } from "@/components/Section";
import Link from "next/link";
import Image from "next/image";

export default function AboutPage() {
    return (
        <>
            <Section background="gray" className="py-20">
                <div className="text-center max-w-4xl mx-auto">
                    <h1 className="text-4xl md:text-5xl font-bold text-[var(--deep-indigo)] mb-6 font-serif">
                        Meet the Coach
                    </h1>
                    <p className="text-xl text-gray-600 mb-8 leading-relaxed">
                        I am dedicated to helping you unlock your potential and lead a life of purpose, balance, and success.
                    </p>
                </div>
            </Section>

            <Section background="white">
                <div className="flex flex-col lg:flex-row items-center gap-16">
                    <div className="lg:w-1/2">
                        <div className="relative aspect-[3/4] w-full max-w-md mx-auto rounded-3xl overflow-hidden shadow-2xl">
                            <Image
                                src="/images/coach-portrait.png"
                                alt="Coach Portrait"
                                fill
                                className="object-cover"
                            />
                        </div>
                    </div>
                    <div className="lg:w-1/2">
                        <h2 className="text-3xl font-bold text-[var(--deep-indigo)] mb-6 font-serif">My Story</h2>
                        <div className="space-y-4 text-gray-600 leading-relaxed">
                            <p>
                                Hello! I'm [Coach Name], and my journey into coaching began over 10 years ago when I realized that true success isn't just about professional achievements—it's about improved well-being and finding deep fulfillment in what you do.
                            </p>
                            <p>
                                After years in the corporate world, I felt a calling to support others in navigating their own paths. I transitioned into professional coaching, earning certifications from top institutions and working with hundreds of clients to help them rewrite their stories.
                            </p>
                            <p>
                                My approach combines evidence-based strategies with intuitive guidance, ensuring that you not only reach your goals but also enjoy the journey towards them.
                            </p>
                        </div>

                        <div className="mt-8 grid grid-cols-2 gap-4">
                            <div className="bg-gray-50 p-4 rounded-xl border-l-4 border-[var(--soft-lavender)]">
                                <h4 className="font-bold text-[var(--deep-indigo)]">Mission</h4>
                                <p className="text-sm text-gray-500">To empower individuals to live authentically and fearlessly.</p>
                            </div>
                            <div className="bg-gray-50 p-4 rounded-xl border-l-4 border-[var(--soft-lavender)]">
                                <h4 className="font-bold text-[var(--deep-indigo)]">Vision</h4>
                                <p className="text-sm text-gray-500">A world where everyone has the tools to thrive.</p>
                            </div>
                        </div>
                    </div>
                </div>
            </Section>

            <Section background="gray">
                <div className="text-center mb-12">
                    <h2 className="text-3xl font-bold text-[var(--deep-indigo)] mb-4 font-serif">Credentials & Experience</h2>
                    <p className="text-gray-600">Qualified to guide you through your transformation.</p>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
                    {/* Credential Cards */}
                    {["ICF Accredited Coach", "Master in Psychology", "10+ Years Corporate Leadership"].map((cred, i) => (
                        <div key={i} className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex flex-col items-center text-center hover:shadow-md transition-shadow">
                            <div className="w-12 h-12 bg-[var(--soft-lavender)]/20 rounded-full flex items-center justify-center text-[var(--deep-indigo)] mb-4">
                                🏆
                            </div>
                            <h3 className="font-bold text-[var(--deep-indigo)] text-lg">{cred}</h3>
                        </div>
                    ))}
                </div>
            </Section>

            <Section background="brand" className="text-center">
                <h2 className="text-3xl font-bold mb-6 font-serif">Ready to write your next chapter?</h2>
                <Link href="/book-session">
                    <Button size="lg" className="bg-white text-[var(--deep-indigo)] hover:bg-gray-100">
                        Let's Talk
                    </Button>
                </Link>
            </Section>
        </>
    );
}
