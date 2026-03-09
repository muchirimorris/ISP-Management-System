"use client";

import { useEffect, useState } from "react";
import { Bell, Search, User, Sun, Moon, ChevronDown, Building2 } from "lucide-react";

export default function Navbar() {
    const [isDarkMode, setIsDarkMode] = useState(false);
    const [showOrgDropdown, setShowOrgDropdown] = useState(false);
    const [activeOrg, setActiveOrg] = useState("GlobalLink Fiber");
    const organizations = ["GlobalLink Fiber", "AccessNet ISP", "Metro Broadband"];

    useEffect(() => {
        // Check initial dark mode preference
        if (typeof window !== "undefined") {
            const isDark = document.documentElement.classList.contains("dark") ||
                (window.matchMedia("(prefers-color-scheme: dark)").matches && !localStorage.getItem("theme"));

            if (localStorage.getItem("theme") === "dark" || (!localStorage.getItem("theme") && isDark)) {
                setIsDarkMode(true);
                document.documentElement.classList.add("dark");
            }
        }
    }, []);

    const toggleDarkMode = () => {
        if (isDarkMode) {
            document.documentElement.classList.remove("dark");
            localStorage.setItem("theme", "light");
            setIsDarkMode(false);
        } else {
            document.documentElement.classList.add("dark");
            localStorage.setItem("theme", "dark");
            setIsDarkMode(true);
        }
    };

    return (
        <header className="h-16 bg-white/80 dark:bg-slate-900/80 backdrop-blur-md border-b border-slate-200 dark:border-slate-800 sticky top-0 z-30 transition-colors duration-300">
            <div className="flex items-center justify-between h-full px-6">
                <div className="flex items-center gap-6 flex-1">
                    {/* Organization Switcher (SaaS core feature) */}
                    <div className="relative">
                        <button
                            onClick={() => setShowOrgDropdown(!showOrgDropdown)}
                            className="flex items-center gap-2 px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors text-slate-700 dark:text-slate-200"
                        >
                            <div className="w-6 h-6 rounded bg-primary-100 dark:bg-primary-900/50 flex items-center justify-center text-primary-600 dark:text-primary-400">
                                <Building2 className="w-3.5 h-3.5" />
                            </div>
                            <span className="font-medium text-sm hidden sm:block">{activeOrg}</span>
                            <ChevronDown className="w-4 h-4 text-slate-400 ml-1" />
                        </button>

                        {showOrgDropdown && (
                            <div className="absolute top-12 left-0 w-56 bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 shadow-lg overflow-hidden z-50">
                                <div className="px-3 py-2 border-b border-slate-100 dark:border-slate-700 flex justify-between items-center text-xs font-semibold text-slate-500 uppercase tracking-wider">
                                    Select Organization
                                </div>
                                <div className="p-1">
                                    {organizations.map((org) => (
                                        <button
                                            key={org}
                                            onClick={() => { setActiveOrg(org); setShowOrgDropdown(false); }}
                                            className={`w-full text-left px-3 py-2 rounded-lg text-sm transition-colors ${activeOrg === org ? 'bg-primary-50 dark:bg-primary-900/20 text-primary-700 dark:text-primary-400 font-medium' : 'text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-700'}`}
                                        >
                                            {org}
                                        </button>
                                    ))}
                                    <div className="h-px bg-slate-100 dark:bg-slate-700 my-1"></div>
                                    <button className="w-full text-left px-3 py-2 rounded-lg text-sm text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors flex items-center gap-2">
                                        <span className="flex-1">Create New ISP...</span>
                                    </button>
                                </div>
                            </div>
                        )}
                    </div>
                    <div className="h-6 w-px bg-slate-200 dark:bg-slate-700 hidden sm:block"></div>
                    {/* Search Bar */}
                    <div className="relative w-full max-w-sm hidden md:block">
                        <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
                            <Search className="w-4 h-4 text-slate-400" />
                        </div>
                        <input
                            type="text"
                            className="block w-full pl-10 pr-3 py-2 border border-slate-200 dark:border-slate-700 rounded-lg bg-slate-50 dark:bg-slate-800 text-sm placeholder-slate-400 dark:placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all"
                            placeholder="Search customers, tickets, or packages..."
                        />
                    </div>
                </div>

                <div className="flex items-center gap-3">
                    <button
                        onClick={toggleDarkMode}
                        className="p-2 text-slate-500 hover:text-slate-700 dark:text-slate-400 dark:hover:text-slate-200 transition-colors rounded-full hover:bg-slate-100 dark:hover:bg-slate-800"
                        aria-label="Toggle Dark Mode"
                    >
                        {isDarkMode ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
                    </button>

                    <button className="relative p-2 text-slate-500 hover:text-slate-700 dark:text-slate-400 dark:hover:text-slate-200 transition-colors rounded-full hover:bg-slate-100 dark:hover:bg-slate-800">
                        <Bell className="w-5 h-5" />
                        <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full border-2 border-white dark:border-slate-900"></span>
                    </button>

                    <div className="h-8 w-px bg-slate-200 dark:bg-slate-700 mx-1"></div>

                    <div className="flex items-center gap-3 cursor-pointer pl-1 hover:bg-slate-50 dark:hover:bg-slate-800 p-1.5 rounded-xl transition-colors">
                        <div className="text-right hidden sm:block">
                            <p className="text-sm font-medium text-slate-700 dark:text-slate-200">Admin User</p>
                            <p className="text-xs text-slate-500 dark:text-slate-400">Netlink Account</p>
                        </div>
                        <div className="w-8 h-8 rounded-full bg-primary-100 dark:bg-primary-900/30 flex items-center justify-center border border-primary-200 dark:border-primary-800">
                            <User className="w-4 h-4 text-primary-600 dark:text-primary-400" />
                        </div>
                    </div>
                </div>
            </div>
        </header>
    );
}
