
import { Button } from "@/components/ui/Button";
import { Section } from "@/components/ui/Section";
import { Badge } from "@/components/ui/Badge";

import { Card } from "@/components/ui/Card";
import { ArrowRight, CheckCircle2, ChevronDown, Inbox, Menu, MessageCircle, Play, Shield, Zap, BarChart3, Send, Users, ShieldCheck, Filter, Plus, Mail, Share2, Sliders, Star, Award, Twitter, Linkedin, Github, Slack, Lock, Key, Activity, Headphones, RefreshCw, Megaphone, GraduationCap, ShoppingCart, Plane, Building2, Quote, Target, Heart, TrendingUp } from "lucide-react";
import { DiscoverSection } from "@/components/DiscoverSection";
import { AnalyticsSection } from "@/components/AnalyticsSection";
import { TestimonialsSection } from "@/components/TestimonialsSection";
import { FAQSection } from "@/components/FAQSection";

export default function Home() {
    return (
        <main className="flex min-h-screen flex-col font-sans relative overflow-x-hidden selection:bg-purple-100 selection:text-purple-900">

            {/* Navbar - Volt Style */}
            <nav className="sticky top-0 w-full z-50 bg-white border-b border-gray-100">
                <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
                    <a href="/" className="flex items-center">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img src="/logo.png" alt="QORB Services" className="h-20 w-auto" />
                    </a>
                    <div className="hidden md:flex items-center gap-8 text-[15px] font-medium text-gray-700">
                        <a href="#" className="hover:text-black transition-colors">Home</a>
                        <div className="flex items-center gap-1 cursor-pointer hover:text-black transition-colors group relative">
                            Features <ChevronDown className="w-4 h-4" />
                        </div>
                        <a href="#" className="hover:text-black transition-colors">Use Cases</a>
                        <a href="#" className="hover:text-black transition-colors">Pricing</a>
                        <a href="#" className="hover:text-black transition-colors">Integrations</a>
                        <a href="#" className="hover:text-black transition-colors">Contact</a>
                    </div>
                    <div className="flex items-center gap-6">
                        <Button className="rounded-lg px-6 bg-blue-600 hover:bg-blue-700 text-white font-medium text-sm h-10 shadow-lg shadow-blue-600/20">
                            Get Started
                        </Button>
                    </div>
                </div>
            </nav>

            {/* Hero Section Container */}
            <div className="p-4 md:p-6 pb-0 bg-white">
                <div className="bg-white rounded-[40px] pt-20 md:pt-32 pb-20 relative overflow-hidden text-center max-w-[1400px] mx-auto border border-blue-50 shadow-sm">
                    {/* Background Gradients */}
                    <div className="absolute top-0 left-0 w-full h-full overflow-hidden z-0 pointer-events-none">
                        <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-blue-100/60 rounded-full blur-[120px]" />
                        <div className="absolute top-[-10%] right-[-10%] w-[50%] h-[50%] bg-blue-50/80 rounded-full blur-[120px]" />
                        <div className="absolute bottom-[-20%] left-[20%] w-[60%] h-[50%] bg-blue-50/50 rounded-full blur-[100px]" />
                    </div>

                    {/* Hero Text */}
                    <div className="relative z-10 max-w-4xl mx-auto px-4 mb-1">
                        {/* Trust Indicator */}
                        <div className="flex justify-center mb-8">
                            <div className="inline-flex items-center gap-3 bg-white px-4 py-2 rounded-full border border-gray-100 shadow-sm transition-all hover:shadow-md cursor-default">
                                <div className="flex items-center gap-1">
                                    <div className="w-5 h-5 flex items-center justify-center bg-[#00b67a] rounded-[2px]">
                                        <Star className="w-3 h-3 fill-white text-white" />
                                    </div>
                                    <span className="font-bold text-gray-900 text-sm">Trustpilot</span>
                                </div>
                                <span className="text-gray-600 font-medium text-sm">
                                    4.6 out of 5 ⭐ | 286+ Businesses Served
                                </span>
                            </div>
                        </div>

                        <h1 className="text-5xl md:text-7xl font-bold tracking-tight text-[#1F2937] mb-4 leading-[1.1]">
                            Stop Losing Customers <br />
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 via-blue-500 to-cyan-400">
                                to Slow Responses
                            </span>
                        </h1>
                        <p className="text-lg text-gray-500 leading-relaxed max-w-2xl mx-auto mb-8 font-medium">
                            Every unanswered WhatsApp message is a lost sale. QORB replies instantly, qualifies leads automatically, and closes deals — <strong className="text-gray-700">while you sleep.</strong><br className="hidden md:block" />
                            Built on the Official WhatsApp Business API.
                        </p>
                        <div className="flex flex-col items-center">
                            <div className="flex flex-col sm:flex-row gap-4 justify-center">
                                <Button size="lg" className="rounded-xl px-8 bg-blue-600 hover:bg-blue-700 text-white font-semibold h-12 text-base shadow-xl shadow-blue-600/20">
                                    Get Started
                                </Button>
                                <Button variant="outline" size="lg" className="rounded-xl px-8 bg-white hover:bg-gray-50 text-gray-900 border border-gray-200 shadow-sm font-semibold h-12 text-base">
                                    Book Demo
                                </Button>
                            </div>

                        </div>

                        {/* Stats Row */}
                        <div className="mt-12 max-w-4xl mx-auto bg-white/60 backdrop-blur-sm border border-white/50 rounded-2xl p-6 grid grid-cols-3 gap-8 shadow-sm">
                            <div>
                                <div className="text-2xl md:text-3xl font-bold text-gray-900">286+</div>
                                <div className="text-xs md:text-sm text-gray-500 font-medium mt-1">Active Clients</div>
                            </div>
                            <div className="border-l border-gray-200 pl-8">
                                <div className="text-2xl md:text-3xl font-bold text-gray-900">50k+</div>
                                <div className="text-xs md:text-sm text-gray-500 font-medium mt-1">Broadcasts Sent</div>
                            </div>
                            <div className="border-l border-gray-200 pl-8">
                                <div className="text-2xl md:text-3xl font-bold text-gray-900">98%</div>
                                <div className="text-xs md:text-sm text-gray-500 font-medium mt-1">Average Open Rate</div>
                            </div>
                        </div>
                    </div>

                    {/* Dashboard Image */}
                    <div className="relative z-10 max-w-5xl mx-auto px-4 mt-0">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                            src="/hero-dashboard.png"
                            alt="Platform Dashboard"
                            className="w-full h-auto drop-shadow-2xl"
                        />
                    </div>

                </div>
            </div>


            {/* Marquee: Brand Logos */}
            <section className="py-16 bg-white border-y border-gray-100 overflow-hidden">
                <div className="max-w-4xl mx-auto px-6 text-center mb-12">
                    <h2 className="text-2xl md:text-3xl font-bold text-gray-800 tracking-tight">
                        Brands Growing Through Our <span className="text-blue-600">WhatsApp Automation</span>
                    </h2>
                </div>
                <div className="relative flex overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]">
                    <div className="flex gap-16 animate-[marquee_30s_linear_infinite] whitespace-nowrap items-center">
                        {[
                            { src: "/logos/brand1.png", alt: "Origo", dark: false },
                            { src: "/logos/brand2.jpg", alt: "Herbal Brand", dark: false },
                            { src: "/logos/brand3.png", alt: "zaasho. shop", dark: false },
                            { src: "/logos/brand4.png", alt: "JewelsMuse", dark: false },
                            { src: "/logos/brand5.png", alt: "MJ", dark: true },
                            { src: "/logos/brand6.jpg", alt: "MyFlavFoods", dark: false },
                            { src: "/logos/brand7.png", alt: "Brand", dark: false },
                            { src: "/logos/pureroots.svg", alt: "Pure Roots", dark: false },
                            { src: "/logos/tecvibe.svg", alt: "TecVibe", dark: false },
                            { src: "/logos/urbancraft.svg", alt: "UrbanCraft", dark: false },
                            /* duplicate for seamless loop */
                            { src: "/logos/brand1.png", alt: "Origo", dark: false },
                            { src: "/logos/brand2.jpg", alt: "Herbal Brand", dark: false },
                            { src: "/logos/brand3.png", alt: "zaasho. shop", dark: false },
                            { src: "/logos/brand4.png", alt: "JewelsMuse", dark: false },
                            { src: "/logos/brand5.png", alt: "MJ", dark: true },
                            { src: "/logos/brand6.jpg", alt: "MyFlavFoods", dark: false },
                            { src: "/logos/brand7.png", alt: "Brand", dark: false },
                            { src: "/logos/pureroots.svg", alt: "Pure Roots", dark: false },
                            { src: "/logos/tecvibe.svg", alt: "TecVibe", dark: false },
                            { src: "/logos/urbancraft.svg", alt: "UrbanCraft", dark: false },
                        ].map((brand, i) => (
                            <div
                                key={i}
                                className={`shrink-0 flex items-center justify-center h-16 px-4 ${brand.dark ? "bg-gray-900 rounded-xl px-5" : ""}`}
                            >
                                {/* eslint-disable-next-line @next/next/no-img-element */}
                                <img
                                    src={brand.src}
                                    alt={brand.alt}
                                    className="h-14 w-auto object-contain grayscale opacity-60 hover:grayscale-0 hover:opacity-100 transition-all duration-300"
                                />
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Section 2: 4-Column Features */}
            <Section className="py-24 bg-white">
                <div className="max-w-7xl mx-auto px-6">
                    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12">
                        {/* Feature 1 */}
                        <div className="flex flex-col items-center text-center space-y-4">
                            <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center text-green-600 mb-2">
                                <ShieldCheck className="w-6 h-6" />
                            </div>
                            <h3 className="text-xl font-bold text-gray-900">Official WhatsApp API</h3>
                            <p className="text-gray-500 leading-relaxed font-medium">
                                Fully verified by Meta. Enterprise-grade security protects your brand and customer data — 100% compliant with WhatsApp policies.
                            </p>
                        </div>
                        {/* Feature 2 */}
                        <div className="flex flex-col items-center text-center space-y-4">
                            <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center text-blue-600 mb-2">
                                <Zap className="w-6 h-6" />
                            </div>
                            <h3 className="text-xl font-bold text-gray-900">Smart Chatbots</h3>
                            <p className="text-gray-500 leading-relaxed font-medium">
                                Build powerful chatbot flows with drag-and-drop — no developers needed. Automate 24/7 support and qualify leads automatically.
                            </p>
                        </div>
                        {/* Feature 3 */}
                        <div className="flex flex-col items-center text-center space-y-4">
                            <div className="w-12 h-12 bg-purple-100 rounded-xl flex items-center justify-center text-purple-600 mb-2">
                                <Send className="w-6 h-6" />
                            </div>
                            <h3 className="text-xl font-bold text-gray-900">Bulk Broadcasting</h3>
                            <p className="text-gray-500 leading-relaxed font-medium">
                                Reach thousands instantly. Achieve up to 98% open rates with personalized WhatsApp campaigns that actually get seen.
                            </p>
                        </div>
                        {/* Feature 4 NEW */}
                        <div className="flex flex-col items-center text-center space-y-4">
                            <div className="w-12 h-12 bg-orange-100 rounded-xl flex items-center justify-center text-orange-600 mb-2">
                                <MessageCircle className="w-6 h-6" />
                            </div>
                            <h3 className="text-xl font-bold text-gray-900">WhatsApp Catalogue</h3>
                            <p className="text-gray-500 leading-relaxed font-medium">
                                Showcase your products inside WhatsApp. Let customers browse, ask questions, and place orders without leaving the chat.
                            </p>
                        </div>
                    </div>
                </div>
            </Section>

            {/* Section 3: Benefits - Scale Your Business */}
            <Section className="py-24 bg-gray-50">
                <div className="text-center mb-16 space-y-4">
                    <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-gray-900">
                        Scale Your Business with <span className="text-blue-600">QORB</span>
                    </h2>
                    <p className="text-gray-500 max-w-2xl mx-auto">
                        Everything you need to sell, support, and scale — all inside WhatsApp.
                    </p>
                </div>

                <div className="grid md:grid-cols-2 lg:grid-cols-2 gap-8 max-w-5xl mx-auto px-6">
                    {/* Card 1: Lead Management */}
                    <Card className="p-8 bg-white border border-gray-100 shadow-sm hover:shadow-lg transition-all h-full group overflow-hidden relative">
                        <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                            <Target className="w-24 h-24 text-blue-500" />
                        </div>
                        <div className="mb-6 h-32 flex items-center justify-center relative">
                            {/* Lead Magnet SVG */}
                            <svg width="200" height="120" viewBox="0 0 200 120" fill="none" xmlns="http://www.w3.org/2000/svg" className="scale-90 group-hover:scale-100 transition-transform duration-500">
                                {/* Magnet */}
                                <path d="M40 40C40 23.4315 53.4315 10 70 10H130C146.569 10 160 23.4315 160 40V70H140V40C140 34.4772 135.523 30 130 30H70C64.4772 30 60 34.4772 60 40V70H40V40Z" fill="#EF4444" className="drop-shadow-sm" />
                                <path d="M40 70H60V80H40V70Z" fill="#D1D5DB" />
                                <path d="M140 70H160V80H140V70Z" fill="#D1D5DB" />

                                {/* Attraction Waves */}
                                <path d="M100 80C100 80 90 95 80 100" stroke="#3B82F6" strokeWidth="2" strokeLinecap="round" className="animate-pulse" />
                                <path d="M100 80C100 80 110 95 120 100" stroke="#3B82F6" strokeWidth="2" strokeLinecap="round" className="animate-pulse delay-100" />
                                <path d="M100 80V100" stroke="#3B82F6" strokeWidth="2" strokeLinecap="round" className="animate-pulse delay-200" />

                                {/* Leads/Users */}
                                <circle cx="80" cy="110" r="6" fill="#3B82F6" className="animate-bounce delay-100" />
                                <circle cx="120" cy="110" r="6" fill="#3B82F6" className="animate-bounce delay-300" />
                                <circle cx="100" cy="110" r="6" fill="#3B82F6" className="animate-bounce" />
                            </svg>
                        </div>
                        <h4 className="text-xl font-bold mb-3 text-gray-900 relative z-10">Lead Management</h4>
                        <p className="text-gray-500 text-sm leading-relaxed relative z-10">
                            Capture, qualify, and convert leads automatically with chatbot flows. Respond 3x faster than competitors and never let a hot lead go cold.
                        </p>
                    </Card>
                    {/* Card 2: Customer Retention */}
                    <Card className="p-8 bg-white border border-gray-100 shadow-sm hover:shadow-lg transition-all h-full group overflow-hidden relative">
                        <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                            <Heart className="w-24 h-24 text-rose-500" />
                        </div>
                        <div className="mb-6 h-32 flex items-center justify-center relative">
                            {/* Loop SVG */}
                            <svg width="200" height="100" viewBox="0 0 200 100" fill="none" xmlns="http://www.w3.org/2000/svg" className="scale-90 group-hover:scale-100 transition-transform duration-500">
                                {/* Infinity Loop Path */}
                                <path d="M60 50C40 50 20 60 20 75C20 90 40 100 60 100C80 100 100 90 100 75C100 60 120 50 140 50C160 50 180 60 180 75C180 90 160 100 140 100C120 100 100 90 100 75" stroke="#E5E7EB" strokeWidth="4" strokeLinecap="round" strokeDasharray="8 8" transform="translate(0 -25)" />

                                {/* Active Path */}
                                <path d="M60 50C40 50 20 60 20 75C20 90 40 100 60 100C80 100 100 90 100 75" stroke="#EC4899" strokeWidth="4" strokeLinecap="round" transform="translate(0 -25)" className="animate-pulse" />

                                {/* Hearts */}
                                <path d="M140 60L145 65L140 70L135 65Z" fill="#EC4899" className="animate-bounce delay-100" />
                                <path d="M170 80L175 85L170 90L165 85Z" fill="#EC4899" className="animate-bounce delay-300" />

                                {/* Center Icon */}
                                <circle cx="100" cy="50" r="20" fill="white" stroke="#EC4899" strokeWidth="2" className="drop-shadow-sm" />
                                <path d="M95 50L100 55L108 45" stroke="#EC4899" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
                            </svg>
                        </div>
                        <h4 className="text-xl font-bold mb-3 text-gray-900 relative z-10">Customer Retention</h4>
                        <p className="text-gray-500 text-sm leading-relaxed relative z-10">
                            Keep customers coming back with personalized offers, re-engagement broadcasts, and instant support — driving up to 45% higher repeat purchases.
                        </p>
                    </Card>
                    {/* Card 3: Team Productivity */}
                    <Card className="p-8 bg-white border border-gray-100 shadow-sm hover:shadow-lg transition-all h-full group overflow-hidden relative">
                        <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                            <Users className="w-24 h-24 text-green-500" />
                        </div>
                        <div className="mb-6 h-32 flex items-center justify-center relative">
                            {/* Productivity SVG */}
                            <svg width="200" height="120" viewBox="0 0 200 120" fill="none" xmlns="http://www.w3.org/2000/svg" className="scale-90 group-hover:scale-100 transition-transform duration-500">
                                {/* Inbox Background */}
                                <rect x="40" y="20" width="120" height="80" rx="4" fill="white" stroke="#10B981" strokeWidth="2" className="drop-shadow-sm" />
                                <path d="M40 35H160" stroke="#10B981" strokeWidth="1" opacity="0.5" />

                                {/* Chat Rows */}
                                <rect x="50" y="45" width="20" height="20" rx="4" fill="#D1FAE5" />
                                <rect x="80" y="50" width="60" height="4" rx="2" fill="#E5E7EB" />
                                <rect x="80" y="58" width="40" height="4" rx="2" fill="#E5E7EB" />

                                <rect x="50" y="75" width="20" height="20" rx="4" fill="#D1FAE5" />
                                <rect x="80" y="80" width="60" height="4" rx="2" fill="#E5E7EB" />
                                <rect x="80" y="88" width="40" height="4" rx="2" fill="#E5E7EB" />

                                {/* Checkmark Stamp */}
                                <circle cx="150" cy="90" r="16" fill="#10B981" className="group-hover:scale-110 transition-transform" />
                                <path d="M142 90L147 95L158 84" stroke="white" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
                            </svg>
                        </div>
                        <h4 className="text-xl font-bold mb-3 text-gray-900 relative z-10">Team Productivity</h4>
                        <p className="text-gray-500 text-sm leading-relaxed relative z-10">
                            Streamline your support team with a shared inbox. Multiple agents, one WhatsApp number. Assign chats, set reminders, and track every conversation.
                        </p>
                    </Card>
                    {/* Card 4 NEW: Revenue Growth */}
                    <Card className="p-8 bg-white border border-gray-100 shadow-sm hover:shadow-lg transition-all h-full group overflow-hidden relative">
                        <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                            <TrendingUp className="w-24 h-24 text-orange-500" />
                        </div>
                        <div className="mb-6 h-32 flex items-center justify-center relative">
                            {/* Growth SVG */}
                            <svg width="200" height="120" viewBox="0 0 200 120" fill="none" xmlns="http://www.w3.org/2000/svg" className="scale-90 group-hover:scale-100 transition-transform duration-500">
                                {/* Chart Grid */}
                                <path d="M40 100H160" stroke="#E5E7EB" strokeWidth="2" />
                                <path d="M40 20V100" stroke="#E5E7EB" strokeWidth="2" />

                                {/* Area Chart */}
                                <path d="M40 100L70 80L100 90L130 50L160 30V100H40Z" fill="#FEF3C7" opacity="0.5" />
                                <path d="M40 100L70 80L100 90L130 50L160 30" stroke="#F59E0B" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" className="drop-shadow-sm" />

                                {/* Coins */}
                                <circle cx="130" cy="50" r="4" fill="#F59E0B" stroke="white" strokeWidth="2" className="animate-bounce delay-100" />
                                <circle cx="160" cy="30" r="4" fill="#F59E0B" stroke="white" strokeWidth="2" className="animate-bounce delay-200" />

                                {/* Dollar Sign */}
                                <circle cx="160" cy="30" r="12" fill="#F59E0B" className="group-hover:scale-125 transition-transform origin-center" />
                                <path d="M160 22V38M157 26H162C164 26 165 27 165 29C165 31 163 32 161 32H159C157 32 155 33 155 35C155 37 157 38 160 38H163" stroke="white" strokeWidth="2" strokeLinecap="round" />
                            </svg>
                        </div>
                        <h4 className="text-xl font-bold mb-3 text-gray-900 relative z-10">Revenue Growth</h4>
                        <p className="text-gray-500 text-sm leading-relaxed relative z-10">
                            Turn WhatsApp into your highest-converting sales channel. Run product catalogues, take orders in-chat, and recover abandoned carts automatically.
                        </p>
                    </Card>
                </div>
            </Section>

            {/* Feature Section 1: Discover What Makes QORB Different */}
            <DiscoverSection />

            {/* CTA Banner 1: Always-On AI Conversational Assistant */}
            <section className="py-20 bg-gradient-to-br from-slate-900 via-blue-950 to-slate-900 relative overflow-hidden">
                {/* Decorative glow */}
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-blue-500/10 rounded-full blur-[80px] pointer-events-none"></div>
                <div className="max-w-6xl mx-auto px-6 relative z-10">
                    <div className="flex flex-col lg:flex-row items-center gap-12">
                        {/* Left: Icon + Text */}
                        <div className="flex-1 space-y-6">
                            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/20 text-blue-300 text-xs font-bold uppercase tracking-wider border border-blue-500/20">
                                <Zap className="w-3 h-3" /> AI-Powered
                            </div>
                            <h2 className="text-3xl md:text-4xl font-bold text-white leading-tight">
                                Always-On AI Conversational <span className="text-blue-400">Assistant</span>
                            </h2>
                            <p className="text-gray-400 text-lg leading-relaxed max-w-xl">
                                Your business never sleeps. Our AI handles every customer query — from product info to order tracking — <strong className="text-gray-200">instantly, 24/7,</strong> without a single human agent on duty.
                            </p>
                            <ul className="space-y-3">
                                {[
                                    "Responds to customers in under 1 second",
                                    "Handles FAQs, orders, support & sales",
                                    "Escalates to human agents only when needed"
                                ].map((item, i) => (
                                    <li key={i} className="flex items-center gap-3 text-gray-300 text-sm">
                                        <div className="w-5 h-5 rounded-full bg-blue-500/20 flex items-center justify-center shrink-0">
                                            <CheckCircle2 className="w-3 h-3 text-blue-400" />
                                        </div>
                                        {item}
                                    </li>
                                ))}
                            </ul>
                            <div className="flex flex-wrap gap-4 pt-2">
                                <Button className="bg-blue-600 hover:bg-blue-500 text-white font-bold px-8 py-3 rounded-full shadow-lg shadow-blue-900/40 h-auto text-base">
                                    Activate AI Assistant
                                </Button>
                                <Button variant="outline" className="border-white/20 text-white hover:bg-white/10 px-8 py-3 rounded-full font-bold h-auto text-base">
                                    See It In Action
                                </Button>
                            </div>
                        </div>
                        {/* Right: Visual */}
                        <div className="flex-1 flex justify-center lg:justify-end">
                            <div className="relative w-full max-w-sm">
                                {/* Chat mockup */}
                                <div className="bg-slate-800 rounded-3xl p-5 border border-white/10 shadow-2xl space-y-3">
                                    <div className="flex items-center gap-3 mb-4 pb-4 border-b border-white/10">
                                        <div className="w-9 h-9 rounded-full bg-blue-600 flex items-center justify-center">
                                            <Zap className="w-4 h-4 text-white" />
                                        </div>
                                        <div>
                                            <div className="text-white text-sm font-bold">QORB AI</div>
                                            <div className="text-green-400 text-xs">● Always Online</div>
                                        </div>
                                    </div>
                                    {[
                                        { side: "left", text: "Hi! What are your product prices?", bg: "bg-slate-700", color: "text-gray-200" },
                                        { side: "right", text: "Hey! 👋 Our plans start at ₹999/mo. Want me to send you the full pricing breakdown?", bg: "bg-blue-600", color: "text-white" },
                                        { side: "left", text: "Yes please!", bg: "bg-slate-700", color: "text-gray-200" },
                                        { side: "right", text: "Sending now! 📋 Also, would you like to book a free demo call?", bg: "bg-blue-600", color: "text-white" },
                                    ].map((msg, i) => (
                                        <div key={i} className={`flex ${msg.side === "right" ? "justify-end" : "justify-start"}`}>
                                            <div className={`${msg.bg} ${msg.color} rounded-2xl px-4 py-2.5 max-w-[80%] text-xs leading-relaxed`}>
                                                {msg.text}
                                            </div>
                                        </div>
                                    ))}
                                    <div className="flex items-center gap-2 pt-2">
                                        <div className="w-2 h-2 rounded-full bg-blue-400 animate-pulse"></div>
                                        <div className="w-2 h-2 rounded-full bg-blue-400 animate-pulse delay-100"></div>
                                        <div className="w-2 h-2 rounded-full bg-blue-400 animate-pulse delay-200"></div>
                                        <span className="text-gray-500 text-xs ml-1">AI is typing...</span>
                                    </div>
                                </div>
                                {/* Floating badge */}
                                <div className="absolute -top-4 -right-4 bg-white rounded-xl px-3 py-2 shadow-xl flex items-center gap-2">
                                    <div className="w-6 h-6 rounded-full bg-green-500 flex items-center justify-center">
                                        <CheckCircle2 className="w-3.5 h-3.5 text-white" />
                                    </div>
                                    <div>
                                        <div className="text-[10px] font-bold text-gray-900">Replied in 0.8s</div>
                                        <div className="text-[9px] text-gray-400">AI Response</div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Feature Section 3: Broadcast & Analytics (NEW) */}
            <AnalyticsSection />

            {/* CTA Banner 2: Lead Qualification & Conversion */}
            <section className="py-20 bg-gradient-to-br from-blue-600 via-blue-700 to-indigo-800 relative overflow-hidden">
                <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmYiIGZpbGwtb3BhY2l0eT0iMC4wNCI+PGNpcmNsZSBjeD0iMzAiIGN5PSIzMCIgcj0iMiIvPjwvZz48L2c+PC9zdmc+')] opacity-100 pointer-events-none"></div>
                <div className="max-w-6xl mx-auto px-6 relative z-10">
                    <div className="flex flex-col lg:flex-row items-center gap-12">
                        {/* Left: Stats visual */}
                        <div className="flex-1 flex justify-center lg:justify-start">
                            <div className="grid grid-cols-2 gap-4 w-full max-w-sm">
                                {[
                                    { label: "Leads Captured", value: "12,480", icon: "🎯", change: "+34% MoM" },
                                    { label: "Qualified Leads", value: "8,196", icon: "✅", change: "65.7% rate" },
                                    { label: "Avg Response", value: "< 1 sec", icon: "⚡", change: "vs 4h industry" },
                                    { label: "Revenue Impact", value: "₹18.4L", icon: "💰", change: "This quarter" },
                                ].map((stat, i) => (
                                    <div key={i} className="bg-white/10 backdrop-blur-sm rounded-2xl p-4 border border-white/20">
                                        <div className="text-2xl mb-1">{stat.icon}</div>
                                        <div className="text-white text-lg font-bold">{stat.value}</div>
                                        <div className="text-white/80 text-[10px] font-medium">{stat.label}</div>
                                        <div className="text-blue-200 text-[9px] mt-1">{stat.change}</div>
                                    </div>
                                ))}
                            </div>
                        </div>
                        {/* Right: Text */}
                        <div className="flex-1 space-y-6 text-white">
                            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/15 text-white text-xs font-bold uppercase tracking-wider border border-white/20">
                                <TrendingUp className="w-3 h-3" /> Revenue-Focused
                            </div>
                            <h2 className="text-3xl md:text-4xl font-bold leading-tight">
                                Automated Lead Qualification &<br /><span className="text-blue-200">Revenue-Focused Conversion</span>
                            </h2>
                            <p className="text-white/80 text-lg leading-relaxed max-w-xl">
                                Stop wasting time on cold, unqualified leads. QORB's AI scores every inbound lead, nurtures them with personalised WhatsApp messages, and pushes <strong className="text-white">only hot, ready-to-buy prospects</strong> to your sales team.
                            </p>
                            <ul className="space-y-3">
                                {[
                                    "Auto-qualify leads via smart chatbot flows",
                                    "Score & segment by intent, budget & readiness",
                                    "Trigger targeted follow-ups at the right moment",
                                ].map((item, i) => (
                                    <li key={i} className="flex items-center gap-3 text-white/90 text-sm">
                                        <div className="w-5 h-5 rounded-full bg-white/20 flex items-center justify-center shrink-0">
                                            <CheckCircle2 className="w-3 h-3 text-white" />
                                        </div>
                                        {item}
                                    </li>
                                ))}
                            </ul>
                            <div className="flex flex-wrap gap-4 pt-2">
                                <Button className="bg-white text-blue-700 hover:bg-blue-50 font-bold px-8 py-3 rounded-full shadow-lg h-auto text-base">
                                    Start Qualifying Leads
                                </Button>
                                <Button variant="outline" className="border-white/30 text-white hover:bg-white/10 px-8 py-3 rounded-full font-bold h-auto text-base">
                                    View Case Studies
                                </Button>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Feature Section 4: WhatsApp Catalogue (NEW) */}
            <Section className="py-24 bg-white">
                <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-16 items-center">
                    {/* Left Image (Mockup for Catalogue) */}
                    <div className="order-2 lg:order-1 relative">
                        <div className="bg-gradient-to-br from-[#E8F5E9] to-[#F3F4F6] p-8 rounded-[40px]">
                            {/* Phone frame */}
                            <div className="bg-white rounded-3xl shadow-2xl border border-gray-100 overflow-hidden max-w-sm mx-auto">
                                {/* Phone status bar */}
                                <div className="bg-[#075E54] px-4 py-3 flex items-center gap-3">
                                    <div className="flex items-center gap-2 flex-1">
                                        <div className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center text-white font-bold text-sm">Q</div>
                                        <div>
                                            <div className="text-white text-xs font-bold">QORB Store</div>
                                            <div className="text-green-300 text-[10px]">● 128 products available</div>
                                        </div>
                                    </div>
                                    <ShoppingCart className="w-5 h-5 text-white/80" />
                                </div>

                                {/* Catalogue header */}
                                <div className="bg-[#f0f0f0] px-4 py-2 flex items-center gap-2 border-b border-gray-200">
                                    <span className="text-[11px] font-semibold text-gray-600">📦 Browse Products</span>
                                    <span className="ml-auto text-[10px] text-blue-600 font-medium">Filter ▾</span>
                                </div>

                                {/* Product grid */}
                                <div className="p-3 bg-[#ECE5DD] grid grid-cols-2 gap-2">
                                    {[
                                        { name: "Classic Tee", price: "₹599", emoji: "👕", badge: "New", badgeColor: "bg-blue-500" },
                                        { name: "Silk Kurti", price: "₹1,299", emoji: "👗", badge: "Sale", badgeColor: "bg-red-500" },
                                        { name: "Sneakers", price: "₹2,199", emoji: "👟", badge: "Hot", badgeColor: "bg-orange-500" },
                                        { name: "Handbag", price: "₹899", emoji: "👜", badge: null, badgeColor: "" },
                                    ].map((product, i) => (
                                        <div key={i} className="bg-white rounded-2xl overflow-hidden shadow-sm border border-white/80">
                                            {/* Product image area */}
                                            <div className="relative h-24 bg-gradient-to-br from-gray-50 to-gray-100 flex items-center justify-center">
                                                <span className="text-4xl">{product.emoji}</span>
                                                {product.badge && (
                                                    <span className={`absolute top-2 left-2 ${product.badgeColor} text-white text-[8px] font-bold px-1.5 py-0.5 rounded-full`}>{product.badge}</span>
                                                )}
                                            </div>
                                            {/* Product info */}
                                            <div className="p-2">
                                                <div className="text-[10px] font-bold text-gray-900 truncate">{product.name}</div>
                                                <div className="text-[11px] font-extrabold text-[#075E54] mt-0.5">{product.price}</div>
                                                <button className="mt-1.5 w-full bg-[#25D366] text-white text-[9px] font-bold py-1 rounded-lg flex items-center justify-center gap-1">
                                                    <ShoppingCart className="w-2.5 h-2.5" /> Add
                                                </button>
                                            </div>
                                        </div>
                                    ))}
                                </div>

                                {/* Cart summary bar */}
                                <div className="bg-[#075E54] px-4 py-3 flex items-center justify-between">
                                    <div className="text-white text-xs">🛒 1 item in cart</div>
                                    <button className="bg-[#25D366] text-white text-xs font-bold px-4 py-1.5 rounded-full">
                                        Checkout →
                                    </button>
                                </div>
                            </div>
                        </div>

                        {/* Floating notification */}
                        <div className="absolute -bottom-4 -right-4 bg-white rounded-2xl shadow-xl border border-gray-100 px-4 py-3 flex items-center gap-3 z-20">
                            <div className="w-8 h-8 rounded-full bg-green-100 flex items-center justify-center text-green-600 font-bold text-sm shrink-0">✓</div>
                            <div>
                                <div className="text-xs font-bold text-gray-900">Order Placed!</div>
                                <div className="text-[10px] text-gray-400">via WhatsApp Chat</div>
                            </div>
                        </div>
                    </div>

                    {/* Right Content */}
                    <div className="order-1 lg:order-2 space-y-8">
                        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 leading-tight">
                            Sell Directly Inside WhatsApp
                        </h2>
                        <p className="text-gray-500 text-lg leading-relaxed">
                            Connect your product catalog to WhatsApp and let customers browse, select, and order — without ever leaving the chat. Add unlimited products with no catalog size limits.
                        </p>
                        <a href="#" className="flex items-center gap-2 text-blue-600 font-medium mt-4 hover:gap-3 transition-all text-lg">
                            Set Up Catalogue <ArrowRight className="w-5 h-5" />
                        </a>
                    </div>
                </div>
            </Section>


            {/* Section 5: Advanced Tools */}
            <Section className="py-24 bg-white">
                <div className="text-center mb-16 space-y-4">
                    <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-gray-900">
                        Advanced Tools That Set <span className="text-blue-600">QORB</span> Apart
                    </h2>
                    <p className="text-gray-500 max-w-2xl mx-auto">
                        Go far beyond the basic WhatsApp Business app. Built for teams that mean business.
                    </p>
                </div>

                <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {/* Card 1: Real-time Analytics */}
                    <div className="space-y-6">
                        <div className="bg-[#F9FAFB] p-6 rounded-3xl h-64 flex items-center justify-center relative overflow-hidden group hover:shadow-lg transition-all border border-gray-100">
                            {/* Analytics SVG */}
                            <div className="scale-90 group-hover:scale-100 transition-transform duration-500">
                                <svg width="200" height="140" viewBox="0 0 200 140" fill="none" xmlns="http://www.w3.org/2000/svg">
                                    {/* Background Grid */}
                                    <path d="M20 120H180" stroke="#E5E7EB" strokeWidth="2" strokeLinecap="round" />
                                    <path d="M20 80H180" stroke="#E5E7EB" strokeWidth="2" strokeLinecap="round" strokeDasharray="4 4" />
                                    <path d="M20 40H180" stroke="#E5E7EB" strokeWidth="2" strokeLinecap="round" strokeDasharray="4 4" />

                                    {/* Bar Chart */}
                                    <rect x="35" y="60" width="16" height="60" rx="4" fill="#E0E7FF" className="group-hover:fill-blue-100 transition-colors" />
                                    <rect x="75" y="40" width="16" height="80" rx="4" fill="#C7D2FE" className="group-hover:fill-blue-200 transition-colors" />
                                    <rect x="115" y="20" width="16" height="100" rx="4" fill="#4F46E5" className="group-hover:fill-blue-600 transition-colors" />
                                    <rect x="155" y="50" width="16" height="70" rx="4" fill="#E0E7FF" className="group-hover:fill-blue-100 transition-colors" />

                                    {/* Line Chart Overlay */}
                                    <path d="M30 90L70 50L110 30L150 60L180 20" stroke="#F59E0B" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" className="drop-shadow-sm" />
                                    <circle cx="180" cy="20" r="4" fill="#F59E0B" stroke="white" strokeWidth="2" />

                                    {/* Live Indicator */}
                                    <rect x="10" y="10" width="46" height="20" rx="10" fill="#DEF7EC" />
                                    <circle cx="22" cy="20" r="3" fill="#31C48D" className="animate-pulse" />
                                    <text x="30" y="24" fontFamily="sans-serif" fontSize="10" fontWeight="bold" fill="#03543F">LIVE</text>
                                </svg>
                            </div>
                        </div>
                        <div>
                            <h3 className="text-xl font-bold flex items-center gap-2 mb-2 text-gray-900"><BarChart3 className="w-5 h-5 text-indigo-500" /> Real-time Analytics</h3>
                            <p className="text-gray-500 text-sm leading-relaxed">
                                Track message delivery, open rates, reply rates, and agent response times — all in one live dashboard. Make data-driven decisions every day.
                            </p>
                        </div>
                    </div>

                    {/* Card 2: Multi-Agent */}
                    <div className="space-y-6">
                        <div className="bg-[#F9FAFB] p-6 rounded-3xl h-64 flex items-center justify-center relative overflow-hidden group hover:shadow-lg transition-all border border-gray-100">
                            {/* Multi-Agent SVG */}
                            <div className="scale-90 group-hover:scale-100 transition-transform duration-500">
                                <svg width="200" height="140" viewBox="0 0 200 140" fill="none" xmlns="http://www.w3.org/2000/svg">
                                    {/* Connecting Lines */}
                                    <path d="M100 70L50 40" stroke="#E5E7EB" strokeWidth="2" strokeDasharray="4 4" />
                                    <path d="M100 70L150 40" stroke="#E5E7EB" strokeWidth="2" strokeDasharray="4 4" />
                                    <path d="M100 70L100 110" stroke="#E5E7EB" strokeWidth="2" strokeDasharray="4 4" />

                                    {/* Central Hub */}
                                    <circle cx="100" cy="70" r="25" fill="white" stroke="#3B82F6" strokeWidth="3" className="drop-shadow-md" />
                                    <path d="M92 70L98 76L108 64" stroke="#3B82F6" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />

                                    {/* Agent Nodes */}
                                    {/* Node 1: Support (Green) */}
                                    <g className="group-hover:translate-x-[-2px] group-hover:translate-y-[-2px] transition-transform">
                                        <circle cx="50" cy="40" r="18" fill="white" stroke="#10B981" strokeWidth="2" className="drop-shadow-sm" />
                                        <circle cx="50" cy="35" r="5" fill="#10B981" />
                                        <path d="M45 46C45 44 47 43 50 43C53 43 55 44 55 46" stroke="#10B981" strokeWidth="2" strokeLinecap="round" />
                                    </g>

                                    {/* Node 2: Sales (Blue) */}
                                    <g className="group-hover:translate-x-[2px] group-hover:translate-y-[-2px] transition-transform delay-75">
                                        <circle cx="150" cy="40" r="18" fill="white" stroke="#3B82F6" strokeWidth="2" className="drop-shadow-sm" />
                                        <circle cx="150" cy="35" r="5" fill="#3B82F6" />
                                        <path d="M145 46C145 44 147 43 150 43C153 43 155 44 155 46" stroke="#3B82F6" strokeWidth="2" strokeLinecap="round" />
                                    </g>

                                    {/* Node 3: Admin (Purple) */}
                                    <g className="group-hover:translate-y-[2px] transition-transform delay-150">
                                        <circle cx="100" cy="110" r="18" fill="white" stroke="#8B5CF6" strokeWidth="2" className="drop-shadow-sm" />
                                        <rect x="94" y="104" width="12" height="12" rx="2" fill="#8B5CF6" />
                                    </g>
                                </svg>
                            </div>
                        </div>
                        <div>
                            <h3 className="text-xl font-bold flex items-center gap-2 mb-2 text-gray-900"><Users className="w-5 h-5 text-blue-500" /> Multi-Agent Support</h3>
                            <p className="text-gray-500 text-sm leading-relaxed">
                                Collaborate with your entire team on a single WhatsApp Business number. Role-based access control keeps Sales, Support, and Admin in their lanes.
                            </p>
                        </div>
                    </div>

                    {/* Card 3: CRM Sync */}
                    <div className="space-y-6">
                        <div className="bg-[#F9FAFB] p-6 rounded-3xl h-64 flex items-center justify-center relative overflow-hidden group hover:shadow-lg transition-all border border-gray-100">
                            {/* CRM Sync SVG */}
                            <div className="scale-90 group-hover:scale-100 transition-transform duration-500">
                                <svg width="200" height="140" viewBox="0 0 200 140" fill="none" xmlns="http://www.w3.org/2000/svg">
                                    {/* Database Icon */}
                                    <g>
                                        <ellipse cx="60" cy="110" rx="30" ry="10" fill="#E5E7EB" stroke="#9CA3AF" strokeWidth="2" />
                                        <path d="M30 110V70C30 64.4772 43.4315 60 60 60C76.5685 60 90 64.4772 90 70V110" fill="#F3F4F6" stroke="#9CA3AF" strokeWidth="2" />
                                        <path d="M30 70C30 75.5228 43.4315 80 60 80C76.5685 80 90 75.5228 90 70" stroke="#9CA3AF" strokeWidth="2" />
                                        <ellipse cx="60" cy="70" rx="30" ry="10" fill="#F9FAFB" stroke="#9CA3AF" strokeWidth="2" />
                                    </g>

                                    {/* Chat Bubble representing data */}
                                    <g className="group-hover:translate-x-2 group-hover:-translate-y-2 transition-transform duration-500">
                                        <path d="M170 50C170 33.4315 156.569 20 140 20C123.431 20 110 33.4315 110 50C110 66.5685 123.431 80 140 80C145 80 150 79 154 77L170 85L166 70C168.5 64 170 57.5 170 50Z"
                                            fill="#10B981" stroke="white" strokeWidth="3" className="drop-shadow-md" />
                                        {/* Checkmark inside chat */}
                                        <path d="M130 50L136 56L150 42" stroke="white" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
                                    </g>

                                    {/* Sync Arrows */}
                                    <path d="M100 85C105 90 115 90 120 85" stroke="#3B82F6" strokeWidth="3" strokeLinecap="round" className="animate-pulse" />
                                    <path d="M115 85L120 85L120 90" stroke="#3B82F6" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
                                </svg>
                            </div>
                        </div>
                        <div>
                            <h3 className="text-xl font-bold flex items-center gap-2 mb-2 text-gray-900"><RefreshCw className="w-5 h-5 text-green-500" /> Seamless CRM Sync</h3>
                            <p className="text-gray-500 text-sm leading-relaxed">
                                Sync chats and leads with HubSpot, Salesforce, Zoho, and 2000+ apps via Zapier — automatically. No manual data entry ever.
                            </p>
                        </div>
                    </div>

                    {/* Card 4: Click-to-WhatsApp Ads (NEW) */}
                    <div className="space-y-6">
                        <div className="bg-[#F9FAFB] p-6 rounded-3xl h-64 flex items-center justify-center relative overflow-hidden group hover:shadow-lg transition-all border border-gray-100">
                            {/* Ads SVG */}
                            <div className="scale-90 group-hover:scale-100 transition-transform duration-500">
                                <svg width="200" height="140" viewBox="0 0 200 140" fill="none" xmlns="http://www.w3.org/2000/svg">
                                    {/* Ads Platform Icons */}
                                    <circle cx="40" cy="50" r="15" fill="#1877F2" className="drop-shadow-sm" />
                                    <path d="M45 55L40 40L35 55H45Z" fill="white" /> {/* Simplified FB symbol concept */}
                                    <text x="34" y="55" fontFamily="sans-serif" fontSize="18" fontWeight="bold" fill="white">f</text>

                                    {/* Megaphone */}
                                    <g transform="translate(40, 70) rotate(-15)">
                                        <path d="M0 10 L40 0 V30 L0 20 Z" fill="#F59E0B" />
                                        <path d="M40 5 L50 0 V30 L40 25 Z" fill="#D97706" />
                                        <rect x="-10" y="12" width="10" height="6" fill="#4B5563" />
                                    </g>

                                    {/* Broadcast Waves */}
                                    <path d="M100 60 Q110 70 100 80" stroke="#F59E0B" strokeWidth="3" strokeLinecap="round" fill="none" className="animate-pulse" style={{ animationDuration: '1.5s' }} />
                                    <path d="M110 50 Q130 70 110 90" stroke="#F59E0B" strokeWidth="3" strokeLinecap="round" fill="none" className="animate-pulse gap-2" style={{ animationDelay: '0.2s', animationDuration: '1.5s' }} />

                                    {/* WhatsApp Chat Bubble */}
                                    <g className="group-hover:scale-110 transition-transform origin-center">
                                        <path d="M170 50C170 33.4315 156.569 20 140 20C123.431 20 110 33.4315 110 50C110 66.5685 123.431 80 140 80C145 80 150 79 154 77L170 85L166 70C168.5 64 170 57.5 170 50Z"
                                            fill="#25D366" stroke="white" strokeWidth="2" className="drop-shadow-md" />
                                        <path d="M132 45H148M132 55H144" stroke="white" strokeWidth="3" strokeLinecap="round" />
                                    </g>
                                </svg>
                            </div>
                        </div>
                        <div>
                            <h3 className="text-xl font-bold flex items-center gap-2 mb-2 text-gray-900"><Megaphone className="w-5 h-5 text-orange-500" /> Click-to-WhatsApp Ads</h3>
                            <p className="text-gray-500 text-sm leading-relaxed">
                                Run Facebook & Instagram ads that open directly in WhatsApp. Capture leads instantly and start automated conversations.
                            </p>
                        </div>
                    </div>
                </div>
            </Section>



            {/* Section 6: Pricing */}
            <Section className="py-24 bg-white relative overflow-hidden">
                <div className="text-center mb-10 space-y-4">
                    <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-gray-900">
                        Flexible Models for <span className="text-blue-600">Every Team</span>
                    </h2>
                    <p className="text-gray-500 text-sm">Choose the plan that fits your growth. Upgrade or downgrade anytime.</p>
                </div>



                <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-3 gap-8">
                    {/* Starter Plan */}
                    <div className="p-8 rounded-[30px] border border-gray-100 bg-white hover:shadow-xl transition-all duration-300 flex flex-col">
                        <div className="mb-6">
                            <div className="w-10 h-10 rounded-full bg-blue-50 flex items-center justify-center mb-6">
                                <Star className="w-5 h-5 text-blue-500 fill-blue-500" />
                            </div>
                            <h3 className="font-bold text-gray-900 text-lg mb-2">Starter</h3>
                            <p className="text-gray-500 text-sm">For individuals and small setups.</p>
                        </div>

                        <div className="text-4xl font-bold text-gray-900 mb-1">$50<span className="text-lg font-normal text-gray-400">/mo</span></div>
                        <div className="text-xs font-bold text-blue-600 mb-8">+ $169 Setup Fee</div>

                        <ul className="space-y-4 mb-8 flex-1">
                            <li className="flex items-center gap-3 text-sm text-gray-600"><CheckCircle2 className="w-4 h-4 text-blue-500 shrink-0" /> 5 Bulk Broadcast Campaigns</li>
                            <li className="flex items-center gap-3 text-sm text-gray-600"><CheckCircle2 className="w-4 h-4 text-blue-500 shrink-0" /> 1 Automated 24/7 Reply Bot</li>
                            <li className="flex items-center gap-3 text-sm text-gray-600"><CheckCircle2 className="w-4 h-4 text-blue-500 shrink-0" /> Basic Analytics</li>
                            <li className="flex items-center gap-3 text-sm text-gray-600"><CheckCircle2 className="w-4 h-4 text-blue-500 shrink-0" /> Email Support</li>
                        </ul>

                        <Button variant="outline" className="w-full rounded-full font-bold">
                            Get Started
                        </Button>
                    </div>

                    {/* Growth Plan */}
                    <div className="p-8 rounded-[30px] border-2 border-blue-600 bg-white shadow-xl shadow-blue-100/50 hover:shadow-2xl transition-all duration-300 transform scale-105 relative flex flex-col">
                        <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-blue-600 text-white text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wide">
                            Best Value
                        </div>
                        <div className="mb-6">
                            <div className="w-10 h-10 rounded-full bg-blue-600 flex items-center justify-center mb-6 shadow-lg shadow-blue-300/50">
                                <Zap className="w-5 h-5 text-white" />
                            </div>
                            <h3 className="font-bold text-gray-900 text-lg mb-2">Growth</h3>
                            <p className="text-gray-500 text-sm">For scaling teams with high volume.</p>
                        </div>

                        <div className="text-4xl font-bold text-gray-900 mb-1">$80<span className="text-lg font-normal text-gray-400">/mo</span></div>
                        <div className="text-xs font-bold text-blue-600 mb-8">+ $299 Setup Fee</div>

                        <ul className="space-y-4 mb-8 flex-1">
                            <li className="flex items-center gap-3 text-sm text-gray-600"><CheckCircle2 className="w-4 h-4 text-blue-600 shrink-0" /> 2 Support Agents License</li>
                            <li className="flex items-center gap-3 text-sm text-gray-600"><CheckCircle2 className="w-4 h-4 text-blue-600 shrink-0" /> 10 Bulk Broadcast Campaigns/Monthly</li>
                            <li className="flex items-center gap-3 text-sm text-gray-600"><CheckCircle2 className="w-4 h-4 text-blue-600 shrink-0" /> One-on-one Sales Chatbot</li>
                            <li className="flex items-center gap-3 text-sm text-gray-600"><CheckCircle2 className="w-4 h-4 text-blue-600 shrink-0" /> Advanced Broadcast Analytics</li>
                            <li className="flex items-center gap-3 text-sm text-gray-600"><CheckCircle2 className="w-4 h-4 text-blue-600 shrink-0" /> Mobile App</li>
                            <li className="flex items-center gap-3 text-sm text-gray-600"><CheckCircle2 className="w-4 h-4 text-blue-600 shrink-0" /> WhatsApp Catalogue</li>
                            <li className="flex items-center gap-3 text-sm text-gray-600"><CheckCircle2 className="w-4 h-4 text-blue-600 shrink-0" /> Priority Support</li>
                        </ul>

                        <Button className="w-full rounded-full font-bold bg-blue-600 hover:bg-blue-700">
                            Get Started
                        </Button>
                    </div>

                    {/* Enterprise Plan */}
                    <div className="p-8 rounded-[30px] border border-gray-100 bg-white hover:shadow-xl transition-all duration-300 flex flex-col">
                        <div className="mb-6">
                            <div className="w-10 h-10 rounded-full bg-purple-50 flex items-center justify-center mb-6">
                                <Shield className="w-5 h-5 text-purple-500" />
                            </div>
                            <h3 className="font-bold text-gray-900 text-lg mb-2">Enterprise</h3>
                            <p className="text-gray-500 text-sm">Custom solutions for large orgs.</p>
                        </div>

                        <div className="text-4xl font-bold text-gray-900 mb-1">Custom</div>
                        <div className="text-xs font-bold text-blue-600 mb-8">+ $299 Setup Fee</div>

                        <ul className="space-y-4 mb-8 flex-1">
                            <li className="flex items-center gap-3 text-sm text-gray-600"><CheckCircle2 className="w-4 h-4 text-blue-500 shrink-0" /> Unlimited Agents</li>
                            <li className="flex items-center gap-3 text-sm text-gray-600"><CheckCircle2 className="w-4 h-4 text-blue-500 shrink-0" /> Dedicated Account Manager</li>
                            <li className="flex items-center gap-3 text-sm text-gray-600"><CheckCircle2 className="w-4 h-4 text-blue-500 shrink-0" /> Custom Integrations</li>
                            <li className="flex items-center gap-3 text-sm text-gray-600"><CheckCircle2 className="w-4 h-4 text-blue-500 shrink-0" /> Custom Chatbot Development</li>
                            <li className="flex items-center gap-3 text-sm text-gray-600"><CheckCircle2 className="w-4 h-4 text-blue-500 shrink-0" /> White-label Option</li>
                            <li className="flex items-center gap-3 text-sm text-gray-600"><CheckCircle2 className="w-4 h-4 text-blue-500 shrink-0" /> SLA & Priority Support</li>
                        </ul>

                        <Button variant="outline" className="w-full rounded-full font-bold">
                            Contact Sales
                        </Button>
                    </div>
                </div>

                <div className="max-w-7xl mx-auto px-6 mt-12">
                    <div className="bg-gray-50 rounded-2xl p-6 text-center text-gray-500 text-sm font-medium border border-gray-100">
                        All plans include: 256-bit encryption • 99.9% uptime SLA • Official WhatsApp Business API
                    </div>
                </div>
            </Section>

            {/* Section 7: Built for Your Industry (NEW) */}
            <Section className="py-24 bg-white border-t border-gray-100">
                <div className="text-center mb-16 space-y-4">
                    <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-gray-900">
                        Built for <span className="text-blue-600">Your Industry</span>
                    </h2>
                    <p className="text-gray-500 max-w-2xl mx-auto">
                        QORB adapts to how your business works — not the other way around.
                    </p>
                </div>

                <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-8">
                    {/* Card 1: Healthcare */}
                    <div className="p-8 rounded-3xl border border-gray-100 bg-white hover:border-blue-100 hover:shadow-lg transition-all group">
                        <div className="flex items-start gap-4">
                            <div className="w-12 h-12 rounded-2xl bg-red-50 flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform">
                                <Activity className="w-6 h-6 text-red-500" />
                            </div>
                            <div>
                                <h3 className="text-xl font-bold text-gray-900 mb-4">Healthcare</h3>
                                <ul className="space-y-3">
                                    <li className="flex items-start gap-3 text-sm text-gray-500">
                                        <div className="w-1.5 h-1.5 rounded-full bg-blue-500 mt-2 shrink-0"></div>
                                        Appointment booking & automated reminders
                                    </li>
                                    <li className="flex items-start gap-3 text-sm text-gray-500">
                                        <div className="w-1.5 h-1.5 rounded-full bg-blue-500 mt-2 shrink-0"></div>
                                        24/7 patient query support via chatbot
                                    </li>
                                    <li className="flex items-start gap-3 text-sm text-gray-500">
                                        <div className="w-1.5 h-1.5 rounded-full bg-blue-500 mt-2 shrink-0"></div>
                                        Prescription and follow-up notifications
                                    </li>
                                </ul>
                            </div>
                        </div>
                    </div>

                    {/* Card 2: Education */}
                    <div className="p-8 rounded-3xl border border-gray-100 bg-white hover:border-blue-100 hover:shadow-lg transition-all group">
                        <div className="flex items-start gap-4">
                            <div className="w-12 h-12 rounded-2xl bg-yellow-50 flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform">
                                <GraduationCap className="w-6 h-6 text-yellow-600" />
                            </div>
                            <div>
                                <h3 className="text-xl font-bold text-gray-900 mb-4">Education & EdTech</h3>
                                <ul className="space-y-3">
                                    <li className="flex items-start gap-3 text-sm text-gray-500">
                                        <div className="w-1.5 h-1.5 rounded-full bg-blue-500 mt-2 shrink-0"></div>
                                        Automated student enrollment workflows
                                    </li>
                                    <li className="flex items-start gap-3 text-sm text-gray-500">
                                        <div className="w-1.5 h-1.5 rounded-full bg-blue-500 mt-2 shrink-0"></div>
                                        24/7 parent and student support
                                    </li>
                                    <li className="flex items-start gap-3 text-sm text-gray-500">
                                        <div className="w-1.5 h-1.5 rounded-full bg-blue-500 mt-2 shrink-0"></div>
                                        Exam reminders and study resource delivery
                                    </li>
                                </ul>
                            </div>
                        </div>
                    </div>

                    {/* Card 3: Retail */}
                    <div className="p-8 rounded-3xl border border-gray-100 bg-white hover:border-blue-100 hover:shadow-lg transition-all group">
                        <div className="flex items-start gap-4">
                            <div className="w-12 h-12 rounded-2xl bg-orange-50 flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform">
                                <ShoppingCart className="w-6 h-6 text-orange-500" />
                            </div>
                            <div>
                                <h3 className="text-xl font-bold text-gray-900 mb-4">Retail & E-Commerce</h3>
                                <ul className="space-y-3">
                                    <li className="flex items-start gap-3 text-sm text-gray-500">
                                        <div className="w-1.5 h-1.5 rounded-full bg-blue-500 mt-2 shrink-0"></div>
                                        In-chat product catalogue and checkout
                                    </li>
                                    <li className="flex items-start gap-3 text-sm text-gray-500">
                                        <div className="w-1.5 h-1.5 rounded-full bg-blue-500 mt-2 shrink-0"></div>
                                        Abandoned cart recovery messages
                                    </li>
                                    <li className="flex items-start gap-3 text-sm text-gray-500">
                                        <div className="w-1.5 h-1.5 rounded-full bg-blue-500 mt-2 shrink-0"></div>
                                        Order tracking and delivery updates
                                    </li>
                                </ul>
                            </div>
                        </div>
                    </div>

                    {/* Card 4: BPO */}
                    <div className="p-8 rounded-3xl border border-gray-100 bg-white hover:border-blue-100 hover:shadow-lg transition-all group">
                        <div className="flex items-start gap-4">
                            <div className="w-12 h-12 rounded-2xl bg-purple-50 flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform">
                                <Headphones className="w-6 h-6 text-purple-500" />
                            </div>
                            <div>
                                <h3 className="text-xl font-bold text-gray-900 mb-4">BPO & Call Centers</h3>
                                <ul className="space-y-3">
                                    <li className="flex items-start gap-3 text-sm text-gray-500">
                                        <div className="w-1.5 h-1.5 rounded-full bg-blue-500 mt-2 shrink-0"></div>
                                        AI-powered lead capture and qualification
                                    </li>
                                    <li className="flex items-start gap-3 text-sm text-gray-500">
                                        <div className="w-1.5 h-1.5 rounded-full bg-blue-500 mt-2 shrink-0"></div>
                                        Bulk promotional campaign management
                                    </li>
                                    <li className="flex items-start gap-3 text-sm text-gray-500">
                                        <div className="w-1.5 h-1.5 rounded-full bg-blue-500 mt-2 shrink-0"></div>
                                        Multi-agent live support handling
                                    </li>
                                </ul>
                            </div>
                        </div>
                    </div>

                    {/* Card 5: Hospitality */}
                    <div className="p-8 rounded-3xl border border-gray-100 bg-white hover:border-blue-100 hover:shadow-lg transition-all group">
                        <div className="flex items-start gap-4">
                            <div className="w-12 h-12 rounded-2xl bg-sky-50 flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform">
                                <Plane className="w-6 h-6 text-sky-500" />
                            </div>
                            <div>
                                <h3 className="text-xl font-bold text-gray-900 mb-4">Hospitality & Travel</h3>
                                <ul className="space-y-3">
                                    <li className="flex items-start gap-3 text-sm text-gray-500">
                                        <div className="w-1.5 h-1.5 rounded-full bg-blue-500 mt-2 shrink-0"></div>
                                        Booking confirmations and itinerary sharing
                                    </li>
                                    <li className="flex items-start gap-3 text-sm text-gray-500">
                                        <div className="w-1.5 h-1.5 rounded-full bg-blue-500 mt-2 shrink-0"></div>
                                        Concierge support via WhatsApp chat
                                    </li>
                                    <li className="flex items-start gap-3 text-sm text-gray-500">
                                        <div className="w-1.5 h-1.5 rounded-full bg-blue-500 mt-2 shrink-0"></div>
                                        Loyalty offers and re-engagement campaigns
                                    </li>
                                </ul>
                            </div>
                        </div>
                    </div>

                    {/* Card 6: SMBs */}
                    <div className="p-8 rounded-3xl border border-gray-100 bg-white hover:border-blue-100 hover:shadow-lg transition-all group">
                        <div className="flex items-start gap-4">
                            <div className="w-12 h-12 rounded-2xl bg-indigo-50 flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform">
                                <Building2 className="w-6 h-6 text-indigo-500" />
                            </div>
                            <div>
                                <h3 className="text-xl font-bold text-gray-900 mb-4">SMBs & Startups</h3>
                                <ul className="space-y-3">
                                    <li className="flex items-start gap-3 text-sm text-gray-500">
                                        <div className="w-1.5 h-1.5 rounded-full bg-blue-500 mt-2 shrink-0"></div>
                                        Affordable WhatsApp marketing at scale
                                    </li>
                                    <li className="flex items-start gap-3 text-sm text-gray-500">
                                        <div className="w-1.5 h-1.5 rounded-full bg-blue-500 mt-2 shrink-0"></div>
                                        Lead generation without a large team
                                    </li>
                                    <li className="flex items-start gap-3 text-sm text-gray-500">
                                        <div className="w-1.5 h-1.5 rounded-full bg-blue-500 mt-2 shrink-0"></div>
                                        Setup in minutes with no tech expertise
                                    </li>
                                </ul>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="text-center mt-12">
                    <p className="text-gray-500 mb-4">Don't see your industry? QORB works for any business.</p>
                    <a href="#" className="inline-flex items-center gap-2 text-blue-600 font-bold hover:gap-3 transition-all">
                        Get Started <ArrowRight className="w-4 h-4" />
                    </a>
                </div>
            </Section>

            {/* Section 8: Testimonials (NEW) */}
            <TestimonialsSection />
            {/* Section 9: FAQ */}
            <FAQSection />

            {/* Section 10: Security & Compliance */}
            <Section className="py-20 bg-blue-900 text-white">
                <div className="max-w-7xl mx-auto px-6 text-center space-y-12">
                    <div className="space-y-4">
                        <h2 className="text-3xl md:text-4xl font-bold tracking-tight">
                            Security & Compliance
                        </h2>
                        <p className="text-gray-300 max-w-2xl mx-auto">
                            Enterprise-grade security standards to keep your business safe.
                        </p>
                        <p className="text-white/60 text-sm max-w-3xl mx-auto leading-relaxed">
                            QORB is an Official WhatsApp Business Solution Provider. Your data and your customers' data are protected with bank-level encryption, full GDPR compliance, and 99.9% uptime — guaranteed.
                        </p>
                    </div>

                    <div className="grid md:grid-cols-5 gap-8">
                        <div className="flex flex-col items-center gap-3">
                            <div className="w-12 h-12 bg-blue-800/50 rounded-full flex items-center justify-center text-blue-300">
                                <ShieldCheck className="w-6 h-6" />
                            </div>
                            <span className="font-semibold text-sm">Official WhatsApp <br />Business API Provider</span>
                        </div>
                        <div className="flex flex-col items-center gap-3">
                            <div className="w-12 h-12 bg-blue-800/50 rounded-full flex items-center justify-center text-blue-300">
                                <Lock className="w-6 h-6" />
                            </div>
                            <span className="font-semibold text-sm">GDPR & SOC2 <br />Compliant</span>
                        </div>
                        <div className="flex flex-col items-center gap-3">
                            <div className="w-12 h-12 bg-blue-800/50 rounded-full flex items-center justify-center text-blue-300">
                                <Key className="w-6 h-6" />
                            </div>
                            <span className="font-semibold text-sm">256-bit End-to-End <br />Encryption</span>
                        </div>
                        <div className="flex flex-col items-center gap-3">
                            <div className="w-12 h-12 bg-blue-800/50 rounded-full flex items-center justify-center text-blue-300">
                                <Activity className="w-6 h-6" />
                            </div>
                            <span className="font-semibold text-sm">99.9% Uptime <br />Guaranteed</span>
                        </div>
                        <div className="flex flex-col items-center gap-3">
                            <div className="w-12 h-12 bg-blue-800/50 rounded-full flex items-center justify-center text-blue-300">
                                <Headphones className="w-6 h-6" />
                            </div>
                            <span className="font-semibold text-sm">24/7 Priority <br />Support</span>
                        </div>
                    </div>

                    <div className="pt-4">
                        <a href="#" className="text-white text-sm font-medium hover:text-blue-200 transition-colors inline-flex items-center gap-1 group">
                            View Security Documentation <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                        </a>
                    </div>
                </div>
            </Section>

            {/* Section 11: Final CTA */}
            <Section className="pt-24 pb-0 bg-white">
                <div className="max-w-7xl mx-auto px-6">
                    <div className="bg-[#F9FAFB] rounded-[40px] p-12 md:p-20 flex flex-col md:flex-row items-center justify-between relative overflow-hidden border border-gray-100">
                        <div className="w-full md:w-1/2 space-y-8 z-10">
                            <h2 className="text-3xl md:text-5xl font-bold text-gray-900 leading-tight">
                                Ready to Make WhatsApp Your <br />
                                <span className="text-blue-600">#1 Revenue Channel?</span>
                            </h2>
                            <p className="text-gray-500 text-lg max-w-md leading-relaxed">
                                Join 500+ businesses already automating their sales, support, and marketing with QORB.
                            </p>
                            <div className="flex flex-wrap gap-4">
                                <Button className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-full font-bold shadow-lg shadow-blue-500/30 transition-all text-base h-auto">
                                    Get Started Now
                                </Button>
                                <Button variant="outline" className="text-blue-600 border-blue-200 hover:bg-blue-50 px-8 py-4 rounded-full font-bold transition-all text-base h-auto">
                                    Book a Demo
                                </Button>
                            </div>

                        </div>

                        {/* Right Image (Mockup) */}
                        <div className="w-full md:w-1/2 relative mt-12 md:mt-0 flex justify-end">
                            <div className="relative w-full max-w-lg">
                                {/* Decorative blobs */}
                                <div className="absolute -top-10 -right-10 w-32 h-32 bg-blue-100/60 rounded-full blur-2xl pointer-events-none"></div>
                                <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-purple-100/50 rounded-full blur-3xl pointer-events-none"></div>

                                {/* CSS Dashboard Mockup */}
                                <div className="rounded-2xl overflow-hidden shadow-2xl border border-gray-100 bg-white relative z-10">
                                    {/* Browser chrome */}
                                    <div className="bg-gray-50 border-b border-gray-100 px-4 py-3 flex items-center gap-3">
                                        <div className="flex gap-1.5">
                                            <div className="w-3 h-3 rounded-full bg-red-300"></div>
                                            <div className="w-3 h-3 rounded-full bg-yellow-300"></div>
                                            <div className="w-3 h-3 rounded-full bg-green-300"></div>
                                        </div>
                                        <div className="flex-1 bg-white rounded-full h-6 border border-gray-200 flex items-center px-3">
                                            <span className="text-gray-300 text-[10px]">app.qorb.io/dashboard</span>
                                        </div>
                                    </div>

                                    <div className="flex h-[320px]">
                                        {/* Sidebar: Chat list */}
                                        <div className="w-40 border-r border-gray-100 bg-gray-50 flex flex-col">
                                            <div className="px-3 py-2 border-b border-gray-100">
                                                <div className="text-[10px] font-bold text-gray-500 uppercase tracking-wider">Conversations</div>
                                            </div>
                                            {[
                                                { name: "Rahul S.", msg: "Thanks!", time: "2m", color: "bg-blue-500", unread: 2, online: true },
                                                { name: "Shiva K.", msg: "Order placed ✓", time: "5m", color: "bg-orange-400", unread: 0, online: true },
                                                { name: "Growth Co.", msg: "When is launch?", time: "1h", color: "bg-green-500", unread: 1, online: false },
                                                { name: "Fiona L.", msg: "Perfect, ty!", time: "2h", color: "bg-pink-400", unread: 0, online: false },
                                                { name: "Omar D.", msg: "Can we schedule?", time: "3h", color: "bg-indigo-400", unread: 3, online: true },
                                            ].map((c, i) => (
                                                <div key={i} className={`flex items-center gap-2 px-3 py-2 cursor-pointer ${i === 0 ? "bg-blue-50" : "hover:bg-white"} transition-colors`}>
                                                    <div className="relative shrink-0">
                                                        <div className={`w-7 h-7 rounded-full ${c.color} flex items-center justify-center text-white text-[9px] font-bold`}>{c.name[0]}</div>
                                                        {c.online && <div className="absolute -bottom-0.5 -right-0.5 w-2 h-2 rounded-full bg-green-400 border border-white"></div>}
                                                    </div>
                                                    <div className="min-w-0 flex-1">
                                                        <div className="flex items-center justify-between">
                                                            <span className="text-[9px] font-semibold text-gray-800 truncate">{c.name}</span>
                                                            <span className="text-[8px] text-gray-400 shrink-0 ml-1">{c.time}</span>
                                                        </div>
                                                        <div className="flex items-center justify-between">
                                                            <span className="text-[8px] text-gray-400 truncate">{c.msg}</span>
                                                            {c.unread > 0 && <span className="w-4 h-4 rounded-full bg-green-500 text-white text-[7px] flex items-center justify-center font-bold shrink-0 ml-1">{c.unread}</span>}
                                                        </div>
                                                    </div>
                                                </div>
                                            ))}
                                        </div>

                                        {/* Main panel: Chat */}
                                        <div className="flex-1 flex flex-col bg-white">
                                            {/* Chat header */}
                                            <div className="flex items-center gap-2 px-4 py-3 border-b border-gray-100 bg-white">
                                                <div className="w-7 h-7 rounded-full bg-blue-500 flex items-center justify-center text-white text-[9px] font-bold">R</div>
                                                <div>
                                                    <div className="text-[10px] font-bold text-gray-900">Rahul S.</div>
                                                    <div className="text-[8px] text-green-500 font-medium">● Online</div>
                                                </div>
                                                <div className="ml-auto flex gap-2">
                                                    <div className="w-5 h-5 rounded-full bg-gray-100 flex items-center justify-center">
                                                        <MessageCircle className="w-2.5 h-2.5 text-gray-400" />
                                                    </div>
                                                </div>
                                            </div>
                                            {/* Messages */}
                                            <div className="flex-1 p-3 space-y-2 overflow-hidden bg-[#f0f4f8]">
                                                <div className="flex justify-start">
                                                    <div className="bg-white rounded-2xl rounded-tl-none px-3 py-2 shadow-sm max-w-[75%]">
                                                        <p className="text-[9px] text-gray-700">Hi! I want to track my order status 📦</p>
                                                        <p className="text-[7px] text-gray-400 mt-0.5 text-right">10:31 AM</p>
                                                    </div>
                                                </div>
                                                <div className="flex justify-end">
                                                    <div className="bg-[#25D366] rounded-2xl rounded-tr-none px-3 py-2 shadow-sm max-w-[75%]">
                                                        <p className="text-[9px] text-white">Your order #1042 is out for delivery! 🚀 Arriving by 3 PM today.</p>
                                                        <p className="text-[7px] text-green-100 mt-0.5 text-right">10:32 AM ✓✓</p>
                                                    </div>
                                                </div>
                                                <div className="flex justify-start">
                                                    <div className="bg-white rounded-2xl rounded-tl-none px-3 py-2 shadow-sm max-w-[55%]">
                                                        <p className="text-[9px] text-gray-700">Thanks! That's great 🎉</p>
                                                        <p className="text-[7px] text-gray-400 mt-0.5 text-right">10:33 AM</p>
                                                    </div>
                                                </div>
                                            </div>
                                            {/* Input */}
                                            <div className="px-3 py-2 border-t border-gray-100 flex items-center gap-2">
                                                <div className="flex-1 bg-gray-100 rounded-full px-3 py-1.5 text-[9px] text-gray-400">Type a message...</div>
                                                <div className="w-6 h-6 rounded-full bg-[#25D366] flex items-center justify-center">
                                                    <Send className="w-3 h-3 text-white" />
                                                </div>
                                            </div>
                                        </div>

                                        {/* Right panel: Stats */}
                                        <div className="w-36 border-l border-gray-100 bg-gray-50 p-3 space-y-3 flex flex-col">
                                            <div className="text-[9px] font-bold text-gray-500 uppercase tracking-wider">This Month</div>
                                            <div className="bg-white rounded-xl p-2.5 shadow-sm border border-gray-100">
                                                <div className="text-[8px] text-gray-400 mb-0.5">Revenue</div>
                                                <div className="text-sm font-bold text-gray-900">₹1.2L</div>
                                                <div className="text-[8px] text-green-500 font-medium">↑ 34%</div>
                                            </div>
                                            <div className="bg-white rounded-xl p-2.5 shadow-sm border border-gray-100">
                                                <div className="text-[8px] text-gray-400 mb-0.5">Open Rate</div>
                                                <div className="text-sm font-bold text-gray-900">98%</div>
                                                <div className="text-[8px] text-blue-500 font-medium">↑ vs email</div>
                                            </div>
                                            <div className="bg-white rounded-xl p-2.5 shadow-sm border border-gray-100">
                                                <div className="text-[8px] text-gray-400 mb-0.5">Messages Sent</div>
                                                <div className="text-sm font-bold text-gray-900">12.4K</div>
                                                <div className="w-full bg-gray-100 rounded-full h-1 mt-1">
                                                    <div className="bg-blue-500 h-1 rounded-full" style={{ width: "72%" }}></div>
                                                </div>
                                            </div>
                                            <div className="bg-[#25D366] rounded-xl p-2.5 shadow-sm text-center mt-auto">
                                                <div className="text-[8px] text-white/80 mb-0.5">Active Contacts</div>
                                                <div className="text-sm font-bold text-white">5,284</div>
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                {/* Floating notification badge */}
                                <div className="absolute -top-3 -right-3 z-20 bg-white rounded-xl shadow-xl border border-gray-100 px-3 py-2 flex items-center gap-2 animate-bounce [animation-duration:3s]">
                                    <div className="w-6 h-6 rounded-full bg-[#25D366] flex items-center justify-center shrink-0">
                                        <MessageCircle className="w-3.5 h-3.5 text-white" />
                                    </div>
                                    <div>
                                        <div className="text-[10px] font-bold text-gray-900">New Lead!</div>
                                        <div className="text-[8px] text-gray-400">via WhatsApp</div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </Section>

            {/* Footer */}
            <footer className="bg-white pt-10 pb-10 border-t border-gray-100">
                <div className="max-w-7xl mx-auto px-6">
                    <div className="grid md:grid-cols-5 gap-12 mb-20">
                        {/* Column 1: Brand */}
                        <div className="md:col-span-1 space-y-6">
                            <div>
                                {/* eslint-disable-next-line @next/next/no-img-element */}
                                <img src="/logo.png" alt="QORB Services" className="h-20 w-auto" />
                            </div>
                            <p className="text-sm text-gray-500 leading-relaxed">
                                WhatsApp Automation for Growing Businesses.
                            </p>
                            <div className="pt-2 text-sm text-gray-500 space-y-2">
                                <div>Level 2, 45 Tech Avenue,<br />Melbourne VIC 3000</div>
                                <a href="mailto:support@qorb.com" className="block text-blue-600 hover:underline">support@qorb.com</a>
                            </div>
                            <div className="flex gap-4 pt-2">
                                <a href="#" className="text-gray-400 hover:text-blue-600"><Linkedin className="w-5 h-5" /></a>
                                <a href="#" className="text-gray-400 hover:text-black"><Twitter className="w-5 h-5" /></a>
                                <a href="#" className="text-gray-400 hover:text-pink-600"><div className="w-5 h-5 rounded-md border border-current flex items-center justify-center text-[10px] font-bold">IG</div></a>
                                <a href="#" className="text-gray-400 hover:text-red-600"><div className="w-5 h-5 rounded-md border border-current flex items-center justify-center text-[10px] font-bold">YT</div></a>
                            </div>
                        </div>

                        {/* Column 2: Sitemap */}
                        <div>
                            <h4 className="font-bold text-gray-900 mb-6">Sitemap</h4>
                            <ul className="space-y-4 text-sm text-gray-500">
                                <li><a href="#" className="hover:text-blue-600">Home</a></li>
                                <li><a href="#" className="hover:text-blue-600">Features</a></li>
                                <li><a href="#" className="hover:text-blue-600">Use Cases</a></li>
                                <li><a href="#" className="hover:text-blue-600">Pricing</a></li>
                                <li><a href="#" className="hover:text-blue-600">Integrations</a></li>
                                <li><a href="#" className="hover:text-blue-600">Blog</a></li>
                                <li><a href="#" className="hover:text-blue-600">Contact</a></li>
                            </ul>
                        </div>

                        {/* Column 3: Product */}
                        <div>
                            <h4 className="font-bold text-gray-900 mb-6">Product</h4>
                            <ul className="space-y-4 text-sm text-gray-500">
                                <li><a href="#" className="hover:text-blue-600">WhatsApp API</a></li>
                                <li><a href="#" className="hover:text-blue-600">No-Code Chatbots</a></li>
                                <li><a href="#" className="hover:text-blue-600">Shared Team Inbox</a></li>
                                <li><a href="#" className="hover:text-blue-600">Broadcast & Analytics</a></li>
                                <li><a href="#" className="hover:text-blue-600">WhatsApp Catalogue</a></li>
                                <li><a href="#" className="hover:text-blue-600">Click-to-WhatsApp Ads</a></li>
                                <li><a href="#" className="hover:text-blue-600">Help Center</a></li>
                            </ul>
                        </div>

                        {/* Column 4: Use Cases */}
                        <div>
                            <h4 className="font-bold text-gray-900 mb-6">Use Cases</h4>
                            <ul className="space-y-4 text-sm text-gray-500">
                                <li><a href="#" className="hover:text-blue-600">SMBs</a></li>
                                <li><a href="#" className="hover:text-blue-600">Healthcare</a></li>
                                <li><a href="#" className="hover:text-blue-600">Education</a></li>
                                <li><a href="#" className="hover:text-blue-600">Retail & E-Commerce</a></li>
                                <li><a href="#" className="hover:text-blue-600">BPO</a></li>
                                <li><a href="#" className="hover:text-blue-600">Hospitality</a></li>
                            </ul>
                        </div>

                        {/* Column 5: Company */}
                        <div>
                            <h4 className="font-bold text-gray-900 mb-6">Company</h4>
                            <ul className="space-y-4 text-sm text-gray-500">
                                <li><a href="#" className="hover:text-blue-600">About Us</a></li>
                                <li><a href="#" className="hover:text-blue-600">Careers</a></li>
                                <li><a href="#" className="hover:text-blue-600">Blog</a></li>
                                <li><a href="#" className="hover:text-blue-600">Contact Us</a></li>
                                <li><a href="#" className="hover:text-blue-600">Security</a></li>
                            </ul>
                        </div>
                    </div>

                    <div className="border-t border-gray-100 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-gray-400">
                        <p>© 2025 QORB. All Rights Reserved.</p>
                        <div className="flex gap-8">
                            <a href="#" className="hover:text-gray-900">Privacy Policy</a>
                            <a href="#" className="hover:text-gray-900">Terms of Service</a>
                            <a href="#" className="hover:text-gray-900">Cookies Settings</a>
                        </div>
                    </div>
                </div>
            </footer>

            {/* Floating WhatsApp Button */}
            <a href="#" className="fixed bottom-8 right-8 w-16 h-16 bg-[#25D366] hover:bg-[#20b859] rounded-full shadow-lg flex items-center justify-center text-white z-50 transition-transform hover:scale-110">
                <MessageCircle className="w-8 h-8 fill-white" />
            </a>
        </main >
    );
}
