"use client";

import { useState } from "react";
import { ArrowRight, BarChart3, Clock, Target, Users, Zap, Search, Bell, Menu, MoreVertical, TrendingUp, UserPlus, MessageSquare } from "lucide-react";

const features = [
    {
        id: "segments",
        title: "Targeted Segments",
        description: "Upload contacts and group them into smart segments for laser-precise campaigns.",
        icon: <Users className="w-5 h-5 text-blue-600" />,
        color: "bg-blue-50 border-blue-100"
    },
    {
        id: "retargeting",
        title: "Smart Retargeting",
        description: "Auto-retarget contacts who didn't open or respond with a tailored follow-up message.",
        icon: <Target className="w-5 h-5 text-purple-600" />,
        color: "bg-purple-50 border-purple-100"
    },
    {
        id: "scheduling",
        title: "Campaign Scheduling",
        description: "Schedule broadcasts to send at the perfect time for maximum open rates.",
        icon: <Clock className="w-5 h-5 text-orange-600" />,
        color: "bg-orange-50 border-orange-100"
    }
];

export function AnalyticsSection() {
    const [activeFeature, setActiveFeature] = useState(0);

    return (
        <section className="py-24 bg-white relative overflow-hidden">
            {/* Background Gradients */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[800px] bg-blue-50/40 rounded-full blur-[100px] -z-10"></div>

            <div className="max-w-7xl mx-auto px-6">

                {/* Header */}
                <div className="text-center mb-16 space-y-4 max-w-3xl mx-auto animate-in slide-in-from-bottom duration-700 fade-in">
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 text-blue-600 text-xs font-bold uppercase tracking-wider mx-auto">
                        <Zap className="w-3 h-3" /> Growth Engine
                    </div>
                    <h2 className="text-4xl md:text-5xl font-bold text-gray-900 leading-tight">
                        Broadcast & <span className="text-blue-600">Deep Analytics</span>
                    </h2>
                    <p className="text-gray-500 text-lg leading-relaxed">
                        Send bulk WhatsApp messages to thousands of contacts at once. Track every metric — open rates, click rates, reply rates — in real-time.
                    </p>
                </div>

                {/* Central Showcase: Dashboard Mockup */}
                <div className="relative w-full max-w-5xl mx-auto mb-20 animate-in zoom-in-95 duration-1000 fade-in delay-200">
                    <div className="relative bg-white rounded-2xl shadow-2xl border border-gray-100 overflow-hidden">
                        {/* Browser Window Header */}
                        <div className="bg-gray-50 border-b border-gray-100 px-4 py-3 flex items-center gap-4">
                            <div className="flex gap-2">
                                <div className="w-3 h-3 rounded-full bg-red-400"></div>
                                <div className="w-3 h-3 rounded-full bg-yellow-400"></div>
                                <div className="w-3 h-3 rounded-full bg-green-400"></div>
                            </div>
                            <div className="flex-1 bg-white h-8 rounded-lg border border-gray-200 shadow-sm flex items-center px-3 text-xs text-gray-400 font-mono">
                                <Search className="w-3 h-3 mr-2 text-gray-300" />
                                app.qorb.com/analytics/dashboard
                            </div>
                            <div className="flex gap-3 text-gray-400">
                                <Bell className="w-4 h-4" />
                                <div className="w-6 h-6 bg-blue-100 rounded-full flex items-center justify-center text-blue-600 text-xs font-bold">JD</div>
                            </div>
                        </div>

                        {/* Dashboard Body */}
                        <div className="p-6 md:p-8 bg-slate-50/50 min-h-[400px]">
                            {/* Top Stats Row */}
                            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
                                {[
                                    { label: "Total Sent", value: "12,450", change: "+12%", color: "blue" },
                                    { label: "Open Rate", value: "98.2%", change: "+2.4%", color: "green" },
                                    { label: "Click Rate", value: "45.8%", change: "+5.1%", color: "purple" },
                                    { label: "Replied", value: "3,210", change: "+8%", color: "orange" }
                                ].map((stat, i) => (
                                    <div key={i} className="bg-white p-4 rounded-xl shadow-sm border border-gray-100">
                                        <p className="text-xs text-gray-500 font-medium uppercase mb-1">{stat.label}</p>
                                        <div className="flex items-end justify-between">
                                            <span className="text-2xl font-bold text-gray-900">{stat.value}</span>
                                            <span className={`text-xs font-bold px-1.5 py-0.5 rounded bg-${stat.color}-50 text-${stat.color}-600`}>{stat.change}</span>
                                        </div>
                                    </div>
                                ))}
                            </div>

                            <div className="grid md:grid-cols-3 gap-6">
                                {/* Main Chart */}
                                <div className="md:col-span-2 bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                                    <div className="flex justify-between items-center mb-6">
                                        <h3 className="font-bold text-gray-800">Campaign Performance</h3>
                                        <div className="flex gap-2">
                                            <span className="text-xs font-bold bg-blue-50 text-blue-600 px-2 py-1 rounded cursor-pointer">Week</span>
                                            <span className="text-xs font-medium text-gray-400 px-2 py-1 cursor-pointer hover:bg-gray-50 rounded">Month</span>
                                        </div>
                                    </div>

                                    {/* CSS Bar Chart */}
                                    <div className="h-48 flex items-end justify-between gap-2 px-2">
                                        {[40, 65, 45, 90, 75, 55, 80, 40, 60, 85, 95, 70].map((h, i) => (
                                            <div key={i} className="w-full bg-gray-50 rounded-t-sm relative group cursor-pointer hover:bg-gray-100 transition-colors h-full flex items-end">
                                                <div
                                                    className="w-full mx-auto rounded-t-sm transition-all duration-500 bg-indigo-500 group-hover:bg-indigo-600 relative"
                                                    style={{ height: `${h}%`, width: '60%' }}
                                                >
                                                    {/* Tooltip */}
                                                    <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 bg-gray-900 text-white text-[10px] px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap z-10">
                                                        {h * 10} msgs
                                                    </div>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                    <div className="flex justify-between mt-2 px-2 text-[10px] text-gray-400 uppercase font-medium">
                                        <span>Mon</span><span>Tue</span><span>Wed</span><span>Thu</span><span>Fri</span><span>Sat</span><span>Sun</span>
                                    </div>
                                </div>

                                {/* Top Countries / List */}
                                <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                                    <h3 className="font-bold text-gray-800 mb-4">Live Activity</h3>
                                    <div className="space-y-4">
                                        {[
                                            { name: "Order #8821", time: "2m ago", status: "Delivered", color: "green" },
                                            { name: "New Lead (US)", time: "5m ago", status: "New", color: "blue" },
                                            { name: "Support Ticket", time: "12m ago", status: "Pending", color: "orange" },
                                            { name: "Campaign 'Fall'", time: "15m ago", status: "Sent", color: "purple" },
                                        ].map((item, i) => (
                                            <div key={i} className="flex items-center justify-between pb-3 border-b border-gray-50 last:border-0 last:pb-0">
                                                <div className="flex items-center gap-3">
                                                    <div className={`w-8 h-8 rounded-full bg-${item.color}-50 flex items-center justify-center text-${item.color}-600`}>
                                                        <MessageSquare className="w-3.5 h-3.5" />
                                                    </div>
                                                    <div>
                                                        <div className="text-sm font-bold text-gray-700">{item.name}</div>
                                                        <div className="text-[10px] text-gray-400">{item.time}</div>
                                                    </div>
                                                </div>
                                                <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full bg-${item.color}-50 text-${item.color}-600`}>
                                                    {item.status}
                                                </span>
                                            </div>
                                        ))}
                                    </div>
                                    <button className="w-full mt-4 py-2 text-xs font-bold text-gray-500 border border-gray-100 rounded-lg hover:bg-gray-50 transition-colors">
                                        View All Activity
                                    </button>
                                </div>
                            </div>
                        </div>

                        {/* Floating Tooltips Over Dashboard */}
                        <div className="absolute top-1/3 left-10 bg-white p-3 rounded-lg shadow-xl border border-blue-100 flex items-center gap-3 animate-bounce [animation-duration:3s]">
                            <div className="w-2 h-2 rounded-full bg-green-500"></div>
                            <div>
                                <p className="text-[10px] text-gray-400 font-bold uppercase">Real-Time</p>
                                <p className="text-sm font-bold text-gray-900">120 Users Active</p>
                            </div>
                        </div>
                    </div>
                </div>


                {/* Features Grid */}
                <div className="grid md:grid-cols-3 gap-6 animate-in slide-in-from-bottom duration-700 fade-in delay-300">
                    {features.map((feature, index) => (
                        <div
                            key={feature.id}
                            onMouseEnter={() => setActiveFeature(index)}
                            className={`
                                group p-6 rounded-2xl border transition-all duration-300 cursor-pointer
                                ${activeFeature === index
                                    ? 'bg-white shadow-xl scale-105 border-blue-100 relative z-10'
                                    : 'bg-white border-transparent hover:border-gray-100 hover:bg-gray-50'}
                            `}
                        >
                            <div className={`
                                w-12 h-12 rounded-xl flex items-center justify-center mb-4 transition-colors
                                ${activeFeature === index ? 'bg-blue-600 text-white' : 'bg-gray-100 text-gray-500'}
                            `}>
                                {feature.icon}
                            </div>
                            <h3 className={`text-xl font-bold mb-2 transition-colors ${activeFeature === index ? 'text-gray-900' : 'text-gray-700'}`}>
                                {feature.title}
                            </h3>
                            <p className="text-gray-500 text-sm leading-relaxed mb-4">
                                {feature.description}
                            </p>
                            <div className={`
                                flex items-center gap-2 text-sm font-bold text-blue-600 transition-all duration-300
                                ${activeFeature === index ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-2'}
                            `}>
                                Learn More <ArrowRight className="w-4 h-4" />
                            </div>
                        </div>
                    ))}
                </div>

                <div className="mt-16 text-center animate-in fade-in duration-700 delay-500">
                    <a href="#" className="inline-flex items-center gap-2 text-white bg-blue-600 hover:bg-blue-700 px-8 py-4 rounded-full font-bold transition-all shadow-lg shadow-blue-200 hover:shadow-blue-300 transform hover:-translate-y-1">
                        Explore Full Analytics <ArrowRight className="w-4 h-4" />
                    </a>
                </div>
            </div>
        </section>
    );
}
