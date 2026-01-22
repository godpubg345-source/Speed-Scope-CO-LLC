"use client";

import { motion } from "framer-motion";
import { ClipboardList, Map, Truck, PackageCheck, ArrowRight } from "lucide-react";

const steps = [
    {
        number: "01",
        title: "Request a Quote",
        description: "Submit your shipment details via our secure online portal or contact our 24/7 support team.",
        icon: <ClipboardList className="w-8 h-8" />,
    },
    {
        number: "02",
        title: "Strategic Planning",
        description: "Our experts analyze the best routes and modes to optimize cost and delivery speed.",
        icon: <Map className="w-8 h-8" />,
    },
    {
        number: "03",
        title: "Seamless Transport",
        description: "Your cargo moves through our global network with real-time tracking at every checkpoint.",
        icon: <Truck className="w-8 h-8" />,
    },
    {
        number: "04",
        title: "Secure Delivery",
        description: "Final mile delivery with signature confirmation and instant proof of delivery updates.",
        icon: <PackageCheck className="w-8 h-8" />,
    },
];

const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: {
            staggerChildren: 0.3,
        },
    },
};

const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
        opacity: 1,
        y: 0,
        transition: { duration: 0.6 },
    },
};

export default function ProcessSection() {
    return (
        <section className="py-24 px-6 relative overflow-hidden bg-[#FAFAF8]">
            {/* Background Decor */}
            <div className="absolute top-0 left-0 w-full h-full opacity-30 pointer-events-none">
                <div className="absolute top-20 left-10 w-64 h-64 bg-[#C9A050]/10 blur-[80px] rounded-full"></div>
                <div className="absolute bottom-20 right-10 w-96 h-96 bg-[#C9A050]/5 blur-[100px] rounded-full"></div>
            </div>

            <div className="max-w-7xl mx-auto relative z-10">
                <div className="text-center mb-20">
                    <motion.span
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-[#C9A050] font-bold tracking-[0.2em] uppercase text-sm"
                    >
                        How We Work
                    </motion.span>
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1 }}
                        viewport={{ once: true }}
                        className="font-playfair text-4xl md:text-5xl font-bold text-foreground mt-3"
                    >
                        Simplifying Global <span className="gold-gradient-text italic">Logistics</span>
                    </motion.h2>
                </div>

                <motion.div
                    variants={containerVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                    className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 relative"
                >
                    {/* Connecting Line (Desktop) */}
                    <div className="hidden lg:block absolute top-[60px] left-0 w-full h-[2px] bg-gradient-to-r from-transparent via-[#C9A050]/30 to-transparent -z-10"></div>

                    {steps.map((step, index) => (
                        <motion.div
                            key={index}
                            variants={itemVariants}
                            className="flex flex-col items-center text-center group cursor-pointer"
                        >
                            {/* Icon Container */}
                            <div className="relative mb-8">
                                <div className="w-24 h-24 rounded-full bg-white border border-[#E5E2DB] shadow-lg flex items-center justify-center text-[#C9A050] group-hover:scale-110 group-hover:border-[#C9A050] group-hover:shadow-[#C9A050]/20 transition-all duration-500 z-10 relative">
                                    {step.icon}
                                </div>
                                <div className="absolute -top-3 -right-3 w-8 h-8 rounded-full bg-[#C9A050] text-white flex items-center justify-center font-bold text-sm shadow-md">
                                    {step.number}
                                </div>
                            </div>

                            <h3 className="font-playfair font-bold text-2xl text-foreground mb-4 group-hover:text-[#C9A050] transition-colors">
                                {step.title}
                            </h3>
                            <p className="text-foreground-muted text-sm leading-relaxed max-w-xs">
                                {step.description}
                            </p>
                        </motion.div>
                    ))}
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.6 }}
                    className="mt-16 text-center"
                >
                    <button className="btn-gold px-10 py-4 rounded-full font-bold text-sm uppercase tracking-wider shadow-xl hover:shadow-2xl transition-all">
                        Start Your Shipment
                    </button>
                </motion.div>
            </div>
        </section>
    );
}
