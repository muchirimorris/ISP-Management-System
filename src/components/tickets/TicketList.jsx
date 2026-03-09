import { Search, Filter, Plus } from "lucide-react";
import useISPStore from "@/store/useISPStore";

export default function TicketList() {
    const tickets = useISPStore((state) => state.tickets);

    return (
        <div className="bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 shadow-sm overflow-hidden">
            <div className="overflow-x-auto">
                <table className="w-full text-sm text-left">
                    <thead className="text-xs text-slate-500 uppercase bg-slate-50 dark:bg-slate-900/50 dark:text-slate-400 border-b border-slate-200 dark:border-slate-700">
                        <tr>
                            <th className="px-6 py-4 font-medium">Ticket ID</th>
                            <th className="px-6 py-4 font-medium">Customer</th>
                            <th className="px-6 py-4 font-medium">Reported Issue</th>
                            <th className="px-6 py-4 font-medium">Priority</th>
                            <th className="px-6 py-4 font-medium">Status</th>
                            <th className="px-6 py-4 font-medium">Assignee</th>
                            <th className="px-6 py-4 font-medium">Created Date</th>
                            <th className="px-6 py-4 font-medium text-right">Actions</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 dark:divide-slate-700">
                        {tickets.map((ticket) => (
                            <tr key={ticket.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors">
                                <td className="px-6 py-4 font-mono text-xs text-slate-500 dark:text-slate-400">
                                    {ticket.id}
                                </td>
                                <td className="px-6 py-4 font-medium text-slate-900 dark:text-white">
                                    {ticket.customer}
                                </td>
                                <td className="px-6 py-4 text-slate-700 dark:text-slate-300">
                                    {ticket.issue}
                                </td>
                                <td className="px-6 py-4 whitespace-nowrap">
                                    {ticket.priority === "Critical" && <span className="text-xs font-semibold text-red-700 bg-red-100 px-2.5 py-1 rounded-full dark:bg-red-900/30 dark:text-red-400">{ticket.priority}</span>}
                                    {ticket.priority === "High" && <span className="text-xs font-semibold text-orange-700 bg-orange-100 px-2.5 py-1 rounded-full dark:bg-orange-900/30 dark:text-orange-400">{ticket.priority}</span>}
                                    {ticket.priority === "Medium" && <span className="text-xs font-semibold text-blue-700 bg-blue-100 px-2.5 py-1 rounded-full dark:bg-blue-900/30 dark:text-blue-400">{ticket.priority}</span>}
                                    {ticket.priority === "Low" && <span className="text-xs font-semibold text-slate-700 bg-slate-100 px-2.5 py-1 rounded-full dark:bg-slate-800 dark:text-slate-400">{ticket.priority}</span>}
                                </td>
                                <td className="px-6 py-4 whitespace-nowrap">
                                    {ticket.status === "Open" && <span className="text-xs font-semibold text-blue-700 bg-blue-100 px-2.5 py-1 rounded-full dark:bg-blue-900/30 dark:text-blue-400">{ticket.status}</span>}
                                    {ticket.status === "In Progress" && <span className="text-xs font-semibold text-amber-700 bg-amber-100 px-2.5 py-1 rounded-full dark:bg-amber-900/30 dark:text-amber-400">{ticket.status}</span>}
                                    {ticket.status === "Resolved" && <span className="text-xs font-semibold text-emerald-700 bg-emerald-100 px-2.5 py-1 rounded-full dark:bg-emerald-900/30 dark:text-emerald-400">{ticket.status}</span>}
                                    {ticket.status === "Escalated" && <span className="text-xs font-semibold text-red-700 bg-red-100 px-2.5 py-1 rounded-full dark:bg-red-900/30 dark:text-red-400">{ticket.status}</span>}
                                </td>
                                <td className="px-6 py-4 text-slate-600 dark:text-slate-300">
                                    {ticket.assignee}
                                </td>
                                <td className="px-6 py-4 text-slate-500 dark:text-slate-400 text-xs">
                                    {ticket.date}
                                </td>
                                <td className="px-6 py-4 text-right">
                                    <button className="text-primary-600 hover:text-primary-700 dark:text-primary-400 dark:hover:text-primary-300 font-medium text-sm transition-colors mr-3">
                                        View
                                    </button>
                                    <button className="text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white font-medium text-sm transition-colors">
                                        Assign
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
            <div className="p-4 border-t border-slate-200 dark:border-slate-700 bg-slate-50/50 dark:bg-slate-800 flex justify-between items-center text-sm text-slate-500">
                <div>Showing 1 to 6 of 24 open tickets</div>
                <div className="flex gap-1">
                    <button className="px-3 py-1 border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 rounded-md hover:bg-slate-50 disabled:opacity-50">Prev</button>
                    <button className="px-3 py-1 bg-primary-600 text-white rounded-md">1</button>
                    <button className="px-3 py-1 border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 rounded-md hover:bg-slate-50">2</button>
                    <button className="px-3 py-1 border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 rounded-md hover:bg-slate-50 disabled:opacity-50">Next</button>
                </div>
            </div>
        </div>
    );
}
