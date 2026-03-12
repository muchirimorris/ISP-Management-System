"use client";

import { useState } from "react";
import { AlertTriangle, Clock, MapPin, Users, Plus, Filter, Search } from "lucide-react";
import useISPStore from "@/store/useISPStore";
import OutageForm from "@/components/forms/OutageForm";

export default function OutagesPage() {
    const outages = useISPStore((state) => state.outages);
    const [isFormOpen, setIsFormOpen] = useState(false);

    return (
        <div className="space-y-6 max-w-7xl mx-auto pb-10">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                    <h1 className="text-2xl font-bold text-slate-900 dark:text-white mb-1">Network Outages</h1>
                    <p className="text-slate-500 dark:text-slate-400">Track and manage active service disruptions</p>
                </div>
                <button onClick={() => setIsFormOpen(true)} className="flex items-center gap-2 bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg font-medium transition-colors shadow-sm">
                    <AlertTriangle className="w-5 h-5" />
                    <span>Report Outage</span>
                </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                <div className="bg-white dark:bg-slate-800 rounded-2xl p-6 border border-red-200 dark:border-red-900/50 shadow-sm relative overflow-hidden">
                    <div className="absolute top-0 left-0 w-1 h-full bg-red-500"></div>
                    <h3 className="text-sm font-medium text-slate-500 dark:text-slate-400 mb-1">Active Outages</h3>
                    <div className="text-3xl font-bold text-red-600 dark:text-red-400">2</div>
                </div>
                <div className="bg-white dark:bg-slate-800 rounded-2xl p-6 border border-slate-200 dark:border-slate-700 shadow-sm">
                    <h3 className="text-sm font-medium text-slate-500 dark:text-slate-400 mb-1">Customers Impacted</h3>
                    <div className="text-3xl font-bold text-amber-600 dark:text-amber-400">575</div>
                </div>
                <div className="bg-white dark:bg-slate-800 rounded-2xl p-6 border border-slate-200 dark:border-slate-700 shadow-sm">
                    <h3 className="text-sm font-medium text-slate-500 dark:text-slate-400 mb-1">Avg Resolution Time</h3>
                    <div className="text-3xl font-bold text-emerald-600 dark:text-emerald-400">3h 45m</div>
                </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-3">
                <div className="relative flex-1">
                    <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
                        <Search className="w-4 h-4 text-slate-400" />
                    </div>
                    <input
                        type="text"
                        className="block w-full pl-10 pr-3 py-2 border border-slate-200 dark:border-slate-700 rounded-lg bg-white dark:bg-slate-800 text-sm placeholder-slate-400 dark:placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all"
                        placeholder="Search outages by area, ID, or keyword..."
                    />
                </div>
                <button className="flex items-center justify-center gap-2 px-4 py-2 border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-300 rounded-lg font-medium hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors">
                    <Filter className="w-4 h-4" />
                    <span>Filters</span>
                </button>
            </div>

            <div className="space-y-6">
                {outages.map((outage) => (
                    <div
                        key={outage.id}
                        className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 shadow-sm hover:shadow-md transition-shadow"
                    >
                        <div className="p-6 border-b border-slate-100 dark:border-slate-700/50 flex flex-col md:flex-row md:items-center justify-between gap-4">
                            <div className="flex items-start gap-4">
                                <div className={`w-12 h-12 rounded-xl flex items-center justify-center shrink-0 ${outage.status === "Investigating" ? "bg-red-100 text-red-600 dark:bg-red-900/30 dark:text-red-400" :
                                    outage.status === "In Progress" ? "bg-amber-100 text-amber-600 dark:bg-amber-900/30 dark:text-amber-400" :
                                        "bg-emerald-100 text-emerald-600 dark:bg-emerald-900/30 dark:text-emerald-400"
                                    }`}>
                                    <AlertTriangle className="w-6 h-6" />
                                </div>
                                <div>
                                    <div className="flex items-center gap-2 mb-1">
                                        <h2 className="text-xl font-bold text-slate-900 dark:text-white">{outage.area}</h2>
                                        {outage.status === "Investigating" && <span className="px-2.5 py-0.5 text-xs font-semibold text-red-700 bg-red-100 rounded-full dark:bg-red-900/30 dark:text-red-400 ml-2 animate-pulse">Investigating</span>}
                                        {outage.status === "In Progress" && <span className="px-2.5 py-0.5 text-xs font-semibold text-amber-700 bg-amber-100 rounded-full dark:bg-amber-900/30 dark:text-amber-400 ml-2">In Progress</span>}
                                        {outage.status === "Resolved" && <span className="px-2.5 py-0.5 text-xs font-semibold text-emerald-700 bg-emerald-100 rounded-full dark:bg-emerald-900/30 dark:text-emerald-400 ml-2">Resolved</span>}
                                    </div>
                                    <div className="text-sm text-slate-500 dark:text-slate-400 font-mono">{outage.id}</div>
                                </div>
                            </div>
                            <div className="flex items-center gap-6">
                                <div className="flex flex-col items-end">
                                    <span className="text-xs text-slate-500 dark:text-slate-400 uppercase font-semibold tracking-wider">Impact</span>
                                    <div className="flex items-center gap-1.5 text-slate-900 dark:text-white font-medium">
                                        <Users className="w-4 h-4 text-slate-400" />
                                        <span>~{outage.impact} Customers</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="p-6">
                            <p className="text-slate-700 dark:text-slate-300 mb-6 leading-relaxed">
                                {outage.description}
                            </p>

                            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
                                <div className="flex items-start gap-3 bg-slate-50 dark:bg-slate-900/50 p-3 rounded-lg border border-slate-100 dark:border-slate-800">
                                    <Clock className="w-5 h-5 text-slate-400 mt-0.5" />
                                    <div>
                                        <span className="block text-xs text-slate-500 uppercase font-semibold">Reported</span>
                                        <span className="block text-sm font-medium text-slate-900 dark:text-white">{outage.reported}</span>
                                    </div>
                                </div>
                                <div className="flex items-start gap-3 bg-slate-50 dark:bg-slate-900/50 p-3 rounded-lg border border-slate-100 dark:border-slate-800">
                                    <Clock className="w-5 h-5 text-primary-500 mt-0.5" />
                                    <div>
                                        <span className="block text-xs text-slate-500 uppercase font-semibold">Expected Resolution</span>
                                        <span className="block text-sm font-medium text-slate-900 dark:text-white">{outage.expectedResolution}</span>
                                    </div>
                                </div>
                                <div className="flex items-start gap-3 bg-slate-50 dark:bg-slate-900/50 p-3 rounded-lg border border-slate-100 dark:border-slate-800">
                                    <MapPin className="w-5 h-5 text-slate-400 mt-0.5" />
                                    <div>
                                        <span className="block text-xs text-slate-500 uppercase font-semibold">Region</span>
                                        <span className="block text-sm font-medium text-slate-900 dark:text-white">{outage.area}</span>
                                    </div>
                                </div>
                            </div>

                            <div className="mt-6 pt-6 border-t border-slate-100 dark:border-slate-800 flex justify-end gap-3">
                                <button className="px-4 py-2 text-sm font-medium text-slate-700 dark:text-slate-300 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors">
                                    Notify Customers
                                </button>
                                <button className="px-4 py-2 text-sm font-medium text-white bg-primary-600 rounded-lg hover:bg-primary-700 transition-colors shadow-sm">
                                    Update Status
                                </button>
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            <OutageForm isOpen={isFormOpen} onClose={() => setIsFormOpen(false)} />
        </div>
    );
}
