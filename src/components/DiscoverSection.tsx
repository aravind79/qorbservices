"use client";

import { useState } from "react";
import Image from "next/image";
import { ArrowRight, CheckCircle2, MessageSquare, Workflow } from "lucide-react";

export function DiscoverSection() {
    const [activeTab, setActiveTab] = useState(0);

    const tabs = [
        {
            id: 0,
            title: "One Number. Multiple Agents.",
            description: "Your whole team logs into one WhatsApp number. Assign chats, track responses, and never miss a lead.",
            icon: <MessageSquare className="w-5 h-5" />,
            image: "/assets/dashboard-one-number.png",
            alt: "Fintech Dashboard showing earning reports and agents"
        },
        {
            id: 1,
            title: "Organized Conversations",
            description: "Sort chats by tags, status, or assignee. Keep your inbox zero and your customers happy.",
            icon: <CheckCircle2 className="w-5 h-5" />,
            image: "/assets/phone-catalog-organized.png",
            alt: "Organized sales chat conversations"
        },
        {
            id: 2,
            title: "Automatic Agent Assigning",
            description: "Automatically assign users to the right department or agent instantly.",
            icon: <Workflow className="w-5 h-5" />,
            image: "/assets/bot-flows-routing.png",
            alt: "Automated bot flow routing builder"
        }
    ];

    return (
        <section className="py-24 bg-white relative overflow-hidden">
            {/* Background Blob */}
            <div className="absolute top-1/2 left-0 w-96 h-96 bg-blue-50 rounded-full blur-3xl -z-10 -translate-x-1/2 -translate-y-1/2 opacity-50"></div>

            <div className="max-w-7xl mx-auto px-6">
                <div className="text-center mb-16 space-y-4">
                    <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-gray-900">
                        Discover What Makes <span className="text-blue-600">QORB</span> Different
                    </h2>
                    <p className="text-gray-500 max-w-2xl mx-auto">
                        Powerful features, zero complexity. Built for real businesses.
                    </p>
                </div>

                <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
                    {/* Left: Interactive Tabs */}
                    <div className="space-y-4">
                        {tabs.map((tab) => (
                            <div
                                key={tab.id}
                                onClick={() => setActiveTab(tab.id)}
                                className={`
                                    group cursor-pointer rounded-2xl p-6 transition-all duration-300 border-2
                                    ${activeTab === tab.id
                                        ? 'bg-blue-50/50 border-blue-600 shadow-sm'
                                        : 'bg-white border-transparent hover:bg-gray-50 hover:border-gray-100'}
                                `}
                            >
                                <div className="flex items-start gap-4">
                                    <div className={`
                                        w-12 h-12 rounded-xl flex items-center justify-center shrink-0 transition-colors duration-300
                                        ${activeTab === tab.id ? 'bg-blue-600 text-white' : 'bg-gray-100 text-gray-500 group-hover:bg-white group-hover:text-blue-600'}
                                    `}>
                                        {tab.icon}
                                    </div>
                                    <div className="space-y-2">
                                        <h3 className={`text-xl font-bold transition-colors ${activeTab === tab.id ? 'text-gray-900' : 'text-gray-500 group-hover:text-gray-900'}`}>
                                            {tab.title}
                                        </h3>
                                        <p className={`text-sm leading-relaxed transition-colors ${activeTab === tab.id ? 'text-gray-600' : 'text-gray-400'}`}>
                                            {tab.description}
                                        </p>

                                        <div className={`
                                            flex items-center gap-2 text-sm font-bold text-blue-600 mt-2 overflow-hidden transition-all duration-300
                                            ${activeTab === tab.id ? 'max-h-10 opacity-100' : 'max-h-0 opacity-0'}
                                        `}>
                                            Learn More <ArrowRight className="w-4 h-4" />
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* Right: Dynamic Image Content */}
                    <div className="relative h-[500px] w-full bg-gray-50 rounded-[40px] p-8 border border-gray-100 shadow-inner flex items-center justify-center overflow-hidden">
                        {tabs.map((tab) => (
                            <div
                                key={tab.id}
                                className={`
                                    absolute inset-0 p-8 flex items-center justify-center transition-all duration-500 transform
                                    ${activeTab === tab.id
                                        ? 'opacity-100 translate-y-0 scale-100'
                                        : 'opacity-0 translate-y-8 scale-95 pointer-events-none'}
                                `}
                            >
                                <div className="relative w-full h-full rounded-2xl overflow-hidden shadow-2xl border border-gray-100 bg-white">
                                    <Image
                                        src={tab.image}
                                        alt={tab.alt}
                                        fill
                                        className="object-contain p-4"
                                        priority={tab.id === 0}
                                    />
                                    {/* Overlay: hide SkaleBot header on the right phone mockup */}
                                    {tab.id === 1 && (
                                        <div
                                            style={{
                                                position: "absolute",
                                                top: "10%",
                                                left: "60%",
                                                right: "2%",
                                                height: "7%",
                                                background: "linear-gradient(135deg,#0d4f3c,#075e54)",
                                                borderRadius: "4px",
                                                display: "flex",
                                                alignItems: "center",
                                                padding: "0 8px",
                                                gap: "6px",
                                                zIndex: 10,
                                            }}
                                        >
                                            <div style={{ width: 22, height: 22, borderRadius: "50%", background: "#25D366", display: "flex", alignItems: "center", justifyContent: "center", color: "white", fontWeight: "900", fontSize: 11, flexShrink: 0 }}>Q</div>
                                            <div>
                                                <div style={{ color: "white", fontWeight: 700, fontSize: 11, lineHeight: 1 }}>QORB Assistant</div>
                                                <div style={{ color: "#86efac", fontSize: 9, marginTop: 2 }}>● online</div>
                                            </div>
                                        </div>
                                    )}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
