"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Calculator, Plane, Ship, Truck, MapPin, ArrowRight, Info } from "lucide-react";

const services = [
    { id: "air", label: "Air Freight", icon: Plane, rate: 5.5 },
    { id: "sea", label: "Sea Freight", icon: Ship, rate: 1.2 },
    { id: "land", label: "Land Freight", icon: Truck, rate: 2.8 },
];

export default function QuoteCalculator() {
    const [service, setService] = useState("air");
    const [weight, setWeight] = useState(100);
    const [origin, setOrigin] = useState("Dubai, UAE");
    const [destination, setDestination] = useState("London, UK");
    const [isCalculating, setIsCalculating] = useState(false);
    const [result, setResult] = useState<number | null>(null);

    const handleCalculate = () => {
        setIsCalculating(true);
        setResult(null);

        // Simulate calculation delay
        setTimeout(() => {
            const rate = services.find(s => s.id === service)?.rate || 0;
            setResult(weight * rate * 1.5); // Simple mock formula
            setIsCalculating(false);
        }, 1500);
    };

    return (
        <section className="py-24 px-6 bg-ocean relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />

            <div className="max-w-4xl mx-auto relative z-10">
                <div className="text-center mb-16">
                    <span className="text-accent font-black tracking-widest uppercase text-xs mb-4 block">Interactive HUD Tools</span>
                    <h2 className="text-4xl md:text-6xl font-outfit font-black text-white tracking-tighter mb-4">Instant Quote Estimator</h2>
                    <p className="text-slate-400 font-medium">Get a transparent price estimate for your shipment in seconds.</p>
                </div>

                <div className="glass-premium rounded-[3rem] p-8 md:p-12 border-white/5 shadow-2xl relative overflow-hidden backdrop-blur-3xl">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                        <div className="space-y-8">
                            <div>
                                <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-4 block">Select Service Type</label>
                                <div className="grid grid-cols-3 gap-4">
                                    {services.map((s) => (
                                        <button
                                            key={s.id}
                                            onClick={() => setService(s.id)}
                                            className={`flex flex-col items-center gap-3 p-5 rounded-2xl border transition-all duration-300 ${service === s.id
                                                ? "bg-accent border-accent text-white shadow-lg shadow-accent/20 scale-[1.05]"
                                                : "bg-white/5 border-white/10 text-slate-400 hover:border-white/20 hover:bg-white/10"
                                                }`}
                                        >
                                            <s.icon className={`w-6 h-6 ${service === s.id ? "text-white" : "text-slate-400"}`} />
                                            <span className="text-[10px] font-black uppercase tracking-tighter">{s.label}</span>
                                        </button>
                                    ))}
                                </div>
                            </div>

                            <div className="space-y-4">
                                <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest block">Shipment Origin & Destination</label>
                                <div className="space-y-3">
                                    <div className="relative group">
                                        <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500 group-focus-within:text-accent transition-colors" />
                                        <input
                                            type="text"
                                            value={origin}
                                            onChange={(e) => setOrigin(e.target.value)}
                                            className="w-full bg-white/5 border border-white/10 rounded-xl py-4 pl-12 pr-4 text-sm font-bold text-white focus:ring-1 focus:ring-accent/50 outline-none transition-all placeholder:text-slate-600"
                                            placeholder="From..."
                                        />
                                    </div>
                                    <div className="relative group">
                                        <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-accent transition-colors" />
                                        <input
                                            type="text"
                                            value={destination}
                                            onChange={(e) => setDestination(e.target.value)}
                                            className="w-full bg-white/5 border border-white/10 rounded-xl py-4 pl-12 pr-4 text-sm font-bold text-white focus:ring-1 focus:ring-accent/50 outline-none transition-all placeholder:text-slate-600"
                                            placeholder="To..."
                                        />
                                    </div>
                                </div>
                            </div>

                            <div>
                                <div className="flex justify-between items-center mb-6">
                                    <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Weight (kg)</label>
                                    <span className="text-sm font-black text-white">{weight} kg</span>
                                </div>
                                <div className="relative h-2 bg-white/10 rounded-full">
                                    <input
                                        type="range"
                                        min="1"
                                        max="5000"
                                        value={weight}
                                        onChange={(e) => setWeight(parseInt(e.target.value))}
                                        className="absolute w-full h-2 bg-transparent appearance-none cursor-pointer accent-accent"
                                    />
                                    <div
                                        className="h-full bg-accent rounded-full shadow-[0_0_15px_rgba(249,115,22,0.5)]"
                                        style={{ width: `${(weight / 5000) * 100}%` }}
                                    />
                                </div>
                            </div>
                        </div>

                        <div className="hud-card rounded-[2.5rem] p-10 flex flex-col items-center justify-center text-center relative group min-h-[350px]">
                            <AnimatePresence mode="wait">
                                {!result && !isCalculating && (
                                    <motion.div
                                        key="idle"
                                        initial={{ opacity: 0, scale: 0.95 }}
                                        animate={{ opacity: 1, scale: 1 }}
                                        exit={{ opacity: 0, scale: 0.95 }}
                                        className="space-y-6"
                                    >
                                        <div className="w-20 h-20 rounded-3xl bg-white/5 border border-white/10 shadow-inner flex items-center justify-center mx-auto text-accent">
                                            <Calculator className="w-8 h-8" />
                                        </div>
                                        <div>
                                            <h3 className="text-2xl font-outfit font-black text-white mb-2 tracking-tight">Ready to Calculate?</h3>
                                            <p className="text-[10px] text-slate-500 font-bold uppercase tracking-[0.2em] leading-relaxed">Enter your shipment details <br />to see the estimated elite cost.</p>
                                        </div>
                                        <button
                                            onClick={handleCalculate}
                                            className="bg-accent text-white px-10 py-5 rounded-2xl font-black text-sm tracking-widest uppercase shadow-[0_0_30px_rgba(249,115,22,0.3)] hover:scale-105 transition-all flex items-center gap-3 mx-auto"
                                        >
                                            CALCULATE NOW <ArrowRight className="w-5 h-5" />
                                        </button>
                                    </motion.div>
                                )}

                                {isCalculating && (
                                    <motion.div
                                        key="calculating"
                                        initial={{ opacity: 0 }}
                                        animate={{ opacity: 1 }}
                                        exit={{ opacity: 0 }}
                                        className="space-y-6"
                                    >
                                        <div className="relative w-16 h-16 mx-auto">
                                            <div className="absolute inset-0 border-4 border-accent/20 rounded-full" />
                                            <div className="absolute inset-0 border-4 border-accent border-t-transparent rounded-full animate-spin" />
                                        </div>
                                        <p className="text-[10px] font-black text-accent uppercase tracking-[0.5em] animate-pulse">Processing Rates...</p>
                                    </motion.div>
                                )}

                                {result && (
                                    <motion.div
                                        key="result"
                                        initial={{ opacity: 0, y: 20 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        className="space-y-8 w-full"
                                    >
                                        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent/10 text-accent text-[10px] font-black uppercase tracking-widest border border-accent/20">
                                            Premium Estimate Received
                                        </div>
                                        <div>
                                            <p className="text-7xl font-outfit font-black text-white tracking-tighter">
                                                <span className="text-3xl font-medium text-slate-500 mr-2">$</span>
                                                {result.toLocaleString(undefined, { minimumFractionDigits: 0, maximumFractionDigits: 0 })}
                                            </p>
                                            <p className="text-[10px] font-bold text-slate-500 uppercase tracking-[0.4em] mt-3">Elite Tier Efficiency Applied</p>
                                        </div>
                                        <div className="bg-white/5 p-6 rounded-2xl border border-white/10 text-left space-y-3">
                                            <div className="flex justify-between items-center text-[10px] font-bold">
                                                <span className="text-slate-500 uppercase tracking-widest">Delivery Cycle</span>
                                                <span className="text-white">3-5 LOGISTIC DAYS</span>
                                            </div>
                                            <div className="flex justify-between items-center text-[10px] font-bold">
                                                <span className="text-slate-500 uppercase tracking-widest">Global Inclusions</span>
                                                <span className="text-accent underline underline-offset-4">Elite Handling (Included)</span>
                                            </div>
                                        </div>
                                        <button
                                            className="w-full bg-white text-slate-900 py-5 rounded-2xl font-black text-sm tracking-widest uppercase hover:bg-slate-200 transition-all shadow-xl"
                                        >
                                            BOOK SHIPMENT NOW
                                        </button>
                                        <button
                                            onClick={() => setResult(null)}
                                            className="text-[10px] font-black text-slate-500 uppercase tracking-widest hover:text-white transition-colors"
                                        >
                                            RECALCULATE HUD
                                        </button>
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </div>
                    </div>

                    <div className="mt-12 flex items-center gap-4 p-5 rounded-2xl bg-white/5 border border-white/10 text-slate-400">
                        <Info className="w-5 h-5 flex-shrink-0 text-accent" />
                        <p className="text-[10px] font-bold leading-relaxed tracking-wide italic uppercase">
                            Global Disclaimer: Automated estimates for standard maritime/air cargo. High-value Emirati client assets require specialized manual assessment.
                        </p>
                    </div>
                </div>
            </div>
        </section>
    );
}
