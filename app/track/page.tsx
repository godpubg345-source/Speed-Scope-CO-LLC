"use client";

import { useState, useEffect } from "react";
import { useSearchParams } from "next/navigation";
import { motion } from "framer-motion";
import Navbar from "@/components/navbar";
import { Search, Package, MapPin, Clock, ArrowRight, CheckCircle, Truck, Ship, Plane } from "lucide-react";

export default function TrackingPage() {
    const searchParams = useSearchParams();
    const initialQuery = searchParams.get("id") || "";
    const [trackingId, setTrackingId] = useState(initialQuery);
    const [isSearching, setIsSearching] = useState(false);
    const [result, setResult] = useState<any>(null);

    // Mock Search Function
    const handleSearch = (e: React.FormEvent) => {
        e.preventDefault();
        if (!trackingId) return;

        setIsSearching(true);
        // Simulate API delay
        setTimeout(() => {
            setIsSearching(false);
            setResult({
                id: trackingId,
                status: "In Transit",
                origin: "Dubai Jebel Ali Port (AE)",
                destination: "London Gateway (UK)",
                estimatedDelivery: "Oct 24, 2025",
                progress: 65,
                timeline: [
                    { date: "Oct 12, 09:30 AM", status: "Shipment Received", location: "Dubai Logistics City", completed: true },
                    { date: "Oct 13, 14:15 PM", status: "Customs Cleared", location: "Jebel Ali Port", completed: true },
                    { date: "Oct 15, 06:00 AM", status: "Departed Origin", location: "Vessel: Maersk Sealand", completed: true },
                    { date: "Oct 20, 11:00 AM", status: "Arrived at Transshipment", location: "Rotterdam Port", completed: true },
                    { date: "Oct 22, --:--", status: "Out for Delivery", location: "London Gateway", completed: false },
                ]
            });
        }, 1500);
    };

    useEffect(() => {
        if (initialQuery) {
            handleSearch({ preventDefault: () => { } } as any);
        }
    }, [initialQuery]);

    return (
        <main className="min-h-screen bg-[#0A0B10] selection:bg-[#C9A050] selection:text-white pb-20">
            <Navbar />

            {/* Header Section */}
            <section className="relative pt-40 pb-20 px-6 bg-[url('https://grainy-gradients.vercel.app/noise.svg')]">
                <div className="absolute top-0 left-0 w-full h-[500px] bg-gradient-to-b from-[#C9A050]/10 to-transparent pointer-events-none" />

                <div className="max-w-4xl mx-auto text-center relative z-10">
                    <motion.span
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-[#C9A050] font-bold tracking-[0.3em] uppercase text-xs mb-4 block"
                    >
                        Real-Time Visibility
                    </motion.span>
                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1 }}
                        className="font-playfair text-5xl md:text-7xl font-bold text-white mb-8 tracking-tight"
                    >
                        Track Your <span className="gold-gradient-text italic">Shipment</span>
                    </motion.h1>

                    <motion.form
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 }}
                        onSubmit={handleSearch}
                        className="relative max-w-2xl mx-auto"
                    >
                        <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-2 flex items-center shadow-2xl focus-within:border-[#C9A050]/50 transition-all">
                            <div className="pl-6 text-[#C9A050]">
                                <Search size={24} />
                            </div>
                            <input
                                type="text"
                                value={trackingId}
                                onChange={(e) => setTrackingId(e.target.value)}
                                placeholder="Enter Tracking ID, B/L or Container Number..."
                                className="w-full bg-transparent border-none text-white text-lg p-4 placeholder:text-white/30 focus:ring-0 focus:outline-none font-medium"
                            />
                            <button
                                type="submit"
                                disabled={isSearching}
                                className="btn-gold px-8 py-4 rounded-xl font-bold uppercase tracking-widest text-xs hover:shadow-[0_0_20px_rgba(201,160,80,0.4)] transition-all disabled:opacity-50 disabled:cursor-wait"
                            >
                                {isSearching ? "Locating..." : "Track"}
                            </button>
                        </div>
                    </motion.form>
                </div>
            </section>

            {/* Results Section */}
            {result && (
                <section className="px-6 relative z-10">
                    <div className="max-w-5xl mx-auto">
                        {/* Status Card */}
                        <motion.div
                            initial={{ opacity: 0, y: 30 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="bg-[#1A1A1A] border border-white/10 rounded-[2rem] overflow-hidden shadow-2xl mb-10"
                        >
                            <div className="p-8 md:p-12 border-b border-white/5 bg-gradient-to-r from-white/5 to-transparent flex flex-wrap md:flex-nowrap justify-between items-center gap-8">
                                <div>
                                    <div className="flex items-center gap-4 mb-2">
                                        <span className="text-3xl font-playfair font-bold text-white">{result.id}</span>
                                        <span className="px-3 py-1 bg-[#C9A050]/20 text-[#C9A050] border border-[#C9A050]/30 rounded-full text-[10px] font-bold uppercase tracking-widest">
                                            {result.status}
                                        </span>
                                    </div>
                                    <p className="text-white/50 text-sm">Standard Sea Freight • 40ft Container</p>
                                </div>
                                <div className="text-right">
                                    <div className="text-[#C9A050] font-bold text-lg mb-1">Expected Delivery</div>
                                    <div className="text-white text-2xl font-playfair font-bold">{result.estimatedDelivery}</div>
                                </div>
                            </div>

                            <div className="p-8 md:p-12 grid grid-cols-1 md:grid-cols-3 gap-12">
                                {/* Progress Bar & Icons */}
                                <div className="md:col-span-3 mb-8">
                                    <div className="flex justify-between text-white/50 text-xs font-bold uppercase tracking-widest mb-4">
                                        <span>Origin</span>
                                        <span>Destination</span>
                                    </div>
                                    <div className="h-2 bg-white/10 rounded-full overflow-hidden relative">
                                        <motion.div
                                            initial={{ width: 0 }}
                                            animate={{ width: `${result.progress}%` }}
                                            transition={{ duration: 1.5, ease: "circOut" }}
                                            className="absolute top-0 left-0 h-full bg-[#C9A050]"
                                        />
                                    </div>
                                    <div className="flex justify-between mt-4">
                                        <div className="flex items-center gap-3">
                                            <div className="w-10 h-10 rounded-full bg-[#C9A050]/10 flex items-center justify-center text-[#C9A050] border border-[#C9A050]/20">
                                                <Package size={18} />
                                            </div>
                                            <div>
                                                <div className="text-white font-bold">{result.origin}</div>
                                                <div className="text-white/30 text-xs">Jebel Ali Free Zone</div>
                                            </div>
                                        </div>
                                        <div className="flex items-center gap-3 text-right">
                                            <div>
                                                <div className="text-white font-bold">{result.destination}</div>
                                                <div className="text-white/30 text-xs">London Gateway Terminal</div>
                                            </div>
                                            <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-white/50 border border-white/10">
                                                <MapPin size={18} />
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </motion.div>

                        {/* Detailed Timeline */}
                        <motion.div
                            initial={{ opacity: 0, y: 30 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.2 }}
                            className="grid grid-cols-1 md:grid-cols-[1fr_350px] gap-8"
                        >
                            <div className="bg-[#1A1A1A] border border-white/10 rounded-[2rem] p-8 md:p-10">
                                <h3 className="font-playfair text-2xl text-white font-bold mb-8">Shipment History</h3>
                                <div className="space-y-8 relative before:absolute before:left-[19px] before:top-2 before:bottom-2 before:w-[2px] before:bg-white/10">
                                    {result.timeline.map((event: any, i: number) => (
                                        <div key={i} className="relative pl-12">
                                            <div className={`absolute left-0 top-1 w-10 h-10 rounded-full border-4 border-[#1A1A1A] flex items-center justify-center z-10 ${event.completed ? 'bg-[#C9A050] text-[#1A1A1A]' : 'bg-[#1A1A1A] border-white/20 text-white/20'}`}>
                                                {event.completed ? <CheckCircle size={16} fill="currentColor" className="text-white" /> : <div className="w-3 h-3 bg-current rounded-full" />}
                                            </div>
                                            <div className={`p-5 rounded-2xl border ${event.completed ? 'bg-white/5 border-white/10' : 'border-white/5 opacity-50'}`}>
                                                <div className="flex flex-wrap justify-between gap-2 mb-2">
                                                    <span className="text-white font-bold">{event.status}</span>
                                                    <span className="text-[#C9A050] text-xs font-mono">{event.date}</span>
                                                </div>
                                                <p className="text-white/50 text-sm">{event.location}</p>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            <div className="space-y-6">
                                <div className="bg-[#C9A050] text-[#1A1A1A] rounded-[2rem] p-8">
                                    <h3 className="font-playfair text-2xl font-bold mb-4">Need Help?</h3>
                                    <p className="opacity-80 mb-6 text-sm leading-relaxed">Have questions about your shipment status? Our 24/7 support team is ready to assist you.</p>
                                    <button className="w-full bg-white text-[#C9A050] py-4 rounded-xl font-bold uppercase tracking-widest text-xs hover:bg-black/10 hover:text-white transition-all">
                                        Contact Support
                                    </button>
                                </div>
                                <div className="bg-[#1A1A1A] border border-white/10 rounded-[2rem] p-8">
                                    <h3 className="font-playfair text-xl text-white font-bold mb-4">Shipment Details</h3>
                                    <ul className="space-y-4 text-sm">
                                        <li className="flex justify-between pb-4 border-b border-white/5">
                                            <span className="text-white/50">Service Type</span>
                                            <span className="text-white font-medium">FCL / Sea Freight</span>
                                        </li>
                                        <li className="flex justify-between pb-4 border-b border-white/5">
                                            <span className="text-white/50">Weight</span>
                                            <span className="text-white font-medium">24,500 KG</span>
                                        </li>
                                        <li className="flex justify-between">
                                            <span className="text-white/50">Pieces</span>
                                            <span className="text-white font-medium">45 Pallets</span>
                                        </li>
                                    </ul>
                                </div>
                            </div>
                        </motion.div>
                    </div>
                </section>
            )}
        </main>
    );
}
