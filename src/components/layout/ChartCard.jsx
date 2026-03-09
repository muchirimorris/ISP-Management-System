"use client";

import { useState, useEffect } from "react";

export default function ChartCard({ title, children }) {
    // Only render children after hydration to prevent Recharts mismatch errors
    const [isMounted, setIsMounted] = useState(false);

    useEffect(() => {
        setIsMounted(true);
    }, []);

    return (
        <div className="bg-white dark:bg-slate-800 rounded-2xl p-6 border border-slate-200 dark:border-slate-700 shadow-sm">
            <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-6 tracking-tight">
                {title}
            </h3>
            <div className="w-full h-72">
                {isMounted ? children : <div className="w-full h-full bg-slate-50 dark:bg-slate-800/50 animate-pulse rounded-lg flex items-center justify-center text-slate-400">Loading chart...</div>}
            </div>
        </div>
    );
}
