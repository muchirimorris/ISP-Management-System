"use client";

import Link from "next/link";
import { Globe, ArrowRight, CheckCircle2 } from "lucide-react";

export default function SignupPage() {
    return (
        <div className="flex min-h-screen bg-slate-50 dark:bg-slate-900">
            {/* Left side - Form */}
            <div className="flex-1 flex flex-col justify-center px-6 py-12 lg:px-20 xl:px-32">
                <div className="w-full max-w-md mx-auto">
                    <Link href="/" className="inline-flex items-center gap-2 mb-10">
                        <div className="w-8 h-8 rounded-lg bg-primary-600 flex items-center justify-center">
                            <Globe className="w-5 h-5 text-white" />
                        </div>
                        <span className="font-bold text-xl tracking-tight text-slate-900 dark:text-white">Netlink SaaS</span>
                    </Link>

                    <h2 className="text-3xl font-extrabold text-slate-900 dark:text-white mb-2 tracking-tight">Create your ISP Account</h2>
                    <p className="text-slate-500 dark:text-slate-400 mb-8">Start your free 14-day trial. No credit card required.</p>

                    <form className="space-y-5">
                        <div>
                            <label htmlFor="company" className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">Company Name</label>
                            <input
                                id="company"
                                type="text"
                                required
                                className="w-full px-4 py-3 border border-slate-300 dark:border-slate-700 rounded-xl bg-white dark:bg-slate-800 text-slate-900 dark:text-white focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none transition-all"
                                placeholder="GlobalLink Fiber"
                            />
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                            <div>
                                <label htmlFor="firstName" className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">First Name</label>
                                <input
                                    id="firstName"
                                    type="text"
                                    required
                                    className="w-full px-4 py-3 border border-slate-300 dark:border-slate-700 rounded-xl bg-white dark:bg-slate-800 text-slate-900 dark:text-white focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none transition-all"
                                    placeholder="John"
                                />
                            </div>
                            <div>
                                <label htmlFor="lastName" className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">Last Name</label>
                                <input
                                    id="lastName"
                                    type="text"
                                    required
                                    className="w-full px-4 py-3 border border-slate-300 dark:border-slate-700 rounded-xl bg-white dark:bg-slate-800 text-slate-900 dark:text-white focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none transition-all"
                                    placeholder="Doe"
                                />
                            </div>
                        </div>

                        <div>
                            <label htmlFor="email" className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">Work Email</label>
                            <input
                                id="email"
                                type="email"
                                autoComplete="email"
                                required
                                className="w-full px-4 py-3 border border-slate-300 dark:border-slate-700 rounded-xl bg-white dark:bg-slate-800 text-slate-900 dark:text-white focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none transition-all"
                                placeholder="john@globallink.com"
                            />
                        </div>

                        <div>
                            <label htmlFor="password" className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">Create Password</label>
                            <input
                                id="password"
                                type="password"
                                required
                                className="w-full px-4 py-3 border border-slate-300 dark:border-slate-700 rounded-xl bg-white dark:bg-slate-800 text-slate-900 dark:text-white focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none transition-all"
                                placeholder="Minimum 8 characters"
                            />
                        </div>

                        <Link href="/dashboard" className="w-full flex justify-center items-center gap-2 py-3 px-4 mt-2 border border-transparent rounded-xl shadow-sm text-sm font-semibold text-white bg-primary-600 hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500 transition-colors">
                            Create Account
                            <ArrowRight className="w-4 h-4" />
                        </Link>
                    </form>

                    <p className="mt-8 text-center text-sm text-slate-600 dark:text-slate-400">
                        Already have an account?{' '}
                        <Link href="/auth/login" className="font-semibold text-primary-600 hover:text-primary-500 dark:text-primary-400">
                            Sign in
                        </Link>
                    </p>
                </div>
            </div>

            {/* Right side - Features list */}
            <div className="hidden lg:flex w-[45%] bg-slate-100 dark:bg-slate-800 border-l border-slate-200 dark:border-slate-700 p-20 flex-col justify-center">
                <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-8">What you get on the trial</h3>

                <div className="space-y-6">
                    {[
                        "Full access to the CRM and automated billing modules",
                        "Import up to 1,000 existing customers instantly",
                        "Set up unlimited Internet Packages and Service Tiers",
                        "Access to the Network Mapping and Outage tool",
                        "24/7 technical onboarding support via live chat"
                    ].map((feature, i) => (
                        <div key={i} className="flex items-start gap-4">
                            <CheckCircle2 className="w-6 h-6 text-emerald-500 shrink-0 mt-0.5" />
                            <p className="text-lg text-slate-700 dark:text-slate-300 leading-relaxed">
                                {feature}
                            </p>
                        </div>
                    ))}
                </div>

                <div className="mt-16 pt-8 border-t border-slate-200 dark:border-slate-700">
                    <p className="text-slate-500 dark:text-slate-400 text-sm">
                        Trusted by over <strong className="text-slate-900 dark:text-white">2,000+</strong> local ISPs to manage their networks and customer base efficiently globally.
                    </p>
                </div>
            </div>
        </div>
    );
}
