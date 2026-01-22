"use client";

import { useState } from "react";
import { motion, Variants } from "framer-motion";
import {
    ArrowRight,
    Search,
    Ship,
    Globe,
    Zap
} from "lucide-react";
import Link from "next/link";

export default function Hero() {
    const [trackingId, setTrackingId] = useState("");

    // Professional Animation Variants - Fixed Lint Types
    const containerVariants: Variants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.15,
                delayChildren: 0.3,
            }
        }
    };

    const fadeInUp: Variants = {
        hidden: { opacity: 0, y: 30 },
        visible: {
            opacity: 1,
            y: 0,
            transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] }
        }
    };

    const imageReveal: Variants = {
        hidden: { scale: 1.1, opacity: 0 },
        visible: {
            scale: 1,
            opacity: 1,
            transition: { duration: 2, ease: [0.22, 1, 0.36, 1] }
        }
    };

    return (
        <section className="relative min-h-[95vh] lg:min-h-screen flex items-center overflow-hidden bg-[#0A0B10] selection:bg-primary selection:text-white">

            {/* =================================================== */}
            {/* BACKGROUND LAYER: Ultra-Premium Visuals            */}
            {/* =================================================== */}
            <motion.div
                initial="hidden"
                animate="visible"
                variants={imageReveal}
                className="absolute inset-0 z-0"
            >
                <img
                    src="/images/hero-bg-ultra.png"
                    alt="Global Logistics Excellence"
                    className="w-full h-full object-cover object-center"
                />

                {/* SOPHISTICATED OVERLAYS */}
                {/* 1. Deep Side Gradient for Text Priority */}
                <div className="absolute inset-0 bg-gradient-to-r from-[#0A0B10] via-[#0A0B10]/80 to-transparent" />

                {/* 2. Bottom Fade for Page Integration */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#0A0B10] via-transparent to-transparent" />

                {/* 3. Subtle Noise for High-End Detail */}
                <div className="absolute inset-0 opacity-[0.03] pointer-events-none bg-[url('https://grainy-gradients.vercel.app/noise.svg')]" />

                {/* 4. Gold Glow for Atmosphere */}
                <div className="absolute top-1/4 -left-20 w-[600px] h-[600px] bg-primary/10 rounded-full blur-[150px] pointer-events-none" />
            </motion.div>

            {/* =================================================== */}
            {/* MAIN CONTENT AREA                                   */}
            {/* =================================================== */}
            <div className="relative z-10 max-w-[1400px] mx-auto px-6 lg:px-12 w-full pt-24 pb-12">
                <div className="grid lg:grid-cols-[1.1fr_0.9fr] gap-12 items-center">

                    {/* LEFT SIDE: Copy & Functionality */}
                    <motion.div
                        initial="hidden"
                        animate="visible"
                        variants={containerVariants}
                        className="max-w-2xl"
                    >
                        {/* Status Badge */}
                        <motion.div variants={fadeInUp} className="inline-flex items-center gap-3 px-4 py-2 rounded-full glass-light border border-white/10 shadow-2xl mb-8">
                            <div className="flex gap-0.5 h-3 items-center">
                                <div className="w-1 h-full bg-[#FF0000]"></div>
                                <div className="w-3 h-full flex flex-col">
                                    <div className="h-1/3 bg-[#007A33]"></div>
                                    <div className="h-1/3 bg-[#FFFFFF]"></div>
                                    <div className="h-1/3 bg-[#000000]"></div>
                                </div>
                            </div>
                            <span className="text-[10px] sm:text-xs font-outfit font-bold uppercase tracking-[0.4em] text-foreground">
                                Dubai Logistics Mastery
                            </span>
                        </motion.div>

                        {/* Premium Headline */}
                        <motion.h1
                            variants={fadeInUp}
                            className="font-playfair text-5xl sm:text-6xl md:text-7xl lg:text-[6rem] leading-[1.05] font-bold text-white mb-4 tracking-tight"
                        >
                            Premier Shipping <br />
                            <span className="gold-gradient-text italic text-shadow-gold">Without Limits.</span>
                        </motion.h1>

                        {/* Arabic Subtitle Accent */}
                        <motion.div
                            variants={fadeInUp}
                            className="font-arabic text-primary/60 text-xl md:text-2xl mb-8 tracking-wide font-bold"
                        >
                            رؤية عالمية، خبرة محلية
                        </motion.div>

                        {/* Descriptive Text */}
                        <motion.p variants={fadeInUp} className="text-white/70 text-lg md:text-xl leading-relaxed mb-10 max-w-lg font-medium border-l-2 border-primary/50 pl-6 backdrop-blur-[1px]">
                            SpeedScope Logistics connects your cargo to over 150 countries with the speed of air and the scale of oceans.
                        </motion.p>

                        {/* Interactive Tracking Bar */}
                        <motion.div variants={fadeInUp} className="bg-white/10 backdrop-blur-3xl p-2 rounded-2xl border border-white/20 flex flex-col sm:flex-row gap-2 max-w-xl shadow-[0_20px_50px_rgba(0,0,0,0.5)] transition-all hover:border-white/30 group">
                            <div className="flex-1 flex items-center px-5 bg-white/5 rounded-xl border border-transparent focus-within:border-primary/40 transition-all">
                                <Search className="text-primary group-hover:scale-110 transition-transform" size={20} />
                                <input
                                    type="text"
                                    placeholder="Enter Tracking, Container or B/L Number"
                                    value={trackingId}
                                    onChange={(e) => setTrackingId(e.target.value)}
                                    className="w-full bg-transparent border-none p-4 text-white placeholder-white/40 focus:ring-0 focus:outline-none font-medium"
                                />
                            </div>
                            <Link
                                href={trackingId ? `/track?id=${trackingId}` : '/track'}
                                className="btn-gold px-10 py-4 rounded-xl font-bold uppercase tracking-[0.2em] text-[10px] flex items-center justify-center gap-3 active:scale-95 transition-all shadow-lg hover:shadow-primary/20"
                            >
                                Locate Shipment <ArrowRight className="w-4 h-4" />
                            </Link>
                        </motion.div>


                    </motion.div>

                    {/* RIGHT SIDE: Stats & Awards */}
                    <div className="hidden lg:flex flex-col items-end gap-10 h-full justify-center">

                        {/* =================================================== */}
                        {/* WIDGET 1: Global Route Monitor                      */}
                        {/* =================================================== */}
                        <motion.div
                            initial={{ opacity: 0, x: 40 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: 0.8, duration: 1, ease: [0.22, 1, 0.36, 1] }}
                            className="w-[380px] group bg-[#0A0B10]/60 backdrop-blur-2xl border border-white/10 rounded-[2.5rem] p-8 shadow-2xl relative overflow-hidden"
                        >
                            {/* Technical Header */}
                            <div className="flex items-center justify-between mb-8">
                                <div className="flex items-center gap-3">
                                    <div className="w-8 h-8 rounded-lg bg-primary/20 flex items-center justify-center text-primary border border-primary/30">
                                        <Globe size={16} className="animate-pulse" />
                                    </div>
                                    <span className="text-[10px] font-black uppercase tracking-[0.3em] text-white">Route Monitor</span>
                                </div>
                                <div className="flex items-center gap-2">
                                    <span className="w-1.5 h-1.5 rounded-full bg-primary animate-ping" />
                                    <span className="text-[9px] font-bold text-primary/80 uppercase">Live</span>
                                </div>
                            </div>

                            {/* Stylized Route Path */}
                            <div className="relative h-24 mb-8 bg-white/5 rounded-2xl border border-white/5 overflow-hidden">
                                <svg className="absolute inset-0 w-full h-full" viewBox="0 0 300 100">
                                    {/* Curved Path */}
                                    <path
                                        d="M30 70 Q 150 10, 270 70"
                                        fill="none"
                                        stroke="rgba(201, 160, 80, 0.2)"
                                        strokeWidth="2"
                                        strokeDasharray="4 4"
                                    />
                                    {/* Active Progress */}
                                    <motion.path
                                        d="M30 70 Q 150 10, 270 70"
                                        fill="none"
                                        stroke="url(#goldGradient)"
                                        strokeWidth="2"
                                        initial={{ pathLength: 0 }}
                                        animate={{ pathLength: 0.65 }}
                                        transition={{ duration: 3, ease: "easeInOut", repeat: Infinity, repeatType: "reverse" }}
                                    />
                                    <defs>
                                        <linearGradient id="goldGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                                            <stop offset="0%" stopColor="#C9A050" stopOpacity="0" />
                                            <stop offset="50%" stopColor="#C9A050" />
                                            <stop offset="100%" stopColor="#C9A050" stopOpacity="0" />
                                        </linearGradient>
                                    </defs>
                                    {/* Origin Marker */}
                                    <circle cx="30" cy="70" r="3" fill="#C9A050" />
                                    {/* Current Position Marker */}
                                    <motion.circle
                                        r="4"
                                        fill="#fff"
                                        className="shadow-[0_0_10px_#C9A050]"
                                        initial={{ offsetDistance: "0%" }}
                                        animate={{ offsetDistance: "65%" }}
                                        style={{ offsetPath: "path('M30 70 Q 150 10, 270 70')", offsetRotate: "0deg" }}
                                        transition={{ duration: 3, ease: "easeInOut", repeat: Infinity, repeatType: "reverse" }}
                                    />
                                </svg>
                                <div className="absolute top-2 left-4 text-[8px] font-bold text-white/30 uppercase tracking-widest">DXB-CNH-LHR</div>
                            </div>

                            {/* Operational Status */}
                            <div className="grid grid-cols-2 gap-4">
                                <div className="bg-white/5 p-4 rounded-xl border border-white/5">
                                    <span className="block text-[8px] font-bold text-white/40 uppercase mb-1">Transit Time</span>
                                    <span className="text-sm font-playfair font-bold text-white">42 hrs 14m</span>
                                </div>
                                <div className="bg-white/5 p-4 rounded-xl border border-white/5">
                                    <span className="block text-[8px] font-bold text-white/40 uppercase mb-1">Efficiency</span>
                                    <span className="text-sm font-playfair font-bold text-primary">98.4%</span>
                                </div>
                            </div>
                        </motion.div>

                        {/* =================================================== */}
                        {/* WIDGET 2: Operational Data Feed                   */}
                        {/* =================================================== */}
                        <motion.div
                            initial={{ opacity: 0, y: 40 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 1, duration: 1, ease: [0.22, 1, 0.36, 1] }}
                            className="w-[380px] bg-black/40 backdrop-blur-3xl border border-white/10 rounded-[2.5rem] p-8 shadow-2xl relative overflow-hidden group"
                        >
                            <div className="mb-6">
                                <span className="text-[10px] font-black uppercase tracking-[0.3em] text-white flex items-center gap-2">
                                    <Zap size={14} className="text-primary" /> Active Logistics Feed
                                </span>
                            </div>

                            <div className="space-y-6">
                                {[
                                    { label: "Fleet in Transit", value: "842 Units", trend: "+12%", color: "text-primary" },
                                    { label: "Warehouse Capacity", value: "92% Load", trend: "Optimal", color: "text-white" },
                                    { label: "Port Latency", value: "Low", trend: "0.4ms avg", color: "text-primary" }
                                ].map((stat, i) => (
                                    <div key={i} className="flex items-center justify-between group/item">
                                        <div>
                                            <p className="text-[9px] font-bold text-white/40 uppercase tracking-widest mb-1 group-hover/item:text-primary transition-colors">{stat.label}</p>
                                            <h4 className={`text-xl font-playfair font-bold ${stat.color}`}>{stat.value}</h4>
                                        </div>
                                        <div className="text-right">
                                            <span className="text-[10px] font-bold text-white/60 bg-white/5 px-3 py-1.5 rounded-lg border border-white/10 group-hover/item:border-primary/30 transition-all font-mono">
                                                {stat.trend}
                                            </span>
                                        </div>
                                    </div>
                                ))}
                            </div>

                            {/* Scanner Line Animation */}
                            <motion.div
                                className="absolute inset-x-0 h-[1px] bg-gradient-to-r from-transparent via-primary/40 to-transparent"
                                animate={{ top: ["0%", "100%", "0%"] }}
                                transition={{ duration: 6, repeat: Infinity, ease: "linear" }}
                            />
                        </motion.div>

                    </div>
                </div>
            </div>



        </section>
    );
}
