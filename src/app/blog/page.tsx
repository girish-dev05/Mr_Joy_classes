import { Section } from "@/components/Section";
import { Button } from "@/components/Button";
import Link from "next/link";

export default function BlogPage() {
    const posts = [
        {
            title: "5 Habits for a More Balanced Life",
            excerpt: "Discover the small daily changes that can lead to massive improvements in your work-life balance and overall happiness.",
            category: "Lifestyle",
            date: "Oct 12, 2023",
            image: "bg-orange-100"
        },
        {
            title: "Overcoming Imposter Syndrome at Work",
            excerpt: "Feel like a fraud? You're not alone. Here are practical strategies to own your success and build genuine confidence.",
            category: "Career",
            date: "Sep 28, 2023",
            image: "bg-blue-100"
        },
        {
            title: "The Power of Mindfulness in Leadership",
            excerpt: "How staying present can make you a more effective, empathetic, and decisive leader in high-pressure environments.",
            category: "Leadership",
            date: "Sep 15, 2023",
            image: "bg-green-100"
        },
        {
            title: "Setting Goals That Actually Stick",
            excerpt: "Stop setting New Year's resolutions that fade by February. Learn the SMART framework for achievable goal setting.",
            category: "Productivity",
            date: "Aug 30, 2023",
            image: "bg-purple-100"
        }
    ];

    return (
        <>
            <Section background="gray" className="py-20 text-center">
                <h1 className="text-4xl md:text-5xl font-bold text-[var(--deep-indigo)] mb-6 font-serif">
                    Insights & Inspiration
                </h1>
                <p className="text-xl text-gray-600 max-w-2xl mx-auto">
                    Articles, tips, and resources to help you grow.
                </p>
            </Section>

            <Section background="white">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-12 max-w-5xl mx-auto">
                    {posts.map((post, i) => (
                        <article key={i} className="flex flex-col group cursor-pointer">
                            <div className={`aspect-video w-full ${post.image} rounded-2xl mb-6 overflow-hidden relative`}>
                                <div className="absolute inset-0 bg-black/5 group-hover:bg-black/0 transition-colors"></div>
                                <div className="absolute top-4 left-4 bg-white px-3 py-1 text-xs font-bold uppercase tracking-wider text-[var(--deep-indigo)] rounded-md">
                                    {post.category}
                                </div>
                            </div>
                            <div className="flex-grow">
                                <div className="flex items-center text-sm text-gray-400 mb-3">
                                    <span>{post.date}</span>
                                </div>
                                <h2 className="text-2xl font-bold text-[var(--deep-indigo)] mb-3 group-hover:text-[var(--soft-lavender)] transition-colors">
                                    {post.title}
                                </h2>
                                <p className="text-gray-600 leading-relaxed mb-4">
                                    {post.excerpt}
                                </p>
                                <Link href={`/blog/post-${i}`} className="text-[var(--deep-indigo)] font-bold hover:underline inline-flex items-center">
                                    Read Article <span className="ml-2">→</span>
                                </Link>
                            </div>
                        </article>
                    ))}
                </div>

                <div className="mt-16 text-center">
                    <Button variant="outline">Load More Articles</Button>
                </div>
            </Section>
        </>
    );
}
