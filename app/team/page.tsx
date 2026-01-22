"use client";

import Navbar from "@/components/navbar";
import { motion } from "framer-motion";
import { Linkedin, Mail } from "lucide-react";

const team = [
    {
        name: "Ahmed Al Rashid",
        role: "Chief Executive Officer",
        bio: "25+ years in global logistics. Former VP at Emirates SkyCargo. Visionary leader focused on innovation.",
        image: null,
        linkedin: "#",
    },
    {
        name: "Sarah Mitchell",
        role: "Chief Operations Officer",
        bio: "Expert in supply chain optimization. Led operations at DHL and Maersk before joining SpeedScope.",
        image: null,
        linkedin: "#",
    },
    {
        name: "Mohammed Hassan",
        role: "Head of Air Freight",
        bio: "Specialized in time-critical shipments. Network of 150+ airline partnerships globally.",
        image: null,
        linkedin: "#",
    },
    {
        name: "Fatima Al Zahra",
        role: "Head of Sea Freight",
        bio: "15 years in ocean freight. Expert in FCL/LCL solutions and port operations.",
        image: null,
        linkedin: "#",
    },
    {
        name: "James Wilson",
        role: "Head of Customs",
        bio: "Former Customs Authority officer. Deep expertise in UAE and GCC regulations.",
        image: null,
        linkedin: "#",
    },
    {
        name: "Priya Sharma",
        role: "Client Relations Director",
        bio: "Building lasting partnerships with Fortune 500 clients. 98% client retention rate.",
        image: null,
        linkedin: "#",
    },
];

export default function TeamPage() {
    return (
        <main className="min-h-screen bg-white">
            <Navbar />

            {/* Hero */}
            <section className="pt-32 pb-20 px-6 bg-[#0A0B10] relative overflow-hidden">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_50%,_rgba(201,160,80,0.1)_0%,transparent_50%)]" />

                <div className="max-w-4xl mx-auto relative z-10 text-center">
                    <motion.h1
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="font-playfair text-5xl md:text-7xl font-black text-white mb-6"
                    >
                        Meet Our <span className="gold-gradient-text">Team</span>
                    </motion.h1>
                    <motion.p
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1 }}
                        className="text-xl text-white/60 max-w-2xl mx-auto"
                    >
                        The experts behind your seamless logistics experience. Decades of combined industry expertise.
                    </motion.p>
                </div>
            </section>

            {/* Team Grid */}
            <section className="py-24 px-6">
                <div className="max-w-7xl mx-auto">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {team.map((member, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{ delay: index * 0.1 }}
                                viewport={{ once: true }}
                                className="group"
                            >
                                <div className="bg-[#FAFAF8] rounded-[2rem] p-8 border border-[#E5E2DB] hover:border-[#C9A050]/30 hover:shadow-xl transition-all duration-500">
                                    {/* Avatar */}
                                    <div className="w-24 h-24 rounded-full gold-gradient p-[3px] mb-6 group-hover:scale-110 transition-transform duration-500">
                                        <div className="w-full h-full rounded-full bg-white flex items-center justify-center text-[#C9A050] font-playfair font-black text-3xl">
                                            {member.name.split(" ").map(n => n[0]).join("")}
                                        </div>
                                    </div>

                                    <h3 className="font-playfair text-2xl font-bold text-[#1A1A1A] mb-1 group-hover:text-[#C9A050] transition-colors">
                                        {member.name}
                                    </h3>
                                    <p className="text-[#C9A050] font-bold text-sm uppercase tracking-wider mb-4">
                                        {member.role}
                                    </p>
                                    <p className="text-[#666] text-sm leading-relaxed mb-6">
                                        {member.bio}
                                    </p>

                                    <div className="flex gap-3">
                                        <a
                                            href={member.linkedin}
                                            className="w-10 h-10 rounded-lg bg-[#0A66C2]/10 flex items-center justify-center text-[#0A66C2] hover:bg-[#0A66C2] hover:text-white transition-all"
                                        >
                                            <Linkedin className="w-5 h-5" />
                                        </a>
                                        <a
                                            href="#"
                                            className="w-10 h-10 rounded-lg bg-[#C9A050]/10 flex items-center justify-center text-[#C9A050] hover:bg-[#C9A050] hover:text-white transition-all"
                                        >
                                            <Mail className="w-5 h-5" />
                                        </a>
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Join Us CTA */}
            <section className="py-20 px-6 bg-[#C9A050]">
                <div className="max-w-4xl mx-auto text-center">
                    <h2 className="font-playfair text-4xl font-bold text-white mb-6">
                        Join Our Team
                    </h2>
                    <p className="text-white/80 text-lg mb-8">
                        We're always looking for talented individuals to join our growing team.
                    </p>
                    <a
                        href="/careers"
                        className="inline-block bg-white text-[#C9A050] px-10 py-4 rounded-xl font-bold uppercase tracking-wider hover:bg-[#1A1A1A] hover:text-white transition-all"
                    >
                        View Open Positions
                    </a>
                </div>
            </section>
        </main>
    );
}
