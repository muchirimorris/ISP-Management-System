"use client";

import Link from "next/link";
import { Globe, ArrowRight, ShieldCheck } from "lucide-react";

export default function LoginPage() {
    return (
        <div className="flex min-h-screen bg-slate-50 dark:bg-slate-900">
            {/* Left side - Form */}
            <div className="flex-1 flex flex-col justify-center px-6 py-12 lg:px-20 xl:px-32">
                <Link href="/" className="flex items-center gap-2 mb-12">
                    <div className="w-8 h-8 rounded-lg bg-primary-600 flex items-center justify-center">
                        <Globe className="w-5 h-5 text-white" />
                    </div>
                    <span className="font-bold text-xl tracking-tight text-slate-900 dark:text-white">Netlink SaaS</span>
                </Link>

                <div className="w-full max-w-sm mx-auto">
                    <h2 className="text-3xl font-extrabold text-slate-900 dark:text-white mb-2 tracking-tight">Welcome back</h2>
                    <p className="text-slate-500 dark:text-slate-400 mb-8">Sign in to manage your ISP network</p>

                    <form className="space-y-6">
                        <div>
                            <label htmlFor="email" className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">Email address</label>
                            <input
                                id="email"
                                name="email"
                                type="email"
                                autoComplete="email"
                                required
                                className="w-full px-4 py-3 border border-slate-300 dark:border-slate-700 rounded-xl bg-white dark:bg-slate-800 text-slate-900 dark:text-white focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none transition-all"
                                placeholder="admin@your-isp.com"
                            />
                        </div>

                        <div>
                            <div className="flex items-center justify-between mb-2">
                                <label htmlFor="password" className="block text-sm font-medium text-slate-700 dark:text-slate-300">Password</label>
                                <div className="text-sm">
                                    <a href="#" className="font-semibold text-primary-600 hover:text-primary-500 dark:text-primary-400">Forgot password?</a>
                                </div>
                            </div>
                            <input
                                id="password"
                                name="password"
                                type="password"
                                autoComplete="current-password"
                                required
                                className="w-full px-4 py-3 border border-slate-300 dark:border-slate-700 rounded-xl bg-white dark:bg-slate-800 text-slate-900 dark:text-white focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none transition-all"
                                placeholder="••••••••"
                            />
                        </div>

                        <div className="flex items-center">
                            <input
                                id="remember-me"
                                name="remember-me"
                                type="checkbox"
                                className="h-4 w-4 rounded border-slate-300 text-primary-600 focus:ring-primary-600 focus:ring-2 focus:ring-offset-2 focus:ring-offset-slate-50 dark:border-slate-700 dark:bg-slate-800"
                            />
                            <label htmlFor="remember-me" className="ml-3 block text-sm text-slate-700 dark:text-slate-300">
                                Remember my device
                            </label>
                        </div>

                        <Link href="/dashboard" className="w-full flex justify-center items-center gap-2 py-3 px-4 border border-transparent rounded-xl shadow-sm text-sm font-semibold text-white bg-primary-600 hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500 transition-colors">
                            Sign in to Dashboard
                            <ArrowRight className="w-4 h-4" />
                        </Link>
                    </form>

                    <p className="mt-8 text-center text-sm text-slate-600 dark:text-slate-400">
                        Not a customer yet?{' '}
                        <Link href="/auth/signup" className="font-semibold text-primary-600 hover:text-primary-500 dark:text-primary-400">
                            Start your 14-day free trial
                        </Link>
                    </p>
                </div>
            </div>

            {/* Right side - Image/Testimonial */}
            <div className="hidden lg:flex w-1/2 relative overflow-hidden bg-slate-900">
                <div className="absolute inset-0 bg-primary-600/20 mix-blend-multiply z-10 blur-3xl"></div>
                <div className="absolute inset-0 flex flex-col justify-between p-12 z-20">
                    <div className="flex items-center gap-2 self-end px-4 py-2 rounded-full bg-white/10 backdrop-blur-md text-white text-sm border border-white/20">
                        <ShieldCheck className="w-4 h-4 text-emerald-400" />
                        <span>Enterprise-grade Security</span>
                    </div>

                    <div className="bg-white/10 backdrop-blur-xl border border-white/20 p-8 rounded-2xl max-w-lg mb-12">
                        <p className="text-xl text-white font-medium italic mb-6 leading-relaxed">
                            "Switching our ISP management to Netlink SaaS helped us automate billing and reduce network downtime by 40% within the first three months."
                        </p>
                        <div className="flex items-center gap-4">
                            <div className="w-12 h-12 rounded-full bg-slate-200 flex items-center justify-center font-bold text-slate-800 text-lg">AJ</div>
                            <div>
                                <p className="text-white font-semibold">Amanda Jenkins</p>
                                <p className="text-white/70 text-sm">CEO, FiberFast Connect</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
