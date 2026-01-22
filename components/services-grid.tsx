"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { Plane, Ship, Truck, Package, ArrowRight, ShieldCheck } from "lucide-react";

const services = [
    {
        title: "Air Freight",
        description: "Expedited global shipping solutions for time-sensitive cargo. We ensure your goods reach any destination safely and on schedule.",
        icon: <Plane className="w-10 h-10" />,
        features: ["Express Delivery", "Door-to-Airport", "Charter Services"],
        image: "/images/services/air-freight.png"
    },
    {
        title: "Sea Freight",
        description: "Cost-effective ocean transport for large volume shipments. From FCL to LCL, we provide reliable connections worldwide.",
        icon: <Ship className="w-10 h-10" />,
        features: ["FCL & LCL", "Port-to-Port", "Project Cargo"],
        image: "/images/services/sea-freight.png"
    },
    {
        title: "Land Freight",
        description: "Reliable GCC-wide trucking network connecting major hubs with real-time tracking.",
        icon: <Truck className="w-10 h-10" />,
        features: ["FTL & LTL", "GCC Cross-Border", "Temperature Controlled"],
        image: "/images/services/land-freight.png"
    },
    {
        title: "Customs Clearance",
        description: "Expert handling of documentation and regulatory compliance to minimize delays.",
        icon: <ShieldCheck className="w-10 h-10" />,
        features: ["Import/Export", "Documentation", "Duty Calculation"],
        image: "/images/services/customs-clearance.png"
    },
    {
        title: "Warehousing",
        description: "Secure storage and inventory management solutions with 24/7 security.",
        icon: <Package className="w-10 h-10" />,
        features: ["Inventory Mgmt", "Pick & Pack", "Distribution"],
        image: "/images/services/warehousing.png"
    },
];

export default function ServicesGrid() {
    return (
        <section className="py-24 px-6 bg-white relative border-b border-[#E5E2DB]">
            <div className="max-w-7xl mx-auto mb-16 text-center">
                <motion.span
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-[#C9A050] font-bold tracking-[0.2em] uppercase text-sm"
                >
                    Our Expertise
                </motion.span>
                <motion.h2
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1 }}
                    viewport={{ once: true }}
                    className="font-playfair text-4xl md:text-5xl font-bold text-foreground mt-3"
                >
                    Comprehensive <span className="gold-gradient-text">Logistics</span> Solutions
                </motion.h2>
            </div>

            <div className="max-w-[1920px] mx-auto overflow-x-auto pb-12 hide-scrollbar">
                <div className="flex gap-6 px-6 md:px-12 w-max">
                    {services.map((service, index) => {
                        const slug = service.title.toLowerCase().replace(/\s+/g, '-');
                        return (
                            <Link href={`/services/${slug}`} key={index}>
                                <motion.div
                                    initial={{ opacity: 0, x: 50 }}
                                    whileInView={{ opacity: 1, x: 0 }}
                                    transition={{ delay: index * 0.1, duration: 0.5 }}
                                    viewport={{ once: true }}
                                    whileHover={{ y: -10 }}
                                    className="w-[350px] md:w-[400px] h-[550px] p-8 md:p-10 rounded-[2.5rem] relative overflow-hidden group shadow-xl hover:shadow-2xl transition-all duration-500 cursor-pointer"
                                >
                                    {/* Background Image with Overlay */}
                                    <div className="absolute inset-0 z-0">
                                        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/60 to-black/30 z-10" />
                                        <img
                                            src={service.image}
                                            alt={service.title}
                                            className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
                                        />
                                    </div>

                                    <div className="relative z-10 h-full flex flex-col">
                                        <div className="w-16 h-16 rounded-2xl bg-white/10 backdrop-blur-md flex items-center justify-center text-[#C9A050] mb-auto border border-white/20 group-hover:bg-[#C9A050] group-hover:text-white transition-all duration-300">
                                            {service.icon}
                                        </div>

                                        <div className="mt-auto">
                                            <h3 className="font-playfair text-3xl font-bold text-white mb-4 group-hover:text-[#C9A050] transition-colors">
                                                {service.title}
                                            </h3>

                                            <p className="text-gray-300 text-lg leading-relaxed mb-6 line-clamp-3 group-hover:line-clamp-none transition-all">
                                                {service.description}
                                            </p>

                                            <ul className="space-y-3 mb-8">
                                                {service.features.map((feature, i) => (
                                                    <li key={i} className="flex items-center gap-3 text-sm font-bold text-white/90 uppercase tracking-wider">
                                                        <div className="w-1.5 h-1.5 rounded-full bg-[#C9A050]"></div>
                                                        {feature}
                                                    </li>
                                                ))}
                                            </ul>

                                            <button className="flex items-center gap-2 text-[#C9A050] font-bold uppercase tracking-widest text-sm group-hover:gap-4 transition-all">
                                                Learn More <ArrowRight className="w-4 h-4" />
                                            </button>
                                        </div>
                                    </div>
                                </motion.div>
                            </Link>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}
