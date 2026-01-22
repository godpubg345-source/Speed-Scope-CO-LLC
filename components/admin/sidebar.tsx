"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
    LayoutDashboard,
    FileText,
    Wallet,
    Ship,
    Settings,
    LogOut,
    ChevronRight
} from "lucide-react";
import { cn } from "@/lib/utils";

const menuItems = [
    { icon: LayoutDashboard, label: "Overview", href: "/admin" },
    { icon: Ship, label: "Shipments", href: "/admin/shipments" },
    { icon: FileText, label: "Invoices", href: "/admin/invoices" },
    { icon: Wallet, label: "Expenses", href: "/admin/expenses" },
    { icon: Settings, label: "Settings", href: "/admin/settings" },
];

export default function AdminSidebar() {
    const pathname = usePathname();

    return (
        <div className="w-72 h-screen border-r border-slate-100 bg-white flex flex-col p-8 sticky top-0 shadow-[4px_0_24px_rgba(0,0,0,0.02)]">
            <div className="flex items-center gap-3 mb-16 px-2">
                <div className="w-10 h-10 rounded-xl bg-slate-900 flex items-center justify-center">
                    <Ship className="w-6 h-6 text-white" />
                </div>
                <span className="font-outfit font-black text-xl text-slate-900 tracking-tight">OFS ADMIN</span>
            </div>

            <nav className="flex-1 space-y-1.5 focus-visible:outline-none">
                {menuItems.map((item) => {
                    const isActive = pathname === item.href;
                    return (
                        <Link
                            key={item.label}
                            href={item.href}
                            className={cn(
                                "flex items-center justify-between group px-5 py-3.5 rounded-2xl transition-all duration-300",
                                isActive
                                    ? "bg-slate-900 text-white shadow-xl shadow-slate-900/10 scale-[1.02]"
                                    : "text-slate-400 hover:text-slate-900 hover:bg-slate-50"
                            )}
                        >
                            <div className="flex items-center gap-4">
                                <item.icon className={cn("w-5 h-5", isActive ? "text-accent" : "group-hover:text-accent transition-colors")} />
                                <span className="font-bold text-sm uppercase tracking-wide">{item.label}</span>
                            </div>
                            {isActive && <ChevronRight className="w-4 h-4 text-accent" />}
                        </Link>
                    );
                })}
            </nav>

            <div className="mt-auto pt-8 border-t border-slate-50">
                <button className="flex items-center gap-4 px-5 py-4 w-full text-slate-400 hover:text-red-500 hover:bg-red-50/50 rounded-2xl transition-all font-bold text-sm uppercase tracking-widest">
                    <LogOut className="w-5 h-5" />
                    <span>Sign Out</span>
                </button>
            </div>
        </div>
    );
}
