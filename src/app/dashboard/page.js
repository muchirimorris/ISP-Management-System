"use client";

import { Users, Wifi, CreditCard, Ticket } from "lucide-react";
import DashboardCard from "@/components/layout/DashboardCard";
import ChartCard from "@/components/layout/ChartCard";
import useISPStore from "@/store/useISPStore";
import {
    LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
    BarChart, Bar, Legend
} from "recharts";

const revenueData = [
    { name: "Jan", revenue: 4000, usage: 2400 },
    { name: "Feb", revenue: 4500, usage: 3100 },
    { name: "Mar", revenue: 4800, usage: 3500 },
    { name: "Apr", revenue: 5100, usage: 4200 },
    { name: "May", revenue: 5800, usage: 4800 },
    { name: "Jun", revenue: 6200, usage: 5300 },
    { name: "Jul", revenue: 7000, usage: 6100 },
];

const packageDistData = [
    { name: "Basic (10M)", users: 450 },
    { name: "Standard (25M)", users: 850 },
    { name: "Premium (50M)", users: 320 },
    { name: "Business (100M)", users: 150 },
];

export default function Dashboard() {
    const customers = useISPStore((state) => state.customers);
    const tickets = useISPStore((state) => state.tickets);

    // Derived states for the dashboard
    const openTicketsCount = tickets.filter(t => t.status === "Open" || t.status === "In Progress").length;
    const activeCustomers = customers.filter(c => c.status === "Active").length;

    return (
        <div className="space-y-6 max-w-7xl mx-auto pb-10">
            <div>
                <h1 className="text-2xl font-bold text-slate-900 dark:text-white mb-1">Overview</h1>
                <p className="text-slate-500 dark:text-slate-400">Welcome back. Here is what is happening with your network today.</p>
            </div>

            {/* Summary Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <DashboardCard
                    title="Total Customers"
                    value={customers.length.toLocaleString()}
                    icon={Users}
                    trend="up"
                    trendValue="12.5%"
                />
                <DashboardCard
                    title="Active Subscriptions"
                    value={activeCustomers.toLocaleString()}
                    icon={Wifi}
                    trend="up"
                    trendValue="8.2%"
                />
                <DashboardCard
                    title="Monthly Revenue"
                    value="$84,500"
                    icon={CreditCard}
                    trend="up"
                    trendValue="15.3%"
                />
                <DashboardCard
                    title="Open Tickets"
                    value={openTicketsCount.toString()}
                    icon={Ticket}
                    trend="down"
                    trendValue="4.1%"
                />
            </div>

            {/* Charts */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <ChartCard title="Revenue & Usage Trends">
                    <ResponsiveContainer width="100%" height="100%">
                        <LineChart
                            data={revenueData}
                            margin={{ top: 5, right: 30, left: 20, bottom: 5 }}
                        >
                            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                            <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: '#64748b' }} dy={10} />
                            <YAxis yAxisId="left" axisLine={false} tickLine={false} tick={{ fill: '#64748b' }} dx={-10} />
                            <YAxis yAxisId="right" orientation="right" axisLine={false} tickLine={false} tick={{ fill: '#64748b' }} dx={10} />
                            <Tooltip
                                contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                            />
                            <Legend wrapperStyle={{ paddingTop: '20px' }} />
                            <Line yAxisId="left" type="monotone" dataKey="revenue" name="Revenue ($)" stroke="#0ea5e9" strokeWidth={3} dot={{ r: 4, strokeWidth: 2 }} activeDot={{ r: 6 }} />
                            <Line yAxisId="right" type="monotone" dataKey="usage" name="Usage (TB)" stroke="#8b5cf6" strokeWidth={3} dot={{ r: 4, strokeWidth: 2 }} activeDot={{ r: 6 }} />
                        </LineChart>
                    </ResponsiveContainer>
                </ChartCard>

                <ChartCard title="Package Distribution">
                    <ResponsiveContainer width="100%" height="100%">
                        <BarChart
                            data={packageDistData}
                            margin={{ top: 5, right: 30, left: 20, bottom: 5 }}
                        >
                            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                            <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: '#64748b' }} dy={10} />
                            <YAxis axisLine={false} tickLine={false} tick={{ fill: '#64748b' }} dx={-10} />
                            <Tooltip
                                cursor={{ fill: 'rgba(226, 232, 240, 0.4)' }}
                                contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                            />
                            <Bar dataKey="users" name="Active Subscribers" fill="#3b82f6" radius={[4, 4, 0, 0]} />
                        </BarChart>
                    </ResponsiveContainer>
                </ChartCard>
            </div>

            {/* Recent Activity Mini-table */}
            <div className="bg-white dark:bg-slate-800 rounded-2xl p-6 border border-slate-200 dark:border-slate-700 shadow-sm mt-6">
                <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-6 tracking-tight">Recent Network Activity</h3>
                <div className="overflow-x-auto">
                    <table className="w-full text-sm text-left">
                        <thead className="text-xs text-slate-500 uppercase bg-slate-50 dark:bg-slate-900/50 dark:text-slate-400">
                            <tr>
                                <th className="px-6 py-3 rounded-tl-lg">Time</th>
                                <th className="px-6 py-3">Event</th>
                                <th className="px-6 py-3">Location</th>
                                <th className="px-6 py-3 rounded-tr-lg">Status</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100 dark:divide-slate-700">
                            <tr className="hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors">
                                <td className="px-6 py-4 whitespace-nowrap text-slate-500">10 mins ago</td>
                                <td className="px-6 py-4 font-medium text-slate-900 dark:text-white">Node 4 Offline</td>
                                <td className="px-6 py-4 text-slate-500">Downtown Area</td>
                                <td className="px-6 py-4">
                                    <span className="px-2.5 py-1 text-xs font-semibold text-red-700 bg-red-100 rounded-full dark:bg-red-900/30 dark:text-red-400">Critical</span>
                                </td>
                            </tr>
                            <tr className="hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors">
                                <td className="px-6 py-4 whitespace-nowrap text-slate-500">45 mins ago</td>
                                <td className="px-6 py-4 font-medium text-slate-900 dark:text-white">New Subscription</td>
                                <td className="px-6 py-4 text-slate-500">Westside Suburbs</td>
                                <td className="px-6 py-4">
                                    <span className="px-2.5 py-1 text-xs font-semibold text-emerald-700 bg-emerald-100 rounded-full dark:bg-emerald-900/30 dark:text-emerald-400">Success</span>
                                </td>
                            </tr>
                            <tr className="hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors">
                                <td className="px-6 py-4 whitespace-nowrap text-slate-500">2 hrs ago</td>
                                <td className="px-6 py-4 font-medium text-slate-900 dark:text-white">Maintenance Completed</td>
                                <td className="px-6 py-4 text-slate-500">North Hills</td>
                                <td className="px-6 py-4">
                                    <span className="px-2.5 py-1 text-xs font-semibold text-blue-700 bg-blue-100 rounded-full dark:bg-blue-900/30 dark:text-blue-400">Info</span>
                                </td>
                            </tr>
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
}
