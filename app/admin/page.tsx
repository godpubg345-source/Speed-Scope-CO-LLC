"use client";

import { motion } from "framer-motion";
import {
    TrendingUp,
    Ship,
    Users,
    DollarSign,
    ArrowUpRight,
    ArrowDownRight,
    Clock
} from "lucide-react";

const stats = [
    { label: "Total Revenue", value: "$124,500", icon: DollarSign, trend: "+12.5%", positive: true },
    { label: "Active Shipments", value: "48", icon: Ship, trend: "+5", positive: true },
    { label: "Total Clients", value: "156", icon: Users, trend: "+2", positive: true },
    { label: "Pending Invoices", value: "$12,400", icon: Clock, trend: "-2.4%", positive: false },
];

const recentShipments = [
    { id: "SHP-001", client: "Global Tech Inc", origin: "Dubai, UAE", destination: "London, UK", status: "In Transit", total: "$4,500" },
    { id: "SHP-002", client: "Apex Logistics", origin: "Dubai, UAE", destination: "Mumbai, IN", status: "Delivered", total: "$2,800" },
    { id: "SHP-003", client: "Nexa Retail", origin: "Shanghai, CN", destination: "Dubai, UAE", status: "Processing", total: "$8,200" },
    { id: "SHP-004", client: "Swift Cargo", origin: "Dubai, UAE", destination: "Berlin, DE", status: "Pending", total: "$3,100" },
];

