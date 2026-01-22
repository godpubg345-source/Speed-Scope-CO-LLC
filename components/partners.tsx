"use client";

import { motion } from "framer-motion";

// Premium partner data with brand colors for realistic feel
const partners = [
    { name: "Emirates SkyCargo", color: "#D71920" },
    { name: "Maersk", color: "#00243D" },
    { name: "DHL", color: "#FFCC00" },
    { name: "FedEx", color: "#4D148C" },
    { name: "COSCO", color: "#0066B3" },
    { name: "MSC", color: "#002B5C" },
    { name: "DP World", color: "#E31937" },
    { name: "Hapag-Lloyd", color: "#FF6600" },
];

export default function Partners() {
    return (
        <section className="py-16 bg-white border-y border-[#E5E2DB] overflow-hidden relative">
            <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-5 mix-blend-multiply"></div>

            <div className="max-w-7xl mx-auto px-6 mb-10 text-center relative z-10">
                <span className="text-[#C9A050] font-bold tracking-[0.3em] uppercase text-xs">Trusted By Industry Leaders</span>
            </div>

            <div className="relative flex overflow-x-hidden group">
                {/* Gradient Masks for smooth fade edges */}
                <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-white to-transparent z-10"></div>
                <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-white to-transparent z-10"></div>

                <motion.div
                    className="flex items-center gap-20 py-4 whitespace-nowrap"
                    animate={{ x: [0, -1200] }}
                    transition={{
                        x: {
                            repeat: Infinity,
                            repeatType: "loop",
                            duration: 40,
                            ease: "linear",
                        },
                    }}
                >
                    {[...partners, ...partners, ...partners].map((partner, index) => (
                        <div
                            key={index}
                            className="flex items-center gap-4 opacity-40 hover:opacity-100 transition-all duration-500 cursor-pointer group/item"
                        >
                            {/* Brand Color Dot */}
                            <div
                                className="w-4 h-4 rounded-full shadow-lg group-hover/item:scale-125 transition-transform"
                                style={{ backgroundColor: partner.color }}
                            />
                            <span className="font-outfit font-bold text-xl text-[#1A1A1A] uppercase tracking-[0.2em] group-hover/item:text-[#C9A050] transition-colors">
                                {partner.name}
                            </span>
                        </div>
                    ))}
                </motion.div>
            </div>
        </section>
    );
}
