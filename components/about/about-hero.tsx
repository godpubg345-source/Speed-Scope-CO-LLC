"use client";

import { motion } from "framer-motion";

export default function AboutHero() {
    return (
        <section className="relative pt-40 pb-24 px-6 overflow-hidden bg-[#1A1A1A]">
            {/* Background */}
            <div className="absolute inset-0 bg-black/40 z-0"></div>
            <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80')] bg-cover bg-center opacity-40 mix-blend-overlay z-[-1]"></div>

            <div className="max-w-7xl mx-auto relative z-10 text-center">
                <motion.span
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-[#C9A050] font-bold tracking-[0.3em] uppercase text-sm block mb-6"
                >
                    Who We Are
                </motion.span>
                <motion.h1
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1 }}
                    className="font-playfair text-5xl md:text-7xl font-bold text-white mb-8 leading-tight"
                >
                    Your Trusted Partner in <br />
                    <span className="text-[#C9A050]">Global Logistics</span>
                </motion.h1>
                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 }}
                    className="text-white/80 text-xl font-medium max-w-3xl mx-auto leading-relaxed"
                >
                    Founded in 2017, Orient Freight Solutions has grown from a local freight broker to a global logistics powerhouse, driven by a commitment to excellence, integrity, and innovation.
                </motion.p>
            </div>
        </section>
    );
}
