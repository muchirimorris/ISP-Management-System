"use client";

import { useState } from "react";
import { Plus, Wifi, Check, MoreVertical } from "lucide-react";
import PackageForm from "@/components/forms/PackageForm";
import useISPStore from "@/store/useISPStore";

export default function PackagesPage() {
    const packages = useISPStore((state) => state.packages);
    const [isFormOpen, setIsFormOpen] = useState(false);

    return (
        <div className="space-y-6 max-w-7xl mx-auto pb-10">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                    <h1 className="text-2xl font-bold text-slate-900 dark:text-white mb-1">Internet Packages</h1>
                    <p className="text-slate-500 dark:text-slate-400">Manage your subscription plans and pricing</p>
                </div>
                <button
                    onClick={() => setIsFormOpen(true)}
                    className="flex items-center gap-2 bg-primary-600 hover:bg-primary-700 text-white px-4 py-2 rounded-lg font-medium transition-colors shadow-sm"
                >
                    <Plus className="w-5 h-5" />
                    <span>New Package</span>
                </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mt-8">
                {packages.map((pkg) => (
                    <div
                        key={pkg.id}
                        className={`relative flex flex-col bg-white dark:bg-slate-800 rounded-2xl border ${pkg.recommended ? "border-primary-500 ring-1 ring-primary-500" : "border-slate-200 dark:border-slate-700"} shadow-sm overflow-hidden`}
                    >
                        {pkg.recommended && (
                            <div className="bg-primary-500 text-white text-xs font-bold text-center py-1 uppercase tracking-wider">
                                Most Popular
                            </div>
                        )}
                        <div className="p-6 flex-1 flex flex-col">
                            <div className="flex justify-between items-start mb-4">
                                <div className="w-12 h-12 rounded-xl bg-slate-50 dark:bg-slate-900 flex items-center justify-center border border-slate-100 dark:border-slate-700">
                                    <Wifi className="w-6 h-6 text-primary-500" />
                                </div>
                                <button className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-300">
                                    <MoreVertical className="w-5 h-5" />
                                </button>
                            </div>

                            <div className="mb-1">
                                <span className="inline-block px-2 text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-2">
                                    {pkg.type}
                                </span>
                                <h3 className="text-xl font-bold text-slate-900 dark:text-white">{pkg.name}</h3>
                            </div>

                            <div className="mb-4">
                                <span className="text-3xl font-bold text-slate-900 dark:text-white">{pkg.price}</span>
                                <span className="text-sm font-medium text-slate-500 dark:text-slate-400">/mo</span>
                            </div>

                            <div className="bg-slate-50 dark:bg-slate-900/50 rounded-lg p-3 mb-6 border border-slate-100 dark:border-slate-800 text-center">
                                <span className="font-bold text-primary-600 dark:text-primary-400 text-lg">{pkg.speed}</span>
                            </div>

                            <ul className="space-y-3 mb-6 flex-1">
                                {pkg.features.map((feature, idx) => (
                                    <li key={idx} className="flex items-start gap-3 text-sm text-slate-600 dark:text-slate-300">
                                        <Check className="w-5 h-5 text-emerald-500 shrink-0" />
                                        <span>{feature}</span>
                                    </li>
                                ))}
                            </ul>

                            <div className="mt-auto pt-4 border-t border-slate-100 dark:border-slate-700 flex justify-between items-center text-sm">
                                <span className="text-slate-500 dark:text-slate-400">Subscribers</span>
                                <span className="font-bold text-slate-900 dark:text-white">{pkg.activeSubscribers}</span>
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            <PackageForm isOpen={isFormOpen} onClose={() => setIsFormOpen(false)} />
        </div>
    );
}
