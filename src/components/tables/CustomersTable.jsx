import useISPStore from "@/store/useISPStore";

export default function CustomersTable() {
    const customers = useISPStore((state) => state.customers);

    return (
        <div className="bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 shadow-sm overflow-hidden">
            <div className="overflow-x-auto">
                <table className="w-full text-sm text-left">
                    <thead className="text-xs text-slate-500 uppercase bg-slate-50 dark:bg-slate-900/50 dark:text-slate-400 border-b border-slate-200 dark:border-slate-700">
                        <tr>
                            <th className="px-6 py-4 font-medium">Customer</th>
                            <th className="px-6 py-4 font-medium">Location</th>
                            <th className="px-6 py-4 font-medium">Package</th>
                            <th className="px-6 py-4 font-medium">Status</th>
                            <th className="px-6 py-4 font-medium">Balance</th>
                            <th className="px-6 py-4 font-medium text-right">Actions</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 dark:divide-slate-700">
                        {customers.map((customer) => (
                            <tr key={customer.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors">
                                <td className="px-6 py-4 whitespace-nowrap">
                                    <div className="font-medium text-slate-900 dark:text-white">{customer.name}</div>
                                    <div className="text-xs text-slate-500">{customer.id}</div>
                                </td>
                                <td className="px-6 py-4 text-slate-600 dark:text-slate-300">{customer.location}</td>
                                <td className="px-6 py-4 text-slate-600 dark:text-slate-300">{customer.package}</td>
                                <td className="px-6 py-4 whitespace-nowrap">
                                    {customer.status === "Active" ? (
                                        <span className="px-2.5 py-1 text-xs font-semibold text-emerald-700 bg-emerald-100 rounded-full dark:bg-emerald-900/30 dark:text-emerald-400">
                                            Active
                                        </span>
                                    ) : (
                                        <span className="px-2.5 py-1 text-xs font-semibold text-red-700 bg-red-100 rounded-full dark:bg-red-900/30 dark:text-red-400">
                                            Suspended
                                        </span>
                                    )}
                                </td>
                                <td className="px-6 py-4 font-medium text-slate-900 dark:text-slate-100">{customer.balance}</td>
                                <td className="px-6 py-4 text-right">
                                    <button className="text-primary-600 hover:text-primary-700 dark:text-primary-400 dark:hover:text-primary-300 font-medium text-sm transition-colors mr-3">
                                        View
                                    </button>
                                    <button className="text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white font-medium text-sm transition-colors">
                                        Edit
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
            <div className="p-4 border-t border-slate-200 dark:border-slate-700 flex items-center justify-between text-sm text-slate-500">
                <div>Showing 1 to 6 of 1,770 entries</div>
                <div className="flex gap-1">
                    <button className="px-3 py-1 border border-slate-200 dark:border-slate-700 rounded-md hover:bg-slate-50 dark:hover:bg-slate-800 disabled:opacity-50">Prev</button>
                    <button className="px-3 py-1 bg-primary-600 text-white rounded-md">1</button>
                    <button className="px-3 py-1 border border-slate-200 dark:border-slate-700 rounded-md hover:bg-slate-50 dark:hover:bg-slate-800">2</button>
                    <button className="px-3 py-1 border border-slate-200 dark:border-slate-700 rounded-md hover:bg-slate-50 dark:hover:bg-slate-800">3</button>
                    <span className="px-2 py-1">...</span>
                    <button className="px-3 py-1 border border-slate-200 dark:border-slate-700 rounded-md hover:bg-slate-50 dark:hover:bg-slate-800 disabled:opacity-50">Next</button>
                </div>
            </div>
        </div>
    );
}
