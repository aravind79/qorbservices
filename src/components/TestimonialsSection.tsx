"use client";

import { Star, Quote, CheckCircle2, ShieldCheck } from "lucide-react";

const testimonials = [
    {
        id: 1,
        quote: "The onboard process was flawless. We migrated 5,000+ contacts in minutes, and the Facebook verification was instant. A genuine pleasure to work with.",
        author: "Rahul S.",
        role: "Marketing Director",
        company: "iGaming Industry",
        initial: "R",
        color: "blue"
    },
    {
        id: 2,
        quote: "Since using QORB's chatbot, our engagement has skyrocketed by 300%. Customers browse collections and buy directly in WhatsApp. Total game-changer.",
        author: "Shiva K.",
        role: "Founder",
        company: "GoldPrince Jewellery",
        initial: "S",
        color: "orange"
    },
    {
        id: 3,
        quote: "I set up an entire broadcast campaign in under an hour. The detailed analytics helped us optimize immediately. Best ROI tool we have.",
        author: "Sarah J.",
        role: "Editorial Lead",
        company: "CoinDesk Times",
        initial: "S",
        color: "purple"
    },
    {
        id: 4,
        quote: "QORB streamlined our entire lead management. What used to take days now runs on autopilot. The team loves it.",
        author: "Mike T.",
        role: "Growth Head",
        company: "Alumnx",
        initial: "M",
        color: "green"
    },
    {
        id: 5,
        quote: "It's made a real difference in closing sales. The automated follow-ups are a lifesaver. Genuinely happy with the results.",
        author: "Fiona L.",
        role: "CEO",
        company: "Soul Sensy",
        initial: "F",
        color: "pink"
    },
    {
        id: 6,
        quote: "Tracking customers and managing campaigns has never been this easy. The support team is also incredibly refreshing relative to other SaaS tools.",
        author: "Omar D.",
        role: "Ops Manager",
        company: "JustFence",
        initial: "O",
        color: "indigo"
    }
];

export function TestimonialsSection() {
    return (
        <section className="py-24 bg-slate-50 relative overflow-hidden">
            {/* Decorative Background Elements */}
            <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-gray-200 to-transparent"></div>
            <div className="absolute -top-[300px] left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-blue-100/40 rounded-full blur-[100px] pointer-events-none"></div>

            <div className="max-w-7xl mx-auto px-6 relative z-10">

                {/* Header */}
                <div className="text-center mb-20 space-y-6 max-w-3xl mx-auto">
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-yellow-50 text-yellow-700 text-xs font-bold uppercase tracking-wider mx-auto border border-yellow-100">
                        <Star className="w-3 h-3 fill-yellow-500 text-yellow-500" /> Trusted by Leaders
                    </div>

                    <h2 className="text-4xl md:text-5xl font-bold tracking-tight text-gray-900 leading-tight">
                        Loved by <span className="text-blue-600">286+ Businesses</span>
                    </h2>

                    <p className="text-gray-500 text-lg">
                        From startups to enterprises, teams rely on QORB to scale their WhatsApp growth.
                    </p>

                    {/* Social Proof Banner */}
                    <div className="flex flex-wrap items-center justify-center gap-6 pt-4">
                        <div className="flex items-center gap-2">
                            <div className="flex -space-x-1">
                                {[1, 2, 3, 4, 5].map((i) => (
                                    <Star key={i} className="w-5 h-5 text-yellow-400 fill-yellow-400 drop-shadow-sm" />
                                ))}
                            </div>
                            <span className="font-bold text-gray-900">4.9/5</span>
                            <span className="text-gray-400 text-sm">Average Rating</span>
                        </div>
                        <div className="hidden md:block w-px h-6 bg-gray-200"></div>
                        <div className="flex items-center gap-2 text-sm font-medium text-gray-600">
                            <ShieldCheck className="w-5 h-5 text-green-500" />
                            Official Meta Business Partner
                        </div>
                    </div>
                </div>

                {/* Grid */}
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {testimonials.map((t, i) => (
                        <div
                            key={t.id}
                            className="bg-white p-8 rounded-2xl shadow-[0_2px_12px_-4px_rgba(0,0,0,0.05)] border border-gray-100 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group flex flex-col h-full"
                        >
                            <div className="mb-6 relative">
                                <Quote className="w-8 h-8 text-blue-100 fill-blue-50 group-hover:text-blue-200 transition-colors" />
                            </div>

                            <p className="text-gray-600 leading-relaxed mb-8 flex-grow relative z-10">
                                "{t.quote}"
                            </p>

                            <div className="flex items-center gap-4 mt-auto pt-6 border-t border-gray-50">
                                <div className={`w-12 h-12 rounded-full bg-${t.color}-50 flex items-center justify-center text-${t.color}-600 font-bold text-lg border-2 border-white shadow-sm ring-1 ring-${t.color}-100`}>
                                    {t.initial}
                                </div>
                                <div>
                                    <div className="font-bold text-gray-900 flex items-center gap-2">
                                        {t.author}
                                        <CheckCircle2 className="w-3.5 h-3.5 text-blue-500" aria-label="Verified Customer" />
                                    </div>
                                    <div className="text-xs text-gray-500 font-medium">
                                        {t.role}, <span className="text-gray-400">{t.company}</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>


            </div>
        </section>
    );
}
