import Sidebar from "@/components/layout/Sidebar";
import Navbar from "@/components/layout/Navbar";

export const metadata = {
    title: "Dashboard - Netlink ISP Platform",
    description: "Modern ISP Dashboard built with Next.js and Tailwind CSS",
};

export default function DashboardLayout({ children }) {
    return (
        <div className="flex h-screen overflow-hidden">
            <Sidebar />
            <div className="flex flex-col flex-1 overflow-hidden">
                <Navbar />
                <main className="flex-1 w-full overflow-y-auto p-6">
                    {children}
                </main>
            </div>
        </div>
    );
}
