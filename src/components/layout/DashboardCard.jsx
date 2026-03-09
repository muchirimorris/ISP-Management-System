export default function DashboardCard({ title, value, icon: Icon, trend, trendValue }) {
    const isPositive = trend === "up";

    return (
        <div className="bg-white dark:bg-slate-800 rounded-2xl p-6 border border-slate-200 dark:border-slate-700 shadow-sm hover:shadow-md transition-shadow">
            <div className="flex items-center justify-between mb-4">
                <h3 className="text-sm font-medium text-slate-500 dark:text-slate-400">{title}</h3>
                <div className="w-10 h-10 rounded-full bg-slate-50 dark:bg-slate-700/50 flex items-center justify-center">
                    <Icon className="w-5 h-5 text-primary-500 dark:text-primary-400" />
                </div>
            </div>
            <div>
                <div className="text-2xl font-bold text-slate-900 dark:text-white mb-1">
                    {value}
                </div>
                {trend && (
                    <div className="flex items-center gap-2 text-sm">
                        <span
                            className={`font-medium ${isPositive
                                    ? "text-emerald-600 dark:text-emerald-400"
                                    : "text-red-600 dark:text-red-400"
                                }`}
                        >
                            {isPositive ? "+" : "-"}{trendValue}
                        </span>
                        <span className="text-slate-500 dark:text-slate-400">from last month</span>
                    </div>
                )}
            </div>
        </div>
    );
}
