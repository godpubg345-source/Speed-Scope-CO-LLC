"use client";

import { motion } from "framer-motion";
import { Car, ShoppingBag, Pill, Zap, Anchor, Building2, ArrowRight } from "lucide-react";

const industries = [
    {
        title: "Automotive",
        description: "Just-in-time delivery solutions for manufacturers and aftermarket parts.",
        icon: <Car className="w-8 h-8" />,
    },
    {
        title: "Retail & FMCG",
        description: "End-to-end supply chain visibility for fast-moving consumer goods.",
        icon: <ShoppingBag className="w-8 h-8" />,
    },
    {
        title: "Pharma & Healthcare",
        description: "Temperature-controlled logistics for sensitive medical shipments.",
        icon: <Pill className="w-8 h-8" />,
    },
    {
        title: "Energy & Oil",
        description: "Heavy lift projects and specialized transport for the energy sector.",
        icon: <Zap className="w-8 h-8" />,
    },
    {
        title: "Marine & Offshore",
        description: "Critical spare parts logistics for vessels and offshore rigs.",
        icon: <Anchor className="w-8 h-8" />,
    },
    {
        title: "Construction",
        description: "Project cargo management for large-scale infrastructure developments.",
        icon: <Building2 className="w-8 h-8" />,
    },
];

export default function IndustriesSection() {
    return (
        <section className="py-24 px-6 relative bg-white border-t border-[#E5E2DB]">
            <div className="max-w-7xl mx-auto">
                <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
                    <div className="max-w-2xl">
                        <motion.span
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            className="text-[#C9A050] font-bold tracking-[0.2em] uppercase text-sm block mb-3"
                        >
                            Industries We Serve
                        </motion.span>
                        <motion.h2
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            transition={{ delay: 0.1 }}
                            viewport={{ once: true }}
                            className="font-playfair text-4xl md:text-5xl font-bold text-foreground"
                        >
                            Tailored Solutions for <br />
                            <span className="gold-gradient-text">Every Sector</span>
                        </motion.h2>
                    </div>

                    <motion.button
                        initial={{ opacity: 0, x: 20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.2 }}
                        viewport={{ once: true }}
                        className="btn-outline-gold px-8 py-3 rounded-full font-bold text-sm uppercase tracking-wider flex items-center gap-2 group"
                    >
                        View All Industries <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </motion.button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {industries.map((item, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ delay: index * 0.1, duration: 0.5 }}
                            viewport={{ once: true }}
                            whileHover={{ y: -10 }}
                            className="group relative bg-[#F8F7F4] p-8 rounded-3xl overflow-hidden hover:shadow-xl transition-all duration-300 border border-transparent hover:border-[#C9A050]/20"
                        >
                            {/* Hover Gradient Overlay */}
                            <div className="absolute inset-x-0 bottom-0 h-1 bg-[#C9A050] transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left"></div>

                            <div className="w-16 h-16 rounded-2xl bg-white flex items-center justify-center text-[#C9A050] mb-6 shadow-sm group-hover:bg-[#C9A050] group-hover:text-white transition-colors duration-300">
                                {item.icon}
                            </div>

                            <h3 className="font-playfair text-2xl font-bold text-foreground mb-3 group-hover:text-[#C9A050] transition-colors">
                                {item.title}
                            </h3>

                            <p className="text-foreground-muted text-sm leading-relaxed mb-6">
                                {item.description}
                            </p>

                            <div className="flex items-center gap-2 text-[#C9A050] font-bold text-xs uppercase tracking-widest opacity-0 group-hover:opacity-100 transform translate-y-4 group-hover:translate-y-0 transition-all duration-300">
                                Learn More <ArrowRight className="w-4 h-4" />
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
