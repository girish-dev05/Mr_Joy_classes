"use client";

import { useState } from "react";
import { Button } from "@/components/Button";
import { Section } from "@/components/Section";

// Mock Data Generator
const classes = Array.from({ length: 12 }, (_, i) => i + 1);
const subjects = ["Mathematics", "Science", "English", "History", "Physics", "Chemistry"];

const generateResources = (classNum: number) => {
    return subjects.map((sub, idx) => ({
        id: `${classNum}-${idx}`,
        title: `${sub} - Class ${classNum}`,
        type: idx % 2 === 0 ? "Book" : "Notes",
        size: "2.4 MB",
        author: "Mr. Joy Faculty",
    }));
};

export default function LibraryPage() {
    const [isLoggedIn, setIsLoggedIn] = useState(false);
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [selectedClass, setSelectedClass] = useState(10); // Default to Class 10
    const [activeTab, setActiveTab] = useState<"All" | "Book" | "Notes">("All");

    const handleLogin = (e: React.FormEvent) => {
        e.preventDefault();
        if (username === "user" && password === "user") {
            setIsLoggedIn(true);
        } else {
            alert("Invalid credentials! Please use username: 'user' and password: 'user'");
        }
    };

    const currentResources = generateResources(selectedClass).filter(
        (res) => activeTab === "All" || res.type === activeTab
    );

    if (!isLoggedIn) {
        return (
            <div className="min-h-screen bg-gray-50 flex items-center justify-center py-20 px-4">
                <div className="bg-white p-8 md:p-12 rounded-3xl shadow-2xl max-w-md w-full animate-fade-in-up border border-white/50 backdrop-blur-xl">
                    <div className="text-center mb-10">
                        <h1 className="text-3xl font-bold text-[var(--deep-indigo)] font-serif mb-2">Student Library</h1>
                        <p className="text-gray-500">Access premium study materials & notes.</p>
                        <p className="text-sm text-[var(--soft-lavender)] mt-2 bg-[var(--soft-lavender)]/10 py-1 px-3 rounded-full inline-block">
                            Demo Access: user / user
                        </p>
                    </div>

                    <form onSubmit={handleLogin} className="space-y-6">
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">Username / Student ID</label>
                            <input
                                type="text"
                                className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-[var(--deep-indigo)] focus:ring-2 focus:ring-[var(--deep-indigo)]/20 outline-none transition-all"
                                placeholder="Enter username"
                                value={username}
                                onChange={(e) => setUsername(e.target.value)}
                                required
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">Password</label>
                            <input
                                type="password"
                                className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-[var(--deep-indigo)] focus:ring-2 focus:ring-[var(--deep-indigo)]/20 outline-none transition-all"
                                placeholder="Enter password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                required
                            />
                        </div>
                        <Button className="w-full py-3 text-lg" variant="primary">Access Library</Button>
                    </form>
                    <div className="mt-6 text-center text-sm text-gray-400">
                        Contact administration if you forgot your credentials.
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gray-50 pt-20">

            {/* Header */}
            <div className="bg-[var(--deep-indigo)] text-white py-12 px-4 shadow-lg relative overflow-hidden">
                <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full blur-3xl -mr-16 -mt-16 pointer-events-none"></div>
                <div className="container mx-auto max-w-7xl flex flex-col md:flex-row justify-between items-center gap-6 relative z-10">
                    <div>
                        <h1 className="text-3xl md:text-4xl font-bold font-serif mb-2">Digital Library</h1>
                        <p className="text-[var(--soft-lavender)]">Welcome back, {username}</p>
                    </div>
                    <Button
                        variant="white"
                        size="sm"
                        onClick={() => setIsLoggedIn(false)}
                        className="hover:bg-red-50 hover:text-red-600 border-none px-6"
                    >
                        Log Out
                    </Button>
                </div>
            </div>

            <div className="container mx-auto max-w-7xl px-4 py-8 flex flex-col lg:flex-row gap-8">

                {/* Sidebar - Class Selection */}
                <div className="lg:w-64 flex-shrink-0">
                    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 sticky top-24">
                        <h3 className="font-bold text-[var(--deep-indigo)] mb-4 px-2">Select Class</h3>
                        <div className="grid grid-cols-3 sm:grid-cols-4 lg:grid-cols-1 gap-2">
                            {classes.map(cls => (
                                <button
                                    key={cls}
                                    onClick={() => setSelectedClass(cls)}
                                    className={`px-4 py-2 rounded-lg text-center lg:text-left text-sm font-medium transition-all ${selectedClass === cls
                                        ? "bg-[var(--deep-indigo)] text-white shadow-md"
                                        : "bg-gray-50 text-gray-600 hover:bg-[var(--soft-lavender)]/10 hover:text-[var(--deep-indigo)]"
                                        }`}
                                >
                                    Class {cls}
                                </button>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Main Content */}
                <div className="flex-grow">
                    {/* Filters */}
                    <div className="flex items-center gap-2 sm:gap-4 mb-8 bg-white p-2 rounded-xl border border-gray-100 w-full sm:w-fit shadow-sm overflow-x-auto">
                        {(["All", "Book", "Notes"] as const).map((tab) => (
                            <button
                                key={tab}
                                onClick={() => setActiveTab(tab)}
                                className={`flex-1 sm:flex-none px-4 sm:px-6 py-2 rounded-lg text-sm font-bold transition-all whitespace-nowrap ${activeTab === tab
                                    ? "bg-[var(--soft-lavender)] text-white shadow-sm"
                                    : "text-gray-500 hover:bg-gray-50"
                                    }`}
                            >
                                {tab}
                            </button>
                        ))}
                    </div>

                    {/* Grid */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
                        {currentResources.map((res, idx) => (
                            <div
                                key={res.id}
                                className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100 hover:shadow-xl hover:border-[var(--soft-lavender)]/30 transition-all duration-300 group flex flex-col"
                                style={{ animation: `fadeInUp 0.5s ease-out forwards ${idx * 0.1}s`, opacity: 0 }}
                            >
                                <div className="flex items-start justify-between mb-4">
                                    <div className={`w-12 h-12 rounded-xl flex items-center justify-center text-xl font-bold shadow-inner ${res.type === "Book" ? "bg-amber-50 text-amber-600" : "bg-emerald-50 text-emerald-600"
                                        }`}>
                                        {res.type === "Book" ? "📚" : "📝"}
                                    </div>
                                    <span className="text-xs font-semibold text-gray-400 bg-gray-50 px-2 py-1 rounded-md border border-gray-100">{res.type}</span>
                                </div>

                                <h3 className="font-bold text-[var(--deep-indigo)] text-lg mb-2 group-hover:text-[var(--soft-lavender)] transition-colors line-clamp-1" title={res.title}>{res.title}</h3>
                                <p className="text-sm text-gray-500 mb-6 flex items-center gap-2">
                                    <span>👤 {res.author}</span>
                                    <span>•</span>
                                    <span>💾 {res.size}</span>
                                </p>

                                <div className="mt-auto flex flex-col sm:flex-row gap-3">
                                    <Button size="sm" variant="outline" className="flex-1 w-full justify-center">Preview</Button>
                                    <Button size="sm" variant="primary" className="flex-1 w-full justify-center">Download</Button>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

            </div>

            <style jsx global>{`
        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fade-in-up {
            animation: fadeInUp 0.5s ease-out forwards;
        }
      `}</style>

        </div>
    );
}
