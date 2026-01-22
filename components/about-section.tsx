"use client";

import { motion } from "framer-motion";
import { Award, Globe, Clock, Users, Building2 } from "lucide-react";

const stats = [
    { value: "2017", label: "Founded", icon: <Building2 className="w-5 h-5" /> },
    { value: "GCC+", label: "Coverage", icon: <Globe className="w-5 h-5" /> },
    { value: "24/7", label: "Support", icon: <Clock className="w-5 h-5" /> },
    { value: "500+", label: "Clients", icon: <Users className="w-5 h-5" /> },
];

export default function AboutSection() {
    return (
        <section className="py-28 px-6 relative bg-white overflow-hidden">
            <div className="max-w-7xl mx-auto">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                    {/* Content */}
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8 }}
                        viewport={{ once: true }}
                    >
                        <div className="flex items-center gap-3 mb-6">
                            <div className="w-10 h-10 rounded-xl gold-gradient flex items-center justify-center">
                                <Award className="w-5 h-5 text-white" />
                            </div>
                            <span className="text-[#C9A050] font-bold tracking-widest uppercase text-xs">About OFS</span>
                        </div>

                        <h2 className="font-playfair text-4xl md:text-5xl font-bold text-foreground tracking-tight mb-6">
                            Premier Logistics <br />Provider in <span className="gold-gradient-text">Dubai, UAE</span>
                        </h2>

                        <p className="text-foreground-muted text-lg font-medium leading-relaxed mb-6">
                            Founded in 2017, Orient Freight Solutions (OFS), headquartered in Dubai, UAE, has evolved from a freight forwarding company into a premier logistics provider, recognized as a top national company by Dubai SME.
                        </p>

                        <p className="text-foreground-muted text-base font-medium leading-relaxed mb-8">
                            We deliver comprehensive air freight, sea freight, and land transport services across the UAE, GCC, and globally, offering competitive rates, express air cargo, FCL/LCL ocean shipping, and FTL/LTL road freight.
                        </p>

                        <div className="flex flex-wrap gap-4">
                            <div className="flex items-center gap-2 px-4 py-2 bg-[#C9A050]/10 rounded-full">
                                <div className="w-2 h-2 rounded-full bg-[#C9A050]" />
                                <span className="text-sm font-bold text-foreground">Dubai SME Recognized</span>
                            </div>
                            <div className="flex items-center gap-2 px-4 py-2 bg-[#C9A050]/10 rounded-full">
                                <div className="w-2 h-2 rounded-full bg-[#C9A050]" />
                                <span className="text-sm font-bold text-foreground">ISO Certified</span>
                            </div>
                        </div>
                    </motion.div>

                    {/* Stats Grid */}
                    <motion.div
                        initial={{ opacity: 0, x: 30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8 }}
                        viewport={{ once: true }}
                        className="grid grid-cols-2 gap-6"
                    >
                        {stats.map((stat, index) => (
                            <motion.div
                                key={stat.label}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{ delay: index * 0.1, duration: 0.5 }}
                                viewport={{ once: true }}
                                className="glass-gold p-8 rounded-3xl text-center group hover:scale-105 transition-transform cursor-pointer"
                            >
                                <div className="w-12 h-12 rounded-xl bg-[#C9A050]/10 flex items-center justify-center text-[#C9A050] mx-auto mb-4 group-hover:gold-gradient group-hover:text-white transition-all">
                                    {stat.icon}
                                </div>
                                <p className="font-outfit text-4xl font-black text-foreground mb-2">{stat.value}</p>
                                <p className="text-foreground-muted text-sm font-bold uppercase tracking-wider">{stat.label}</p>
                            </motion.div>
                        ))}
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
