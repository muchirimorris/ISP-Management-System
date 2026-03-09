"use client";

import Link from "next/link";
import { ArrowRight, CheckCircle2, Globe, Shield, Zap, Server } from "lucide-react";

export default function LandingPage() {
    return (
        <div className="flex flex-col min-h-screen">
            {/* Navigation */}
            <header className="fixed w-full bg-white/80 dark:bg-slate-900/80 backdrop-blur-md z-50 border-b border-slate-200 dark:border-slate-800">
                <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                        <div className="w-8 h-8 rounded-lg bg-primary-600 flex items-center justify-center">
                            <Globe className="w-5 h-5 text-white" />
                        </div>
                        <span className="font-bold text-xl tracking-tight text-slate-900 dark:text-white">
                            Netlink SaaS
                        </span>
                    </div>
                    <nav className="hidden md:flex items-center gap-8">
                        <Link href="#features" className="text-sm font-medium text-slate-600 hover:text-primary-600 dark:text-slate-300 dark:hover:text-primary-400 transition-colors">Features</Link>
                        <Link href="#pricing" className="text-sm font-medium text-slate-600 hover:text-primary-600 dark:text-slate-300 dark:hover:text-primary-400 transition-colors">Pricing</Link>
                        <Link href="#testimonials" className="text-sm font-medium text-slate-600 hover:text-primary-600 dark:text-slate-300 dark:hover:text-primary-400 transition-colors">Customers</Link>
                    </nav>
                    <div className="flex items-center gap-4">
                        <Link href="/auth/login" className="text-sm font-medium text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white transition-colors">
                            Log in
                        </Link>
                        <Link href="/auth/signup" className="text-sm font-medium bg-primary-600 text-white px-5 py-2.5 rounded-lg hover:bg-primary-700 transition-colors shadow-sm">
                            Start Free Trial
                        </Link>
                    </div>
                </div>
            </header>

            <main className="flex-1 pt-20">
                {/* Hero Section */}
                <section className="relative overflow-hidden bg-slate-50 dark:bg-slate-900 pt-24 pb-32">
                    {/* Background decorative elements */}
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-primary-500/10 dark:bg-primary-500/5 blur-[100px] rounded-full pointer-events-none"></div>

                    <div className="max-w-7xl mx-auto px-6 relative z-10 text-center">
                        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-primary-50 dark:bg-primary-900/30 text-primary-600 dark:text-primary-400 text-sm font-medium mb-8 border border-primary-100 dark:border-primary-800/50">
                            <Zap className="w-4 h-4" />
                            <span>New: Automated Network Diagrams Release 2.0</span>
                        </div>
                        <h1 className="text-5xl md:text-7xl font-extrabold text-slate-900 dark:text-white mb-8 tracking-tight text-balance leading-tight">
                            The complete platform for <br />
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-600 to-purple-600 dark:from-primary-400 dark:to-purple-400">
                                Internet Service Providers
                            </span>
                        </h1>
                        <p className="text-lg md:text-xl text-slate-600 dark:text-slate-400 mb-10 max-w-3xl mx-auto text-balance">
                            Manage customers, automate billing, dispatch technicians, and monitor network health from a single, beautiful dashboard built for modern ISPs.
                        </p>
                        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                            <Link href="/auth/signup" className="w-full sm:w-auto flex items-center justify-center gap-2 bg-primary-600 text-white px-8 py-4 rounded-xl font-semibold text-lg hover:bg-primary-700 transition-all shadow-lg hover:shadow-primary-600/25 hover:-translate-y-0.5">
                                Start your 14-day free trial
                                <ArrowRight className="w-5 h-5" />
                            </Link>
                            <Link href="/dashboard" className="w-full sm:w-auto flex items-center justify-center gap-2 bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-slate-700 px-8 py-4 rounded-xl font-semibold text-lg hover:bg-slate-50 dark:hover:bg-slate-700 transition-all shadow-sm">
                                View Live Demo
                            </Link>
                        </div>
                    </div>

                    {/* Hero Image Mockup Placeholder */}
                    <div className="max-w-6xl mx-auto px-6 mt-20 relative z-10">
                        <div className="rounded-2xl border border-slate-200/50 dark:border-slate-700/50 bg-white/50 dark:bg-slate-800/50 p-2 shadow-2xl backdrop-blur-sm">
                            <div className="rounded-xl overflow-hidden border border-slate-200 dark:border-slate-700 bg-slate-100 dark:bg-slate-900 aspect-[16/9] flex items-center justify-center relative">
                                <div className="absolute inset-0 bg-gradient-to-br from-slate-100 to-slate-200 dark:from-slate-800 dark:to-slate-900 opacity-50"></div>
                                <div className="text-slate-400 dark:text-slate-500 font-medium z-10 flex flex-col items-center gap-4">
                                    <Server className="w-16 h-16 opacity-50" />
                                    <span>Dashboard Interface Preview</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Feature Highlights */}
                <section id="features" className="py-24 bg-white dark:bg-slate-950">
                    <div className="max-w-7xl mx-auto px-6">
                        <div className="text-center mb-16">
                            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white mb-4 tracking-tight">Everything you need to run your ISP</h2>
                            <p className="text-lg text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">Stop juggling multiple tools. Netlink brings your CRM, billing, helpdesk, and network monitoring into one cohesive platform.</p>
                        </div>

                        <div className="grid md:grid-cols-3 gap-8">
                            {[
                                { title: "Automated Billing", desc: "Generate invoices, collect payments automatically, and instantly suspend non-paying accounts.", icon: Globe, color: "bg-blue-100 text-blue-600 dark:bg-blue-900/30 dark:text-blue-400" },
                                { title: "Network Monitoring", desc: "Real-time outage detection, topology maps, and automated customer notifications when things go wrong.", icon: Server, color: "bg-purple-100 text-purple-600 dark:bg-purple-900/30 dark:text-purple-400" },
                                { title: "Field Operations", desc: "Dispatch technicians, track truck rolls, and manage inventory right from the integrated mobile view.", icon: Shield, color: "bg-emerald-100 text-emerald-600 dark:bg-emerald-900/30 dark:text-emerald-400" }
                            ].map((feature, i) => (
                                <div key={i} className="p-8 rounded-2xl bg-slate-50 dark:bg-slate-900 border border-slate-100 dark:border-slate-800 hover:shadow-lg transition-shadow">
                                    <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-6 ${feature.color}`}>
                                        <feature.icon className="w-6 h-6" />
                                    </div>
                                    <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-3">{feature.title}</h3>
                                    <p className="text-slate-600 dark:text-slate-400 leading-relaxed">{feature.desc}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* Pricing */}
                <section id="pricing" className="py-24 bg-slate-50 dark:bg-slate-900">
                    <div className="max-w-7xl mx-auto px-6">
                        <div className="text-center mb-16">
                            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white mb-4 tracking-tight">Simple, transparent pricing</h2>
                            <p className="text-lg text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">Pay for exactly what you need. No hidden fees or surprise overages.</p>
                        </div>

                        <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
                            {[
                                { name: "Starter", price: "$99", users: "Up to 500 Subscribers", features: ["Basic CRM", "Manual Billing", "Email Support", "1 Admin User"] },
                                { name: "Professional", price: "$249", users: "Up to 2,500 Subscribers", features: ["Advanced CRM", "Automated Billing", "Network Monitoring", "5 Admin Users", "Priority Support"], popular: true },
                                { name: "Enterprise", price: "$499", users: "Unlimited Subscribers", features: ["Everything in Pro", "API Access", "Custom Integrations", "Unlimited Admins", "24/7 Phone Support"] }
                            ].map((tier, i) => (
                                <div key={i} className={`relative flex flex-col p-8 rounded-3xl bg-white dark:bg-slate-800 border ${tier.popular ? "border-primary-500 shadow-xl shadow-primary-500/10 scale-105 z-10" : "border-slate-200 dark:border-slate-700 shadow-sm"}`}>
                                    {tier.popular && (
                                        <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-primary-500 text-white px-4 py-1 rounded-full text-sm font-bold tracking-wide uppercase">
                                            Most Popular
                                        </div>
                                    )}
                                    <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">{tier.name}</h3>
                                    <div className="mb-6">
                                        <span className="text-4xl font-extrabold text-slate-900 dark:text-white">{tier.price}</span>
                                        <span className="text-slate-500 dark:text-slate-400">/month</span>
                                    </div>
                                    <div className="text-sm font-medium text-slate-600 dark:text-slate-300 mb-8 pb-6 border-b border-slate-100 dark:border-slate-700">
                                        {tier.users}
                                    </div>
                                    <ul className="space-y-4 mb-8 flex-1">
                                        {tier.features.map((feature, idx) => (
                                            <li key={idx} className="flex items-start gap-3 text-slate-600 dark:text-slate-300">
                                                <CheckCircle2 className="w-5 h-5 text-emerald-500 shrink-0" />
                                                <span>{feature}</span>
                                            </li>
                                        ))}
                                    </ul>
                                    <button className={`w-full py-3 rounded-xl font-medium transition-colors ${tier.popular ? "bg-primary-600 hover:bg-primary-700 text-white" : "bg-slate-100 hover:bg-slate-200 dark:bg-slate-700 dark:hover:bg-slate-600 text-slate-900 dark:text-white"}`}>
                                        Get Started
                                    </button>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>
            </main>

            {/* Footer */}
            <footer className="bg-white dark:bg-slate-950 py-12 border-t border-slate-200 dark:border-slate-800">
                <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-6">
                    <div className="flex items-center gap-2">
                        <Globe className="w-6 h-6 text-primary-600" />
                        <span className="font-bold text-xl tracking-tight text-slate-900 dark:text-white">Netlink</span>
                    </div>
                    <p className="text-slate-500 dark:text-slate-400 text-sm">
                        © {new Date().getFullYear()} Netlink Software Inc. All rights reserved.
                    </p>
                </div>
            </footer>
        </div>
    );
}
