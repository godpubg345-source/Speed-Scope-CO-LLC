"use client";

import { Bell, Search, User } from "lucide-react";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function AdminTopNav() {
    const [notificationsOpen, setNotificationsOpen] = useState(false);
    const notifications = [
        { id: 1, title: "New Shipment", desc: "SHP-001 has been picked up in Dubai.", time: "2m ago" },
        { id: 2, title: "Invoice Paid", desc: "Invoice #1022 for $4,500 was paid.", time: "1h ago" },
        { id: 3, title: "System Update", desc: "Route optimization engine updated.", time: "5h ago" }
    ];

    return (
        <header className="h-20 border-b border-slate-100 bg-white/80 backdrop-blur-md flex items-center justify-between px-10 sticky top-0 z-40">
            <div className="relative w-96 group">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 group-focus-within:text-primary transition-colors" />
                <input
                    type="text"
                    placeholder="Search shipments, invoices, clients..."
                    className="w-full bg-slate-50 border-none rounded-xl py-2.5 pl-12 pr-4 text-sm font-medium focus:ring-2 focus:ring-primary/20 transition-all placeholder:text-slate-300"
                />
            </div>

            <div className="flex items-center gap-6">
                <div className="relative">
                    <button
                        onClick={() => setNotificationsOpen(!notificationsOpen)}
                        className="w-10 h-10 rounded-xl bg-slate-50 flex items-center justify-center text-slate-500 hover:text-primary hover:bg-slate-100 transition-all relative"
                    >
                        <Bell className="w-5 h-5" />
                        <span className="absolute top-2 right-2 w-2 h-2 bg-accent rounded-full border-2 border-white" />
                    </button>

                    <AnimatePresence>
                        {notificationsOpen && (
                            <motion.div
                                initial={{ opacity: 0, y: 10, scale: 0.95 }}
                                animate={{ opacity: 1, y: 0, scale: 1 }}
                                exit={{ opacity: 0, y: 10, scale: 0.95 }}
                                className="absolute right-0 mt-4 w-80 bg-white border border-slate-100 shadow-2xl rounded-3xl overflow-hidden z-50 p-4"
                            >
                                <div className="flex items-center justify-between mb-4 px-2">
                                    <h4 className="font-outfit font-black text-slate-900 text-sm uppercase tracking-widest">Notifications</h4>
                                    <span className="text-[10px] font-black text-primary cursor-pointer hover:underline uppercase">Mark all read</span>
                                </div>
                                <div className="space-y-2">
                                    {notifications.map((n) => (
                                        <div key={n.id} className="p-4 rounded-2xl hover:bg-slate-50 transition-colors cursor-pointer group">
                                            <div className="flex justify-between items-start mb-1">
                                                <h5 className="text-sm font-black text-slate-900 group-hover:text-primary transition-colors">{n.title}</h5>
                                                <span className="text-[10px] text-slate-300 font-bold">{n.time}</span>
                                            </div>
                                            <p className="text-xs text-slate-500 font-medium">{n.desc}</p>
                                        </div>
                                    ))}
                                </div>
                                <button className="w-full text-center py-3 mt-4 text-[10px] font-black text-slate-400 border-t border-slate-50 hover:text-slate-900 uppercase tracking-[0.2em] transition-colors">
                                    View All Activity
                                </button>
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>

                <div className="h-8 w-[1px] bg-slate-100" />

                <div className="flex items-center gap-3 pl-2">
                    <div className="text-right hidden sm:block">
                        <p className="text-sm font-black text-slate-900 leading-none mb-1">Admin User</p>
                        <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Administrator</p>
                    </div>
                    <div className="w-10 h-10 rounded-xl bg-slate-900 flex items-center justify-center text-white">
                        <User className="w-5 h-5" />
                    </div>
                </div>
            </div>
        </header>
    );
}
