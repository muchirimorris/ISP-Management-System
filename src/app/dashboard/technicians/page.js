"use client";

import { useState } from "react";
import { Search, Plus } from "lucide-react";
import TechniciansTable from "@/components/tables/TechniciansTable";
import TechnicianForm from "@/components/forms/TechnicianForm";

export default function TechniciansPage() {
    const [isFormOpen, setIsFormOpen] = useState(false);

    return (
        <div className="space-y-6 max-w-7xl mx-auto pb-10">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                    <h1 className="text-2xl font-bold text-slate-900 dark:text-white mb-1">Field Technicians</h1>
                    <p className="text-slate-500 dark:text-slate-400">Manage your field team and assignments</p>
                </div>
                <button onClick={() => setIsFormOpen(true)} className="flex items-center gap-2 bg-primary-600 hover:bg-primary-700 text-white px-4 py-2 rounded-lg font-medium transition-colors shadow-sm">
                    <Plus className="w-5 h-5" />
                    <span>Add Technician</span>
                </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                <div className="bg-white dark:bg-slate-800 rounded-2xl p-6 border border-slate-200 dark:border-slate-700 shadow-sm flex items-center justify-between">
                    <div>
                        <h3 className="text-sm font-medium text-slate-500 dark:text-slate-400 mb-1">Total Technicians</h3>
                        <div className="text-3xl font-bold text-slate-900 dark:text-white">18</div>
                    </div>
                </div>
                <div className="bg-white dark:bg-slate-800 rounded-2xl p-6 border border-slate-200 dark:border-slate-700 shadow-sm flex items-center justify-between">
                    <div>
                        <h3 className="text-sm font-medium text-slate-500 dark:text-slate-400 mb-1">Currently Available</h3>
                        <div className="text-3xl font-bold text-emerald-600 dark:text-emerald-400">7</div>
                    </div>
                </div>
                <div className="bg-white dark:bg-slate-800 rounded-2xl p-6 border border-slate-200 dark:border-slate-700 shadow-sm flex items-center justify-between">
                    <div>
                        <h3 className="text-sm font-medium text-slate-500 dark:text-slate-400 mb-1">Busy / Dispatched</h3>
                        <div className="text-3xl font-bold text-amber-600 dark:text-amber-400">8</div>
                    </div>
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
                        placeholder="Search technicians by name, ID, or zone..."
                    />
                </div>
                <select className="px-4 py-2 border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-300 rounded-lg text-sm focus:outline-none focus:border-primary-500">
                    <option>All Zones</option>
                    <option>North District</option>
                    <option>South Park</option>
                    <option>Westside Suburbs</option>
                    <option>Downtown</option>
                </select>
                <select className="px-4 py-2 border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-300 rounded-lg text-sm focus:outline-none focus:border-primary-500">
                    <option>Any Status</option>
                    <option>Available</option>
                    <option>Busy</option>
                    <option>Off Duty</option>
                </select>
            </div>

            <TechniciansTable />

            <TechnicianForm isOpen={isFormOpen} onClose={() => setIsFormOpen(false)} />
        </div>
    );
}
