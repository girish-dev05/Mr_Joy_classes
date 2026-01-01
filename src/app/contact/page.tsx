import { Section } from "@/components/Section";
import { Button } from "@/components/Button";

export default function ContactPage() {
    return (
        <>
            <Section background="dark" className="py-20 text-center">
                <h1 className="text-4xl md:text-5xl font-bold mb-6 font-serif text-white">
                    Get in Touch
                </h1>
                <p className="text-xl text-gray-300 max-w-2xl mx-auto">
                    Have questions? I'd love to hear from you. Send me a message and I'll respond as soon as possible.
                </p>
            </Section>

            <Section background="white">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 max-w-6xl mx-auto">
                    {/* Contact Info */}
                    <div>
                        <h2 className="text-3xl font-bold text-[var(--deep-indigo)] mb-8 font-serif">Contact Information</h2>
                        <div className="space-y-8">
                            <div className="flex items-start gap-4">
                                <div className="w-12 h-12 bg-[var(--soft-lavender)]/10 rounded-full flex items-center justify-center text-2xl">
                                    📍
                                </div>
                                <div>
                                    <h4 className="font-bold text-[var(--deep-indigo)] mb-1">Office Location</h4>
                                    <p className="text-gray-600">123 Coaching Blvd, Suite 101<br />San Francisco, CA 94103</p>
                                </div>
                            </div>

                            <div className="flex items-start gap-4">
                                <div className="w-12 h-12 bg-[var(--soft-lavender)]/10 rounded-full flex items-center justify-center text-2xl">
                                    📧
                                </div>
                                <div>
                                    <h4 className="font-bold text-[var(--deep-indigo)] mb-1">Email</h4>
                                    <p className="text-gray-600">hello@joycoaching.com</p>
                                    <p className="text-gray-500 text-sm mt-1">Response time: 24 hours</p>
                                </div>
                            </div>

                            <div className="flex items-start gap-4">
                                <div className="w-12 h-12 bg-[var(--soft-lavender)]/10 rounded-full flex items-center justify-center text-2xl">
                                    📱
                                </div>
                                <div>
                                    <h4 className="font-bold text-[var(--deep-indigo)] mb-1">Phone</h4>
                                    <p className="text-gray-600">+1 (555) 123-4567</p>
                                    <p className="text-gray-500 text-sm mt-1">Mon-Fri, 9am - 5pm EST</p>
                                </div>
                            </div>
                        </div>

                        <div className="mt-12 p-8 bg-gray-50 rounded-2xl border border-gray-100">
                            <h4 className="font-bold text-[var(--deep-indigo)] mb-4">Frequently Asked Questions</h4>
                            <div className="space-y-4">
                                <details className="cursor-pointer group">
                                    <summary className="font-medium text-gray-700 list-none flex justify-between items-center">
                                        Do you offer free consultations?
                                        <span className="text-[var(--soft-lavender)] group-open:rotate-180 transition-transform">▼</span>
                                    </summary>
                                    <p className="text-gray-500 mt-2 text-sm">Yes! I offer a complimentary 30-minute discovery call for new clients to see if we're a good fit.</p>
                                </details>
                                <details className="cursor-pointer group">
                                    <summary className="font-medium text-gray-700 list-none flex justify-between items-center">
                                        Are sessions confidential?
                                        <span className="text-[var(--soft-lavender)] group-open:rotate-180 transition-transform">▼</span>
                                    </summary>
                                    <p className="text-gray-500 mt-2 text-sm">Absolutely. What happens in our sessions stays 100% confidential, adhering to ICF ethical standards.</p>
                                </details>
                            </div>
                        </div>
                    </div>

                    {/* Contact Form */}
                    <div className="bg-white p-8 md:p-10 rounded-3xl shadow-xl border border-gray-100">
                        <form className="space-y-6">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div>
                                    <label htmlFor="firstName" className="block text-sm font-medium text-gray-700 mb-2">First Name</label>
                                    <input type="text" id="firstName" className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-[var(--deep-indigo)] focus:border-transparent outline-none transition-all" placeholder="Jane" />
                                </div>
                                <div>
                                    <label htmlFor="lastName" className="block text-sm font-medium text-gray-700 mb-2">Last Name</label>
                                    <input type="text" id="lastName" className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-[var(--deep-indigo)] focus:border-transparent outline-none transition-all" placeholder="Doe" />
                                </div>
                            </div>

                            <div>
                                <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">Email Address</label>
                                <input type="email" id="email" className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-[var(--deep-indigo)] focus:border-transparent outline-none transition-all" placeholder="jane@example.com" />
                            </div>

                            <div>
                                <label htmlFor="subject" className="block text-sm font-medium text-gray-700 mb-2">Subject</label>
                                <select id="subject" className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-[var(--deep-indigo)] focus:border-transparent outline-none transition-all">
                                    <option>General Inquiry</option>
                                    <option>One-on-One Coaching</option>
                                    <option>Group Coaching</option>
                                    <option>Speaking Engagement</option>
                                </select>
                            </div>

                            <div>
                                <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-2">Message</label>
                                <textarea id="message" rows={4} className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-[var(--deep-indigo)] focus:border-transparent outline-none transition-all" placeholder="How can I help you?"></textarea>
                            </div>

                            <Button className="w-full text-lg">Send Message</Button>
                        </form>
                    </div>
                </div>
            </Section>

            {/* Map Section */}
            <Section background="gray" className="p-0">
                <div className="w-full h-96 relative grayscale hover:grayscale-0 transition-all duration-500">
                    <iframe
                        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3153.063684829633!2d-122.4194154846819!3d37.77492927975919!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x8085809c6c8f4459%3A0xb10ed6d9b5050fa5!2sTwitter+HQ!5e0!3m2!1sen!2sus!4v1532029961318"
                        width="100%"
                        height="100%"
                        style={{ border: 0 }}
                        allowFullScreen
                        loading="lazy"
                        title="Office Location"
                    ></iframe>
                    <div className="absolute inset-0 bg-[var(--deep-indigo)]/10 pointer-events-none"></div>
                </div>
            </Section>
        </>
    );
}
