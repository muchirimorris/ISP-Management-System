import "./globals.css";
// import localFont from "next/font/local";

export const metadata = {
    title: "Netlink SaaS | ISP Management Platform",
    description: "Manage your ISP effectively with Netlink SaaS",
};

export default function RootLayout({ children }) {
    return (
        <html lang="en">
            <body className="antialiased font-sans text-slate-800 bg-slate-50 dark:bg-slate-900 dark:text-slate-100">
                {children}
            </body>
        </html>
    );
}