export default function AdminDashboard() {
    return (
        <div className="max-w-6xl mx-auto space-y-12">
            <div className="flex justify-between items-end">
                <div>
                    <span className="text-accent font-black tracking-widest uppercase text-xs mb-3 block">Management</span>
                    <h1 className="text-5xl font-outfit font-black text-slate-900 tracking-tighter">Dashboard Overview</h1>
                </div>
                <div className="text-slate-400 text-sm font-bold flex items-center gap-2 mb-2">
                    <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                    LIVE SYSTEM DATA
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {stats.map((stat, index) => (
                    <motion.div
                        key={stat.label}
                        initial={{ opacity: 0, y: 15 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.1 }}
                        className="p-8 rounded-[2rem] bg-white border-premium hover:-translate-y-1 transition-all duration-300 group"
                    >
                        <div className="flex justify-between items-start mb-6">
                            <div className="w-12 h-12 rounded-2xl bg-slate-50 flex items-center justify-center text-slate-900 group-hover:bg-primary group-hover:text-white transition-all">
                                <stat.icon className="w-6 h-6" />
                            </div>
                            <div className={`flex items-center gap-1 text-[10px] font-black tracking-tighter px-2 py-1 rounded-full ${stat.positive ? 'bg-green-50 text-green-600' : 'bg-red-50 text-red-600'}`}>
                                {stat.trend}
                                {stat.positive ? <ArrowUpRight className="w-3 h-3" /> : <ArrowDownRight className="w-3 h-3" />}
                            </div>
                        </div>
                        <h3 className="text-slate-400 text-xs font-black uppercase tracking-widest mb-1">{stat.label}</h3>
                        <p className="text-3xl font-outfit font-black text-slate-900">{stat.value}</p>
                    </motion.div>
                ))}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
                <div className="lg:col-span-2 space-y-6">
                    <div className="flex items-center justify-between">
                        <h2 className="text-2xl font-outfit font-black text-slate-900 tracking-tight uppercase">Recent Activity</h2>
                        <button className="text-accent text-xs font-black tracking-widest hover:underline uppercase">Full Log &rarr;</button>
                    </div>
                    <div className="rounded-[2.5rem] bg-white border-premium overflow-hidden">
                        <table className="w-full text-left border-collapse">
                            <thead>
                                <tr className="border-b border-slate-50 bg-slate-50/50">
                                    <th className="px-8 py-5 text-[10px] font-black text-slate-400 uppercase tracking-widest">Tracking ID</th>
                                    <th className="px-8 py-5 text-[10px] font-black text-slate-400 uppercase tracking-widest">Partner</th>
                                    <th className="px-8 py-5 text-[10px] font-black text-slate-400 uppercase tracking-widest">Status</th>
                                    <th className="px-8 py-5 text-[10px] font-black text-slate-400 uppercase tracking-widest text-right">Value</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-50">
                                {recentShipments.map((shipment) => (
                                    <tr key={shipment.id} className="hover:bg-slate-50/30 transition-colors group cursor-default">
                                        <td className="px-8 py-5 font-mono text-xs font-bold text-accent">{shipment.id}</td>
                                        <td className="px-8 py-5">
                                            <div className="text-sm font-black text-slate-900">{shipment.client}</div>
                                            <div className="text-[10px] font-bold text-slate-300 uppercase tracking-tighter">{shipment.origin} &rarr; {shipment.destination}</div>
                                        </td>
                                        <td className="px-8 py-5">
                                            <span className={`px-2 py-1 rounded-md text-[9px] font-black uppercase tracking-widest ${shipment.status === 'Delivered' ? 'bg-green-100/50 text-green-700' :
                                                shipment.status === 'In Transit' ? 'bg-blue-100/50 text-blue-700' :
                                                    shipment.status === 'Processing' ? 'bg-amber-100/50 text-amber-700' :
                                                        'bg-slate-100 text-slate-400'
                                                }`}>
                                                {shipment.status}
                                            </span>
                                        </td>
                                        <td className="px-8 py-5 text-right text-sm font-black text-slate-900">{shipment.total}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>

                <div className="space-y-6">
                    <h2 className="text-2xl font-outfit font-black text-slate-900 tracking-tight uppercase">Performance Metrics</h2>
                    <div className="rounded-[2.5rem] bg-white border-premium flex flex-col p-10 bg-mesh relative overflow-hidden group">
                        <div className="absolute top-0 right-0 p-6">
                            <div className="flex items-center gap-2">
                                <div className="w-2 h-2 rounded-full bg-primary" />
                                <span className="text-[9px] font-black text-slate-400 uppercase tracking-widest">Target</span>
                            </div>
                        </div>

                        <div className="flex-1 flex items-center justify-center relative mb-8 min-h-[160px]">
                            <motion.div
                                initial={{ opacity: 0, scale: 0.8 }}
                                animate={{ opacity: 1, scale: 1 }}
                                className="w-36 h-36 rounded-full border-[12px] border-slate-50 flex items-center justify-center relative z-10"
                            >
                                <div className="text-center">
                                    <span className="block text-4xl font-black text-slate-900 leading-none">82.4%</span>
                                    <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest mt-1 block">Efficiency</span>
                                </div>
                            </motion.div>

                            <svg className="absolute inset-0 w-full h-full -rotate-90">
                                <motion.circle
                                    initial={{ strokeDashoffset: 402 }}
                                    animate={{ strokeDashoffset: 80 }}
                                    transition={{ duration: 2, ease: "easeOut" }}
                                    cx="50%" cy="50%" r="64" fill="transparent" stroke="currentColor" strokeWidth="12" strokeDasharray="402" className="text-primary"
                                />
                                <circle cx="50%" cy="50%" r="64" fill="transparent" stroke="currentColor" strokeWidth="12" strokeDasharray="402" strokeDashoffset="0" className="text-slate-50/50" />
                            </svg>
                        </div>

                        <div className="space-y-4 mb-8">
                            <div className="flex justify-between items-center px-2">
                                <span className="text-[10px] font-black text-slate-400 uppercase tracking-tighter">Weekly Trend</span>
                                <span className="text-[10px] font-black text-green-500 uppercase">+4.2%</span>
                            </div>
                            <div className="flex items-end gap-2 h-24">
                                {[40, 70, 45, 90, 65, 80, 55, 75, 60, 85].map((h, i) => (
                                    <div key={i} className="flex-1 relative group/bar">
                                        <motion.div
                                            initial={{ height: 0 }}
                                            animate={{ height: `${h}%` }}
                                            transition={{ delay: i * 0.05, duration: 1 }}
                                            className="w-full bg-slate-100 hover:bg-primary transition-all rounded-t-lg"
                                        />
                                        <div className="absolute -top-8 left-1/2 -translate-x-1/2 bg-slate-900 text-white text-[8px] font-black py-1 px-2 rounded opacity-0 group-hover/bar:opacity-100 transition-opacity whitespace-nowrap z-20">
                                            {h}%
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>

                        <div className="flex justify-between pt-6 border-t border-slate-50 mt-auto">
                            <div className="text-center">
                                <p className="text-[10px] font-black text-slate-300 uppercase mb-1">On Time</p>
                                <p className="font-outfit font-black text-slate-900">96%</p>
                            </div>
                            <div className="text-center">
                                <p className="text-[10px] font-black text-slate-300 uppercase mb-1">Safety</p>
                                <p className="font-outfit font-black text-slate-900">99.9%</p>
                            </div>
                            <div className="text-center">
                                <p className="text-[10px] font-black text-slate-300 uppercase mb-1">Costs</p>
                                <p className="font-outfit font-black text-slate-900">-4.2%</p>
                            </div>
                        </div>
                    </div>

                    <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        className="p-8 rounded-[2rem] bg-slate-900 text-white shadow-xl shadow-slate-950/20 relative overflow-hidden"
                    >
                        <div className="absolute top-0 right-0 w-24 h-24 bg-primary/10 rounded-full blur-2xl" />
                        <div className="flex items-center gap-3 mb-4 relative z-10">
                            <div className="w-8 h-8 rounded-lg bg-white/5 flex items-center justify-center">
                                <TrendingUp className="w-4 h-4 text-accent" />
                            </div>
                            <span className="font-black text-[10px] uppercase tracking-[0.2em]">Strategy Insight</span>
                        </div>
                        <p className="text-slate-400 text-sm font-medium leading-relaxed relative z-10">
                            AI-routing has saved <span className="text-white font-bold">142 hours</span> in transit this month. Your efficiency rating is in the <span className="text-accent font-bold">Top 5%</span> of providers.
                        </p>
                    </motion.div>
                </div>
            </div>
        </div>
    );
}
