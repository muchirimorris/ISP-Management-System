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
        { id: "PKG-1", name: "Basic", speed: "10 Mbps", price: 19.99, type: "Residential", currentUsers: 450 },
        { id: "PKG-2", name: "Standard", speed: "25 Mbps", price: 29.99, type: "Residential", currentUsers: 850 },
        { id: "PKG-3", name: "Premium", speed: "50 Mbps", price: 49.99, type: "Residential", currentUsers: 320 },
        { id: "PKG-4", name: "Business", speed: "100 Mbps", price: 99.99, type: "Commercial", currentUsers: 150 },
    ],
    technicians: [
        { id: "TECH-01", name: "David Field", status: "On Duty", location: "Westside", jobs: 3 },
        { id: "TECH-02", name: "John Hardware", status: "Off Duty", location: "N/A", jobs: 0 },
        { id: "TECH-03", name: "Sarah Network", status: "On Duty", location: "Downtown", jobs: 1 },
    ],
    outages: [
        { id: "OUT-01", area: "North Hills", affected: 350, status: "Investigating", reportedAt: "1 hour ago", estimatedFix: "3 hours" },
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
    }))
}));

export default useISPStore;
