import { create } from 'zustand';

const useISPStore = create((set) => ({
    customers: [
        { id: "CUS-1029", name: "Alice Johnson", location: "Downtown Heights", package: "Premium (50M)", status: "Active", balance: "$0.00" },
        { id: "CUS-1030", name: "Robert Smith", location: "Westside Suburbs", package: "Standard (25M)", status: "Active", balance: "$45.00" },
        { id: "CUS-1031", name: "TechCorp Inc.", location: "Business District", package: "Business (100M)", status: "Active", balance: "$0.00" },
        { id: "CUS-1032", name: "Maria Garcia", location: "North Hills", package: "Basic (10M)", status: "Suspended", balance: "$120.00" },
        { id: "CUS-1033", name: "James Williams", location: "Eastgate", package: "Standard (25M)", status: "Active", balance: "$0.00" },
        { id: "CUS-1034", name: "Linda Brown", location: "South Park", package: "Premium (50M)", status: "Active", balance: "$15.00" },
    ],
    payments: [
        { id: "TXN-7829", customer: "Alice Johnson", amount: "$49.99", date: "Oct 24, 2023", method: "M-Pesa", status: "Completed" },
        { id: "TXN-7830", customer: "Robert Smith", amount: "$29.99", date: "Oct 24, 2023", method: "Credit Card", status: "Completed" },
        { id: "TXN-7831", customer: "TechCorp Inc.", amount: "$149.99", date: "Oct 23, 2023", method: "Bank Transfer", status: "Completed" },
        { id: "TXN-7832", customer: "Maria Garcia", amount: "$29.99", date: "Oct 21, 2023", method: "M-Pesa", status: "Failed" },
        { id: "TXN-7833", customer: "James Williams", amount: "$49.99", date: "Oct 20, 2023", method: "M-Pesa", status: "Completed" },
        { id: "TXN-7834", customer: "Linda Brown", amount: "$79.99", date: "Oct 19, 2023", method: "Credit Card", status: "Pending" },
    ],
    tickets: [
        { id: "TCK-5092", customer: "Alice Johnson", issue: "Intermittent connection drops", status: "Open", priority: "High", assignedTo: "Unassigned", date: "2 hours ago" },
        { id: "TCK-5091", customer: "Robert Smith", issue: "Router replacement requested", status: "In Progress", priority: "Medium", assignedTo: "David Field", date: "5 hours ago" },
        { id: "TCK-5090", customer: "TechCorp Inc.", issue: "Static IP configuration", status: "Resolved", priority: "High", assignedTo: "Sarah Network", date: "1 day ago" },
    ],
    packages: [
        { id: "PKG-1", name: "Basic", speed: "10 Mbps", price: 19.99, type: "Residential", currentUsers: 450, activeSubscribers: 450, recommended: false, features: ["Unlimited Data", "Free Router", "24/7 Support"] },
        { id: "PKG-2", name: "Standard", speed: "25 Mbps", price: 29.99, type: "Residential", currentUsers: 850, activeSubscribers: 850, recommended: true, features: ["Unlimited Data", "Free Router", "Priority Support", "Public IPv4"] },
        { id: "PKG-3", name: "Premium", speed: "50 Mbps", price: 49.99, type: "Residential", currentUsers: 320, activeSubscribers: 320, recommended: false, features: ["Unlimited Data", "Free Wi-Fi 6 Router", "Priority Support", "Static IP"] },
        { id: "PKG-4", name: "Business", speed: "100 Mbps", price: 99.99, type: "Commercial", currentUsers: 150, activeSubscribers: 150, recommended: false, features: ["SLA Guarantee", "Dedicated Account Manager", "Free Wi-Fi 6 Router", "Multiple Static IPs"] },
    ],
    technicians: [
        { id: "TECH-01", name: "David Field", status: "On Duty", location: "Westside", jobs: 3 },
        { id: "TECH-02", name: "John Hardware", status: "Off Duty", location: "N/A", jobs: 0 },
        { id: "TECH-03", name: "Sarah Network", status: "On Duty", location: "Downtown", jobs: 1 },
    ],
    outages: [
        { id: "OUT-01", area: "North Hills", affected: 350, impact: 350, status: "Investigating", reportedAt: "1 hour ago", reported: "10:30 AM, Today", expectedResolution: "3 hours", description: "Multiple customers reporting lack of connectivity in the North Hills sector. Preliminary checks suggest a fiber cut on main trunk line A." },
        { id: "OUT-02", area: "Downtown Heights", affected: 225, impact: 225, status: "In Progress", reportedAt: "2 hours ago", reported: "09:15 AM, Today", expectedResolution: "1 hour", description: "Core router latency issues causing intermittent drops. Technicians are currently replacing the faulty routing module." },
    ],
    growthData: [
        { month: "Jan", acquired: 120, churned: 20 },
        { month: "Feb", acquired: 135, churned: 15 },
        { month: "Mar", acquired: 145, churned: 18 },
        { month: "Apr", acquired: 160, churned: 22 },
        { month: "May", acquired: 185, churned: 25 },
        { month: "Jun", acquired: 210, churned: 19 },
        { month: "Jul", acquired: 240, churned: 23 },
    ],
    revenueData: [
        { name: "Jan", month: "Jan", revenue: 40000, usage: 2400 },
        { name: "Feb", month: "Feb", revenue: 45000, usage: 3100 },
        { name: "Mar", month: "Mar", revenue: 48000, usage: 3500 },
        { name: "Apr", month: "Apr", revenue: 51000, usage: 4200 },
        { name: "May", month: "May", revenue: 58000, usage: 4800 },
        { name: "Jun", month: "Jun", revenue: 62000, usage: 5300 },
        { name: "Jul", month: "Jul", revenue: 70000, usage: 6100 },
    ],
    packageDistData: [
        { name: "Basic (10M)", value: 450, users: 450 },
        { name: "Standard (25M)", value: 850, users: 850 },
        { name: "Premium (50M)", value: 320, users: 320 },
        { name: "Business (100M)", value: 150, users: 150 },
    ],
    recentActivity: [
        { id: "ACT-1", time: "10 mins ago", event: "Node 4 Offline", location: "Downtown Area", status: "Critical" },
        { id: "ACT-2", time: "45 mins ago", event: "New Subscription", location: "Westside Suburbs", status: "Success" },
        { id: "ACT-3", time: "2 hrs ago", event: "Maintenance Completed", location: "North Hills", status: "Info" },
    ],

    addCustomer: (newCustomer) => set((state) => ({
        customers: [{
            ...newCustomer,
            id: `CUS-${1000 + state.customers.length + 35}`,
            status: "Active",
            balance: "$0.00"
        }, ...state.customers]
    })),

    addTicket: (newTicket) => set((state) => ({
        tickets: [{
            ...newTicket,
            id: `TCK-${5000 + state.tickets.length + 93}`,
            status: "Open",
            assignedTo: "Unassigned",
            date: "Just now"
        }, ...state.tickets]
    })),

    addPackage: (newPackage) => set((state) => ({
        packages: [...state.packages, {
            ...newPackage,
            id: `PKG-${state.packages.length + 1}`,
            currentUsers: 0,
            activeSubscribers: 0,
        }]
    })),

    addTechnician: (newTech) => set((state) => ({
        technicians: [...state.technicians, {
            ...newTech,
            id: `TECH-${String(state.technicians.length + 1).padStart(2, '0')}`,
            status: "Available",
            jobs: 0,
            assignedTickets: 0
        }]
    })),

    addOutage: (newOutage) => set((state) => ({
        outages: [{
            ...newOutage,
            id: `OUT-${String(state.outages.length + 1).padStart(2, '0')}`,
            status: "Investigating",
            reportedAt: "Just now",
            reported: "Just now"
        }, ...state.outages]
    })),

    addPayment: (newPayment) => set((state) => ({
        payments: [{
            ...newPayment,
            id: `TXN-${7800 + state.payments.length + 35}`,
            date: "Today",
            status: "Completed"
        }, ...state.payments]
    }))
}));

export default useISPStore;
