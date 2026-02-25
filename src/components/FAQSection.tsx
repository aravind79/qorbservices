"use client";

import { useState } from "react";
import { Plus, Minus } from "lucide-react";

const faqs = [
    { q: "Do I need a new phone number?", a: "No. You can use your existing business number or a new one. We'll guide you through connecting it to the Official WhatsApp Business API smoothly." },
    { q: "Will my account get banned for broadcasting?", a: "No. Because QORB uses the Official WhatsApp Business API, all broadcasts follow Meta's compliance policies — keeping your account safe and in good standing." },
    { q: "Can I integrate this with my existing CRM?", a: "Yes. QORB integrates natively with HubSpot, Zoho, Salesforce, and Shopify, plus 2,000+ apps via Zapier. Your leads sync automatically." },
    { q: "Can I use QORB on multiple devices?", a: "Yes. Our platform supports multi-agent access, so your entire team can manage chats from any device, anywhere." },
    { q: "How many contacts can I import?", a: "Unlimited. Upload your entire contact database via CSV or spreadsheet, organize into segments, and start broadcasting immediately." },
    { q: "How does the 24-hour messaging window work?", a: "When a customer messages you, a free 24-hour reply window opens. Outside this window, you can send messages using Meta-approved templates (charged at Meta's standard rates)." },
    { q: "Is there a limit on the number of products in my catalogue?", a: "No. QORB places no limits on your product catalogue size. Add as many products as your business needs — and scale without constraints." },
];

export function FAQSection() {
    const [openIndex, setOpenIndex] = useState<number | null>(0);

    const toggle = (i: number) => setOpenIndex(openIndex === i ? null : i);

    return (
        <section className="py-24 bg-white">
            <div className="max-w-3xl mx-auto px-6">
                {/* Header */}
                <div className="text-center mb-16 space-y-4">
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 text-blue-600 text-xs font-bold uppercase tracking-wider">
                        Got Questions?
                    </div>
                    <h2 className="text-4xl md:text-5xl font-bold tracking-tight text-gray-900">
                        Frequently Asked <span className="text-blue-600">Questions</span>
                    </h2>
                    <p className="text-gray-500 text-lg">
                        Everything you need to know about QORB.
                    </p>
                </div>

                {/* Accordion */}
                <div className="space-y-3">
                    {faqs.map((item, i) => {
                        const isOpen = openIndex === i;
                        return (
                            <div
                                key={i}
                                className={`rounded-2xl border transition-all duration-300 overflow-hidden ${isOpen
                                    ? "border-blue-200 shadow-md shadow-blue-50 bg-white"
                                    : "border-gray-100 bg-gray-50 hover:border-gray-200 hover:bg-white"
                                    }`}
                            >
                                <button
                                    onClick={() => toggle(i)}
                                    className="w-full flex items-center justify-between p-6 text-left gap-4 group"
                                    aria-expanded={isOpen}
                                >
                                    <span className={`font-semibold text-base transition-colors ${isOpen ? "text-blue-600" : "text-gray-900 group-hover:text-gray-700"}`}>
                                        {item.q}
                                    </span>
                                    <span className={`shrink-0 w-7 h-7 rounded-full flex items-center justify-center transition-all duration-300 ${isOpen ? "bg-blue-600 text-white rotate-0" : "bg-gray-100 text-gray-500 group-hover:bg-blue-50 group-hover:text-blue-500"
                                        }`}>
                                        {isOpen ? <Minus className="w-3.5 h-3.5" /> : <Plus className="w-3.5 h-3.5" />}
                                    </span>
                                </button>

                                <div
                                    className={`transition-all duration-300 ease-in-out ${isOpen ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
                                        } overflow-hidden`}
                                >
                                    <p className="text-gray-500 text-sm leading-relaxed px-6 pb-6">
                                        {item.a}
                                    </p>
                                </div>
                            </div>
                        );
                    })}
                </div>

                <div className="mt-12 text-center">
                    <p className="text-gray-400 text-sm">
                        Still have questions?{" "}
                        <a href="#" className="text-blue-600 font-semibold hover:underline">
                            Chat with us on WhatsApp →
                        </a>
                    </p>
                </div>
            </div>
        </section>
    );
}
