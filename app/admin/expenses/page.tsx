"use client";

import { motion } from "framer-motion";
import {
    CreditCard,
    ArrowDownCircle,
    TrendingDown,
    Plus,
    ArrowRight
} from "lucide-react";

const expenses = [
    { id: "EXP-001", category: "Fuel", amount: 1200, date: "2024-03-10", vendor: "Shell Petroleum", status: "Approved" },
    { id: "EXP-002", category: "Maintenance", amount: 450, date: "2024-03-11", vendor: "AutoFix Dubai", status: "Pending" },
    { id: "EXP-003", category: "Office Rent", amount: 5000, date: "2024-03-12", vendor: "DIFC Properties", status: "Approved" },
    { id: "EXP-004", category: "Insurance", amount: 800, date: "2024-03-13", vendor: "Global Shield", status: "Paid" },
];

export default function ExpensesPage() {
    return (
        <div className="max-w-6xl mx-auto space-y-12">
            <div className="flex justify-between items-center">
                <div>
                    <span className="text-secondary-foreground/40 font-black tracking-widest uppercase text-[10px] mb-3 block">Finance</span>
                    <h1 className="text-5xl font-outfit font-black text-slate-900 tracking-tighter">Expenses</h1>
                </div>
                <button className="bg-primary text-white px-8 py-4 rounded-3xl font-black text-sm flex items-center gap-3 shadow-xl shadow-slate-900/10 hover:scale-105 transition-all uppercase tracking-widest">
                    <Plus className="w-5 h-5" />
                    Add Expense
                </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {[
                    { icon: TrendingDown, color: "text-red-500 bg-red-50", label: "Monthly Spend", value: "$7,450.00" },
                    { icon: CreditCard, color: "text-primary bg-slate-100", label: "Pending Claims", value: "$450.00" },
                    { icon: ArrowDownCircle, color: "text-green-500 bg-green-50", label: "Budget Used", value: "42%" },
                ].map((card, i) => (
                    <div key={i} className="p-10 rounded-[2.5rem] bg-white border-premium relative overflow-hidden group">
                        <div className={`w-12 h-12 rounded-2xl ${card.color} flex items-center justify-center mb-6`}>
                            <card.icon className="w-6 h-6" />
                        </div>
                        <h3 className="text-slate-400 text-xs font-black uppercase tracking-widest mb-2">{card.label}</h3>
                        <p className="text-4xl font-outfit font-black text-slate-900">{card.value}</p>
                        <div className="absolute top-0 right-0 w-32 h-32 bg-slate-50/50 rounded-bl-[4rem] -z-10 group-hover:scale-110 transition-transform duration-700" />
                    </div>
                ))}
            </div>

            <div className="rounded-[2.5rem] bg-white border-premium overflow-hidden">
                <table className="w-full text-left border-collapse">
                    <thead>
                        <tr className="border-b border-slate-50 bg-slate-50/50">
                            <th className="px-10 py-6 text-[10px] font-black text-slate-400 uppercase tracking-widest">Record</th>
                            <th className="px-10 py-6 text-[10px] font-black text-slate-400 uppercase tracking-widest">Category</th>
                            <th className="px-10 py-6 text-[10px] font-black text-slate-400 uppercase tracking-widest">Provider</th>
                            <th className="px-10 py-6 text-[10px] font-black text-slate-400 uppercase tracking-widest">Status</th>
                            <th className="px-10 py-6 text-[10px] font-black text-slate-400 uppercase tracking-widest text-right">Value</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-50">
                        {expenses.map((exp, index) => (
                            <motion.tr
                                key={exp.id}
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: index * 0.05 }}
                                className="hover:bg-slate-50/30 transition-colors"
                            >
                                <td className="px-10 py-6 font-mono text-xs font-bold text-slate-400">{exp.id}</td>
                                <td className="px-10 py-6">
                                    <div className="font-black text-slate-900 text-sm tracking-tight">{exp.category}</div>
                                    <div className="text-[10px] font-bold text-slate-300 uppercase tracking-widest">{exp.date}</div>
                                </td>
                                <td className="px-10 py-6 text-slate-500 text-xs font-bold uppercase tracking-tighter">{exp.vendor}</td>
                                <td className="px-10 py-6">
                                    <span className={`px-2 py-1 rounded-md text-[9px] font-black uppercase tracking-widest ${exp.status === 'Approved' || exp.status === 'Paid' ? 'bg-green-100/50 text-green-700' : 'bg-amber-100/50 text-amber-700'
                                        }`}>
                                        {exp.status}
                                    </span>
                                </td>
                                <td className="px-10 py-6 text-right font-black text-slate-900 text-lg">${exp.amount.toLocaleString()}</td>
                            </motion.tr>
                        ))}
                    </tbody>
                </table>
            </div>

            <div className="p-12 rounded-[3rem] border-premium bg-slate-900 text-white flex items-center justify-between group overflow-hidden relative">
                <div className="relative z-10">
                    <h4 className="text-3xl font-outfit font-black mb-2 tracking-tight">Audit Ready Reports.</h4>
                    <p className="text-slate-400 text-sm font-medium">Export complex financial statements for your global logistics operations.</p>
                </div>
                <button className="relative z-10 bg-accent text-white px-8 py-4 rounded-2xl font-black text-sm tracking-widest flex items-center gap-3 hover:scale-105 transition-all">
                    REVIEW REPORTS <ArrowRight className="w-5 h-5 group-hover:translate-x-2 transition-transform" />
                </button>
                <div className="absolute top-0 right-0 w-1/2 h-full bg-primary/40 blur-[100px] -z-0" />
            </div>
        </div>
    );
}
