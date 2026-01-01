import { Section } from "@/components/Section";
import { Button } from "@/components/Button";

export default function BookSessionPage() {
    return (
        <>
            <Section background="white" className="py-20">
                <div className="max-w-3xl mx-auto text-center mb-12">
                    <h1 className="text-4xl md:text-5xl font-bold text-[var(--deep-indigo)] mb-6 font-serif">
                        Schedule Your Session
                    </h1>
                    <p className="text-xl text-gray-600">
                        Take the first step towards your transformation. Select a time that works for you below.
                    </p>
                </div>

                <div className="max-w-5xl mx-auto bg-white rounded-2xl shadow-2xl overflow-hidden border border-gray-100 min-h-[600px] flex flex-col md:flex-row">
                    {/* Sidebar info */}
                    <div className="md:w-1/3 bg-[var(--deep-indigo)] p-8 text-white relative overflow-hidden">
                        <div className="absolute top-0 right-0 w-full h-full bg-[linear-gradient(45deg,rgba(255,255,255,0.05)_25%,transparent_25%,transparent_50%,rgba(255,255,255,0.05)_50%,rgba(255,255,255,0.05)_75%,transparent_75%,transparent)] bg-[length:20px_20px]"></div>

                        <div className="relative z-10">
                            <div className="mb-8">
                                {/* Avatar */}
                                <div className="w-16 h-16 bg-white/20 rounded-full mb-4 flex items-center justify-center">
                                    👤
                                </div>
                                <h3 className="font-bold text-lg mb-1">Discovery Call</h3>
                                <p className="text-white/60 text-sm">with Joy Coaching</p>
                            </div>

                            <div className="space-y-4 mb-12">
                                <div className="flex items-center gap-3">
                                    <span className="w-5 h-5 flex items-center justify-center">⏱</span>
                                    <span className="text-sm font-medium">30 min</span>
                                </div>
                                <div className="flex items-center gap-3">
                                    <span className="w-5 h-5 flex items-center justify-center">📹</span>
                                    <span className="text-sm font-medium">Web Conferencing Details provided upon confirmation.</span>
                                </div>
                            </div>

                            <p className="text-sm text-white/80 leading-relaxed">
                                In this free discovery call, we will discuss your current situation, your goals, and see if we are a good match to work together.
                            </p>
                        </div>
                    </div>

                    {/* Calendar Mockup */}
                    <div className="md:w-2/3 p-8">
                        <h3 className="text-lg font-bold text-[var(--deep-indigo)] mb-6">Select a Date & Time</h3>

                        {/* Month/Nav Mockup */}
                        <div className="flex items-center justify-between mb-6">
                            <button className="text-gray-400 hover:text-[var(--deep-indigo)]">&lt;</button>
                            <span className="font-medium text-gray-900">December 2025</span>
                            <button className="text-gray-400 hover:text-[var(--deep-indigo)]">&gt;</button>
                        </div>

                        {/* Days Grid Mockup */}
                        <div className="grid grid-cols-7 gap-2 mb-8 text-center text-sm">
                            {["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"].map(d => <div key={d} className="text-gray-400 text-xs font-medium uppercase">{d}</div>)}
                            {/* Empty slots for starts on different day */}
                            {Array.from({ length: 4 }).map((_, i) => <div key={`empty-${i}`}></div>)}
                            {/* Days */}
                            {Array.from({ length: 31 }).map((_, i) => (
                                <button key={i} className={`h-10 w-10 mx-auto rounded-full flex items-center justify-center transition-colors ${i === 15 ? 'bg-[var(--deep-indigo)] text-white' : 'hover:bg-[var(--soft-lavender)]/20 text-gray-700'}`}>
                                    {i + 1}
                                </button>
                            ))}
                        </div>

                        {/* Time Slots Mockup */}
                        <div className="mb-8">
                            <h4 className="text-sm font-medium text-gray-500 mb-4">Available Times for Dec 16</h4>
                            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                                {["09:00 AM", "10:00 AM", "01:00 PM", "02:30 PM", "04:00 PM"].map(time => (
                                    <button key={time} className="border border-[var(--deep-indigo)] text-[var(--deep-indigo)] py-2 rounded-lg font-medium hover:bg-[var(--deep-indigo)] hover:text-white transition-colors">
                                        {time}
                                    </button>
                                ))}
                            </div>
                        </div>

                        {/* Confirm Mockup */}
                        <div className="border-t border-gray-100 pt-6">
                            <p className="text-xs text-gray-400 text-center">Powered by Calendly (Mockup)</p>
                        </div>
                    </div>
                </div>
            </Section>
        </>
    );
}
