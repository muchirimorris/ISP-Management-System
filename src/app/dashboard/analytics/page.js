"use client";

import { Download, CalendarIcon } from "lucide-react";
import ChartCard from "@/components/layout/ChartCard";
import {
    AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
    BarChart, Bar, Legend, PieChart, Pie, Cell
} from "recharts";

const growthData = [
    { month: "Jan", acquired: 120, churned: 20 },
    { month: "Feb", acquired: 135, churned: 15 },
    { month: "Mar", acquired: 145, churned: 18 },
    { month: "Apr", acquired: 160, churned: 22 },
    { month: "May", acquired: 185, churned: 25 },
    { month: "Jun", acquired: 210, churned: 19 },
    { month: "Jul", acquired: 240, churned: 23 },
];

const revenueData = [
    { month: "Jan", revenue: 45000 },
    { month: "Feb", revenue: 48000 },
    { month: "Mar", revenue: 52000 },
    { month: "Apr", revenue: 55000 },
    { month: "May", revenue: 59000 },
    { month: "Jun", revenue: 64000 },
    { month: "Jul", revenue: 69000 },
];

const packageDistData = [
    { name: "Basic (10M)", value: 450 },
    { name: "Standard (25M)", value: 850 },
    { name: "Premium (50M)", value: 320 },
    { name: "Business (100M)", value: 150 },
];
const COLORS = ['#94a3b8', '#3b82f6', '#8b5cf6', '#0f172a'];

export default function AnalyticsPage() {
    return (
        <div className="space-y-6 max-w-7xl mx-auto pb-10">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                    <h1 className="text-2xl font-bold text-slate-900 dark:text-white mb-1">Analytics Dashboard</h1>
                    <p className="text-slate-500 dark:text-slate-400">Deep dive into your business metrics</p>
                </div>
                <div className="flex items-center gap-3">
                    <button className="flex items-center gap-2 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 px-4 py-2 rounded-lg font-medium transition-colors shadow-sm text-sm">
                        <CalendarIcon className="w-4 h-4" />
                        <span>Last 7 Months</span>
                    </button>
                    <button className="flex items-center gap-2 bg-primary-600 hover:bg-primary-700 text-white px-4 py-2 rounded-lg font-medium transition-colors shadow-sm text-sm">
                        <Download className="w-4 h-4" />
                        <span>Export Report</span>
                    </button>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-8">
                <ChartCard title="Customer Growth vs Churn">
                    <ResponsiveContainer width="100%" height="100%">
                        <AreaChart
                            data={growthData}
                            margin={{ top: 10, right: 30, left: 0, bottom: 0 }}
                        >
                            <defs>
                                <linearGradient id="colorAcquired" x1="0" y1="0" x2="0" y2="1">
                                    <stop offset="5%" stopColor="#10b981" stopOpacity={0.3} />
                                    <stop offset="95%" stopColor="#10b981" stopOpacity={0} />
                                </linearGradient>
                                <linearGradient id="colorChurned" x1="0" y1="0" x2="0" y2="1">
                                    <stop offset="5%" stopColor="#ef4444" stopOpacity={0.3} />
                                    <stop offset="95%" stopColor="#ef4444" stopOpacity={0} />
                                </linearGradient>
                            </defs>
                            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                            <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fill: '#64748b' }} dy={10} />
                            <YAxis axisLine={false} tickLine={false} tick={{ fill: '#64748b' }} dx={-10} />
                            <Tooltip contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }} />
                            <Legend wrapperStyle={{ paddingTop: '20px' }} />
                            <Area type="monotone" dataKey="acquired" name="New Customers" stroke="#10b981" fillOpacity={1} fill="url(#colorAcquired)" strokeWidth={3} />
                            <Area type="monotone" dataKey="churned" name="Churned Customers" stroke="#ef4444" fillOpacity={1} fill="url(#colorChurned)" strokeWidth={3} />
                        </AreaChart>
                    </ResponsiveContainer>
                </ChartCard>

                <ChartCard title="Total Revenue Growth ($)">
                    <ResponsiveContainer width="100%" height="100%">
                        <BarChart
                            data={revenueData}
                            margin={{ top: 10, right: 30, left: 0, bottom: 0 }}
                        >
                            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                            <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fill: '#64748b' }} dy={10} />
                            <YAxis axisLine={false} tickLine={false} tick={{ fill: '#64748b' }} dx={-10} />
                            <Tooltip cursor={{ fill: 'rgba(226, 232, 240, 0.4)' }} contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }} />
                            <Bar dataKey="revenue" name="Revenue" fill="#0ea5e9" radius={[4, 4, 0, 0]} />
                        </BarChart>
                    </ResponsiveContainer>
                </ChartCard>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="lg:col-span-1">
                    <ChartCard title="Package Distribution">
                        <ResponsiveContainer width="100%" height={260}>
                            <PieChart>
                                <Pie
                                    data={packageDistData}
                                    cx="50%"
                                    cy="45%"
                                    innerRadius={60}
                                    outerRadius={90}
                                    paddingAngle={5}
                                    dataKey="value"
                                >
                                    {packageDistData.map((entry, index) => (
                                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                                    ))}
                                </Pie>
                                <Tooltip contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }} />
                                <Legend verticalAlign="bottom" height={36} />
                            </PieChart>
                        </ResponsiveContainer>
                    </ChartCard>
                </div>

                <div className="lg:col-span-2 bg-white dark:bg-slate-800 rounded-2xl p-6 border border-slate-200 dark:border-slate-700 shadow-sm">
                    <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-6 tracking-tight">Key Performance Indicators</h3>
                    <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
                        <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-100 dark:border-slate-800 space-y-2">
                            <span className="text-sm font-medium text-slate-500 uppercase">ARPU</span>
                            <div className="text-2xl font-bold text-slate-900 dark:text-white">$45.50</div>
                            <div className="text-xs font-medium text-emerald-600 flex items-center">+2.4% vs last mo</div>
                        </div>
                        <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-100 dark:border-slate-800 space-y-2">
                            <span className="text-sm font-medium text-slate-500 uppercase">Churn Rate</span>
                            <div className="text-2xl font-bold text-slate-900 dark:text-white">1.2%</div>
                            <div className="text-xs font-medium text-emerald-600 flex items-center">-0.3% vs last mo</div>
                        </div>
                        <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-100 dark:border-slate-800 space-y-2">
                            <span className="text-sm font-medium text-slate-500 uppercase">CAC</span>
                            <div className="text-2xl font-bold text-slate-900 dark:text-white">$120.00</div>
                            <div className="text-xs font-medium text-red-600 flex items-center">+5.1% vs last mo</div>
                        </div>
                        <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-100 dark:border-slate-800 space-y-2">
                            <span className="text-sm font-medium text-slate-500 uppercase">LTV</span>
                            <div className="text-2xl font-bold text-slate-900 dark:text-white">$1,850</div>
                            <div className="text-xs font-medium text-emerald-600 flex items-center">+4.5% vs last mo</div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
