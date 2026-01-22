"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
    Plus,
    Download,
    Search,
    Filter,
    FileText,
    ExternalLink
} from "lucide-react";
import jsPDF from "jspdf";
import "jspdf-autotable";

const initialInvoices = [
    { id: "INV-2024-001", client: "Global Tech Inc", date: "2024-03-15", amount: 4500, status: "Paid" },
    { id: "INV-2024-002", client: "Apex Logistics", date: "2024-03-16", amount: 2800, status: "Sent" },
    { id: "INV-2024-003", client: "Nexa Retail", date: "2024-03-17", amount: 8200, status: "Overdue" },
    { id: "INV-2024-004", client: "Swift Cargo", date: "2024-03-18", amount: 3100, status: "Draft" },
];

export default function InvoicesPage() {
    const [invoices] = useState(initialInvoices);

    const generatePDF = (invoice: any) => {
        const doc = new jsPDF() as any;

        // Add OFS Brand
        doc.setFontSize(22);
        doc.setTextColor(15, 23, 42); // Slate-900
        doc.text("ORIENT LOGISTICS", 20, 30);

        doc.setFontSize(10);
        doc.setTextColor(100);
        doc.text("Global Freight & Financial Solutions", 20, 36);
        doc.text("Dubai, United Arab Emirates", 20, 42);

        // Invoice Header
        doc.setFontSize(16);
        doc.setTextColor(0);
        doc.text(`INVOICE: ${invoice.id}`, 140, 30);
        doc.setFontSize(10);
        doc.text(`Date: ${invoice.date}`, 140, 36);
        doc.text(`Status: ${invoice.status}`, 140, 42);

        // Client Info
        doc.setFontSize(12);
        doc.text("BILL TO:", 20, 60);
        doc.setFontSize(10);
        doc.text(invoice.client, 20, 66);
        doc.text("Corporate Client ID: CX-88219", 20, 72);

        // Table
        doc.autoTable({
            startY: 85,
            head: [['Description', 'Qty', 'Unit Price', 'Total']],
            body: [
                ['International Air Freight - Express', '1', `$${invoice.amount.toLocaleString()}`, `$${invoice.amount.toLocaleString()}`],
                ['Customs Clearance Fee', '1', '$150', '$150'],
                ['Handling & Processing', '1', '$50', '$50'],
            ],
            headStyles: { fillColor: [15, 23, 42] }, // Slate-900 header
        });

        // Final Total
        const finalY = (doc as any).lastAutoTable.finalY + 10;
        doc.setFontSize(12);
        doc.text(`GRAND TOTAL: $${(invoice.amount + 200).toLocaleString()}`, 140, finalY);

        doc.save(`${invoice.id}.pdf`);
    };

    return (
        <div className="max-w-6xl mx-auto space-y-12">
            <div className="flex justify-between items-center">
                <div>
                    <span className="text-secondary-foreground/40 font-black tracking-widest uppercase text-[10px] mb-3 block">Financials</span>
                    <h1 className="text-5xl font-outfit font-black text-slate-900 tracking-tighter">Invoices</h1>
                </div>
                <button className="bg-primary text-white px-8 py-4 rounded-3xl font-black text-sm flex items-center gap-3 shadow-xl shadow-slate-900/10 hover:scale-105 transition-all uppercase tracking-widest">
                    <Plus className="w-5 h-5" />
                    Create Invoice
                </button>
            </div>

            <div className="flex gap-4">
                <div className="flex-1 relative group">
                    <Search className="absolute left-6 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-300 group-focus-within:text-accent transition-colors" />
                    <input
                        type="text"
                        placeholder="Search transactions..."
                        className="w-full bg-white border-premium rounded-[2rem] py-5 pl-16 pr-6 text-slate-900 placeholder:text-slate-300 focus:outline-none focus:ring-2 focus:ring-slate-100 transition-all font-bold text-sm"
                    />
                </div>
                <button className="bg-white border-premium px-8 py-4 rounded-[2rem] text-slate-400 font-black text-xs uppercase tracking-widest flex items-center gap-2 hover:text-slate-900 transition-all">
                    <Filter className="w-4 h-4" />
                    Filter
                </button>
            </div>

            <div className="rounded-[2.5rem] bg-white border-premium overflow-hidden">
                <table className="w-full text-left border-collapse">
                    <thead>
                        <tr className="border-b border-slate-50 bg-slate-50/50">
                            <th className="px-10 py-6 text-[10px] font-black text-slate-400 uppercase tracking-widest">Document</th>
                            <th className="px-10 py-6 text-[10px] font-black text-slate-400 uppercase tracking-widest">Beneficiary</th>
                            <th className="px-10 py-6 text-[10px] font-black text-slate-400 uppercase tracking-widest">Date</th>
                            <th className="px-10 py-6 text-[10px) font-black text-slate-400 uppercase tracking-widest">Status</th>
                            <th className="px-10 py-6 text-[10px] font-black text-slate-400 uppercase tracking-widest">Amount</th>
                            <th className="px-10 py-6 text-[10px] font-black text-slate-400 uppercase tracking-widest text-right">Actions</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-50">
                        {invoices.map((inv, index) => (
                            <motion.tr
                                key={inv.id}
                                initial={{ opacity: 0, x: -10 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: index * 0.05 }}
                                className="hover:bg-slate-50/30 transition-colors group"
                            >
                                <td className="px-10 py-6">
                                    <div className="flex items-center gap-4">
                                        <div className="w-10 h-10 rounded-xl bg-slate-50 flex items-center justify-center text-slate-300 group-hover:text-primary transition-colors">
                                            <FileText className="w-5 h-5" />
                                        </div>
                                        <span className="font-mono text-xs font-bold text-slate-900">{inv.id}</span>
                                    </div>
                                </td>
                                <td className="px-10 py-6 font-black text-slate-900 text-sm tracking-tight">{inv.client}</td>
                                <td className="px-10 py-6 text-slate-300 text-[10px] font-black uppercase tracking-widest">{inv.date}</td>
                                <td className="px-10 py-6">
                                    <span className={`px-2 py-1 rounded-md text-[9px] font-black uppercase tracking-widest ${inv.status === 'Paid' ? 'bg-green-100/50 text-green-700' :
                                            inv.status === 'Sent' ? 'bg-blue-100/50 text-blue-700' :
                                                inv.status === 'Overdue' ? 'bg-red-100/50 text-red-700' :
                                                    'bg-slate-100 text-slate-400'
                                        }`}>
                                        {inv.status}
                                    </span>
                                </td>
                                <td className="px-10 py-6 font-black text-slate-900 text-lg">${inv.amount.toLocaleString()}</td>
                                <td className="px-10 py-6 text-right">
                                    <div className="flex items-center justify-end gap-3">
                                        <button
                                            onClick={() => generatePDF(inv)}
                                            className="p-3 rounded-xl bg-slate-100 text-slate-400 hover:text-white hover:bg-slate-900 transition-all border border-transparent shadow-sm"
                                            title="Export PDF"
                                        >
                                            <Download className="w-4 h-4" />
                                        </button>
                                        <button className="p-3 rounded-xl bg-slate-50 text-slate-300 hover:text-slate-900 transition-all">
                                            <ExternalLink className="w-4 h-4" />
                                        </button>
                                    </div>
                                </td>
                            </motion.tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
}
