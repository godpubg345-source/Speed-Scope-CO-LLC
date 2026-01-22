"use client";

import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";

const testimonials = [
    {
        name: "Ahmed Al Rashid",
        role: "CEO, Gulf Trading Co.",
        rating: 5,
        text: "Orient Freight Solutions has been our trusted logistics partner for over 3 years. Their reliability and professionalism are unmatched in the industry.",
    },
    {
        name: "Sarah Mitchell",
        role: "Operations Director, TechParts UAE",
        rating: 5,
        text: "The customs clearance team at OFS is exceptional. They've reduced our shipment delays by 60% and saved us significant costs.",
    },
    {
        name: "Mohammed Hassan",
        role: "Founder, MENA Imports",
        rating: 5,
        text: "From air freight to land transport, OFS handles all our logistics seamlessly. Their global network gives us access to markets we never thought possible.",
    },
];

export default function Testimonials() {
    return (
        <section className="py-32 px-6 bg-white overflow-hidden relative">
            <div className="absolute inset-0 bg-elegant opacity-50" />

            <div className="max-w-7xl mx-auto relative z-10">
                <div className="text-center mb-20">
                    <span className="text-[#C9A050] font-bold tracking-[0.2em] uppercase text-xs mb-4 block">Client Stories</span>
                    <h2 className="font-playfair text-5xl md:text-6xl font-bold text-foreground tracking-tight mb-6">
                        What Our <span className="gold-gradient-text">Clients Say</span>
                    </h2>
                    <p className="text-foreground-muted text-lg font-medium max-w-2xl mx-auto leading-relaxed">
                        Join hundreds of satisfied businesses who trust Orient Freight Solutions for their logistics needs.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {testimonials.map((testimonial, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 50, scale: 0.9 }}
                            whileInView={{ opacity: 1, y: 0, scale: 1 }}
                            transition={{ delay: index * 0.15, duration: 0.8, ease: "easeOut" }}
                            viewport={{ once: true }}
                            className="group relative"
                        >
                            <div className="absolute inset-0 bg-white/40 rounded-[2.5rem] blur-xl group-hover:blur-2xl transition-all duration-500 opacity-0 group-hover:opacity-100 -z-10 bg-[#C9A050]/20" />

                            <div className="glass-light p-10 rounded-[2.5rem] relative h-full flex flex-col justify-between border border-white/60 shadow-lg hover:shadow-2xl transition-shadow duration-500">

                                <div className="absolute -top-4 -right-4 w-12 h-12 rounded-full bg-white shadow-lg flex items-center justify-center border border-[#C9A050]/20 rotate-12 group-hover:rotate-0 transition-transform duration-500">
                                    <Quote className="w-5 h-5 text-[#C9A050]" />
                                </div>

                                <div>
                                    <div className="flex gap-1 mb-6">
                                        {[...Array(testimonial.rating)].map((_, i) => (
                                            <Star key={i} className="w-4 h-4 text-[#C9A050] fill-[#C9A050]" />
                                        ))}
                                    </div>

                                    <p className="text-foreground font-medium text-lg leading-relaxed mb-8 italic">
                                        &ldquo;{testimonial.text}&rdquo;
                                    </p>
                                </div>

                                <div className="flex items-center gap-4 pt-6 border-t border-[#C9A050]/10">
                                    <div className="w-14 h-14 rounded-full gold-gradient p-[2px]">
                                        <div className="w-full h-full rounded-full bg-white flex items-center justify-center text-[#C9A050] font-black text-xl">
                                            {testimonial.name.charAt(0)}
                                        </div>
                                    </div>
                                    <div>
                                        <p className="font-playfair font-bold text-foreground text-lg">{testimonial.name}</p>
                                        <p className="text-foreground-muted text-xs font-bold uppercase tracking-wider">{testimonial.role}</p>
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
