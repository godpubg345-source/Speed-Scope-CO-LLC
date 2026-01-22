"use client";

import { motion } from "framer-motion";

const milestones = [
    {
        year: "2017",
        title: "Established",
        desc: "Orient Freight Solutions starts operations in Dubai with a small team of registered brokers."
    },
    {
        year: "2019",
        title: "Regional Expansion",
        desc: "Launched land transport division covering GCC countries and established key partnerships."
    },
    {
        year: "2021",
        title: "Digital Transformation",
        desc: "Implemented advanced tracking systems and automated customs clearance workflows."
    },
    {
        year: "2023",
        title: "Global Network",
        desc: "Expanded agency network to 150+ countries, offering true door-to-door global service."
    },
    {
        year: "2025",
        title: "Sustainability Focus",
        desc: "Commitment to green logistics and carbon-neutral shipping options."
    }
];

export default function CompanyTimeline() {
    return (
        <section className="py-24 px-6 bg-[#FAFAF8] relative overflow-hidden">
            <div className="max-w-7xl mx-auto">
                <div className="text-center mb-20">
                    <span className="text-[#C9A050] font-bold tracking-[0.2em] uppercase text-sm">Our Journey</span>
                    <h2 className="font-playfair text-4xl md:text-5xl font-bold text-foreground mt-3">
                        A Legacy of <span className="gold-gradient-text">Excellence</span>
                    </h2>
                </div>

                <div className="relative">
                    {/* Central Line */}
                    <div className="absolute left-[20px] md:left-1/2 top-0 bottom-0 w-[2px] bg-[#E5E2DB] md:-translate-x-1/2"></div>

                    <div className="space-y-12">
                        {milestones.map((item, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.1 }}
                                className={`flex flex-col md:flex-row items-start md:items-center gap-8 md:gap-0 relative ${index % 2 === 0 ? 'md:flex-row-reverse' : ''}`}
                            >
                                {/* Content Side */}
                                <div className="w-full md:w-1/2 pl-12 md:pl-0 md:px-16 text-left md:text-right">
                                    <div className={`${index % 2 === 0 ? 'md:text-left' : 'md:text-right'}`}>
                                        <span className="text-5xl font-playfair font-bold text-[#C9A050]/20 block mb-2">{item.year}</span>
                                        <h3 className="text-2xl font-bold text-foreground mb-3">{item.title}</h3>
                                        <p className="text-foreground-muted leading-relaxed">{item.desc}</p>
                                    </div>
                                </div>

                                {/* Dot on Line */}
                                <div className="absolute left-[11px] md:left-1/2 top-2 md:top-1/2 md:-translate-y-1/2 w-5 h-5 rounded-full bg-[#C9A050] border-4 border-white shadow-md z-10 md:-translate-x-1/2"></div>

                                {/* Empty Side (Spacer) */}
                                <div className="w-full md:w-1/2 hidden md:block"></div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
