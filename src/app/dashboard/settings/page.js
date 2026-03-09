import { Save, User, Bell, Shield, Server, CreditCard } from "lucide-react";

export default function SettingsPage() {
    return (
        <div className="space-y-6 max-w-5xl mx-auto pb-10">
            <div>
                <h1 className="text-2xl font-bold text-slate-900 dark:text-white mb-1">System Settings</h1>
                <p className="text-slate-500 dark:text-slate-400">Configure your ISP platform preferences</p>
            </div>

            <div className="flex flex-col md:flex-row gap-8 mt-8">
                <div className="w-full md:w-64 shrink-0">
                    <nav className="flex flex-col space-y-1">
                        <button className="flex items-center gap-3 px-3 py-2.5 bg-primary-50 dark:bg-primary-500/10 text-primary-600 dark:text-primary-500 rounded-lg font-medium text-sm transition-colors text-left">
                            <Server className="w-4 h-4" />
                            <span>General Settings</span>
                        </button>
                        <button className="flex items-center gap-3 px-3 py-2.5 text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800 hover:text-slate-900 dark:hover:text-white rounded-lg font-medium text-sm transition-colors text-left">
                            <User className="w-4 h-4" />
                            <span>User Management</span>
                        </button>
                        <button className="flex items-center gap-3 px-3 py-2.5 text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800 hover:text-slate-900 dark:hover:text-white rounded-lg font-medium text-sm transition-colors text-left">
                            <Bell className="w-4 h-4" />
                            <span>Notifications</span>
                        </button>
                        <button className="flex items-center gap-3 px-3 py-2.5 text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800 hover:text-slate-900 dark:hover:text-white rounded-lg font-medium text-sm transition-colors text-left">
                            <Shield className="w-4 h-4" />
                            <span>Security</span>
                        </button>
                        <button className="flex items-center gap-3 px-3 py-2.5 text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800 hover:text-slate-900 dark:hover:text-white rounded-lg font-medium text-sm transition-colors text-left">
                            <CreditCard className="w-4 h-4" />
                            <span>Billing & API</span>
                        </button>
                    </nav>
                </div>

                <div className="flex-1 space-y-6">
                    <div className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 shadow-sm overflow-hidden">
                        <div className="p-6 border-b border-slate-200 dark:border-slate-700">
                            <h2 className="text-lg font-bold text-slate-900 dark:text-white">General Information</h2>
                            <p className="text-sm text-slate-500 dark:text-slate-400">Basic information about your ISP</p>
                        </div>
                        <div className="p-6 space-y-6">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div>
                                    <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Company Name</label>
                                    <input type="text" defaultValue="Netlink ISP" className="w-full px-3 py-2 border border-slate-300 dark:border-slate-700 rounded-lg bg-white dark:bg-slate-900 disabled:opacity-50 text-slate-900 dark:text-white focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none transition-all" />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Support Email</label>
                                    <input type="email" defaultValue="support@netlink-isp.com" className="w-full px-3 py-2 border border-slate-300 dark:border-slate-700 rounded-lg bg-white dark:bg-slate-900 disabled:opacity-50 text-slate-900 dark:text-white focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none transition-all" />
                                </div>
                                <div className="md:col-span-2">
                                    <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Company Address</label>
                                    <input type="text" defaultValue="123 Tech Avenue, Silicon District, CA 94000" className="w-full px-3 py-2 border border-slate-300 dark:border-slate-700 rounded-lg bg-white dark:bg-slate-900 disabled:opacity-50 text-slate-900 dark:text-white focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none transition-all" />
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 shadow-sm overflow-hidden">
                        <div className="p-6 border-b border-slate-200 dark:border-slate-700">
                            <h2 className="text-lg font-bold text-slate-900 dark:text-white">System Preferences</h2>
                            <p className="text-sm text-slate-500 dark:text-slate-400">Configure global dashboard behavior</p>
                        </div>
                        <div className="p-6 space-y-6">
                            <div className="flex items-center justify-between">
                                <div>
                                    <h4 className="text-sm font-medium text-slate-900 dark:text-white">Dark Mode Preference</h4>
                                    <p className="text-sm text-slate-500 dark:text-slate-400">Force dark mode or use system default</p>
                                </div>
                                <select defaultValue="system" className="px-3 py-2 border border-slate-300 dark:border-slate-700 rounded-lg bg-white dark:bg-slate-900 text-slate-900 dark:text-white focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none transition-all">
                                    <option value="system">System Default</option>
                                    <option value="light">Light</option>
                                    <option value="dark">Dark</option>
                                </select>
                            </div>

                            <div className="flex items-center justify-between pt-4 border-t border-slate-200 dark:border-slate-700">
                                <div>
                                    <h4 className="text-sm font-medium text-slate-900 dark:text-white">Auto-refresh Dashboard</h4>
                                    <p className="text-sm text-slate-500 dark:text-slate-400">Refresh analytics data automatically</p>
                                </div>
                                <label className="relative inline-flex items-center cursor-pointer">
                                    <input type="checkbox" className="sr-only peer" defaultChecked />
                                    <div className="w-11 h-6 bg-slate-200 peer-focus:outline-none peer-focus:ring-2 peer-focus:ring-primary-500 rounded-full peer dark:bg-slate-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-slate-600 peer-checked:bg-primary-600"></div>
                                </label>
                            </div>

                            <div className="flex items-center justify-between pt-4 border-t border-slate-200 dark:border-slate-700">
                                <div>
                                    <h4 className="text-sm font-medium text-slate-900 dark:text-white">Maintenance Mode</h4>
                                    <p className="text-sm text-slate-500 dark:text-slate-400">Disable access for non-admin users</p>
                                </div>
                                <label className="relative inline-flex items-center cursor-pointer">
                                    <input type="checkbox" className="sr-only peer" />
                                    <div className="w-11 h-6 bg-slate-200 peer-focus:outline-none peer-focus:ring-2 peer-focus:ring-primary-500 rounded-full peer dark:bg-slate-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-slate-600 peer-checked:bg-red-600"></div>
                                </label>
                            </div>
                        </div>

                        <div className="p-4 bg-slate-50 dark:bg-slate-900/50 border-t border-slate-200 dark:border-slate-700 flex justify-end">
                            <button className="flex items-center gap-2 bg-primary-600 hover:bg-primary-700 text-white px-4 py-2 rounded-lg font-medium transition-colors shadow-sm">
                                <Save className="w-4 h-4" />
                                <span>Save Changes</span>
                            </button>
                        </div>
                    </div>

                    <div className="bg-white dark:bg-slate-800 rounded-2xl border border-primary-200 dark:border-primary-900/50 shadow-md overflow-hidden relative mt-8">
                        <div className="absolute top-0 left-0 w-1 h-full bg-primary-500"></div>
                        <div className="p-6 border-b border-primary-100 dark:border-primary-900/50 bg-primary-50 dark:bg-primary-900/10">
                            <h2 className="text-lg font-bold text-primary-900 dark:text-primary-100 flex items-center gap-2">
                                <CreditCard className="w-5 h-5 text-primary-600 dark:text-primary-400" />
                                SaaS Subscription & Billing
                            </h2>
                            <p className="text-sm text-primary-600 dark:text-primary-300">Manage your Netlink SaaS tier and payment methods</p>
                        </div>
                        <div className="p-6 space-y-6">
                            <div className="flex flex-col sm:flex-row sm:items-center justify-between p-4 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900/50 gap-4">
                                <div>
                                    <div className="flex items-center gap-3 mb-1">
                                        <span className="text-xl font-bold text-slate-900 dark:text-white">Professional Plan</span>
                                        <span className="px-2.5 py-0.5 text-xs font-semibold text-emerald-700 bg-emerald-100 rounded-full dark:bg-emerald-900/30 dark:text-emerald-400">Active</span>
                                    </div>
                                    <p className="text-sm text-slate-500 dark:text-slate-400">Up to 2,500 subscribers • $249.00/month</p>
                                </div>
                                <button className="whitespace-nowrap px-4 py-2 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 font-medium text-sm rounded-lg hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors shadow-sm">
                                    Change Plan
                                </button>
                            </div>

                            <div>
                                <h4 className="text-sm font-semibold text-slate-900 dark:text-white mb-3">Payment Method</h4>
                                <div className="flex items-center justify-between p-4 rounded-xl border border-slate-200 dark:border-slate-700">
                                    <div className="flex items-center gap-3">
                                        <div className="w-10 h-6 bg-slate-200 dark:bg-slate-700 rounded flex items-center justify-center text-[10px] font-bold text-slate-500 dark:text-slate-400">VISA</div>
                                        <div>
                                            <p className="text-sm font-medium text-slate-900 dark:text-white">Visa ending in 4242</p>
                                            <p className="text-xs text-slate-500 dark:text-slate-400">Expires 12/26</p>
                                        </div>
                                    </div>
                                    <button className="text-sm font-medium text-primary-600 hover:text-primary-700 dark:text-primary-400 transition-colors">Edit</button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
