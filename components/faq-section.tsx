"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Minus } from "lucide-react";

const faqs = [
    {
        question: "How do I request a quote for my shipment?",
        answer: "You can request a quote easily through our 'Get Quote' form on the homepage. Simply provide the origin, destination, cargo details, and your contact information. Our team will respond with a tailored competitive rate within 2 hours.",
    },
    {
        question: "What types of cargo do you handle?",
        answer: "We handle a wide range of cargo including general merchandise, perishable goods (pharma/food), hazardous materials (HazMat), oversized project cargo, and automotive parts. We have specialized divisions for each category.",
    },
    {
        question: "Do you offer door-to-door delivery?",
        answer: "Yes, we provide comprehensive door-to-door logistics solutions. From pickup at the supplier's warehouse to final delivery at your doorstep, we manage the entire process including customs clearance and documentation.",
    },
    {
        question: "How can I track my shipment?",
        answer: "Once your shipment is booked, you will receive a unique tracking number. You can enter this number on our Tracking page to see real-time status updates, current location, and estimated arrival time.",
    },
    {
        question: "What documents are required for customs clearance?",
        answer: "Typically, you will need a Commercial Invoice, Packing List, Bill of Lading (or Airway Bill), and Certificate of Origin. Our customs brokerage team will guide you through the specific requirements for your destination country to ensure smooth clearance.",
    },
];

export default function FAQSection() {
    const [activeIndex, setActiveIndex] = useState<number | null>(null);

    const toggleAccordion = (index: number) => {
        setActiveIndex(activeIndex === index ? null : index);
    };

    return (
        <section className="py-24 px-6 bg-white relative">
            <div className="max-w-4xl mx-auto">
                <div className="text-center mb-16">
                    <span className="text-[#C9A050] font-bold tracking-[0.2em] uppercase text-sm block mb-3">
                        Common Questions
                    </span>
                    <h2 className="font-playfair text-4xl md:text-5xl font-bold text-foreground">
                        Frequently Asked <span className="gold-gradient-text">Questions</span>
                    </h2>
                </div>

                <div className="space-y-4">
                    {faqs.map((faq, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ delay: index * 0.1 }}
                            viewport={{ once: true }}
                            className={`border rounded-2xl overflow-hidden transition-all duration-300 ${activeIndex === index ? 'border-[#C9A050] bg-[#FAFAF8] shadow-md' : 'border-[#E5E2DB] bg-white'}`}
                        >
                            <button
                                onClick={() => toggleAccordion(index)}
                                className="w-full flex items-center justify-between p-6 text-left focus:outline-none"
                            >
                                <span className={`font-playfair font-bold text-lg ${activeIndex === index ? 'text-[#C9A050]' : 'text-foreground'}`}>
                                    {faq.question}
                                </span>
                                <div className={`w-8 h-8 rounded-full flex items-center justify-center transition-colors ${activeIndex === index ? 'bg-[#C9A050] text-white' : 'bg-[#F0F0F0] text-foreground-muted'}`}>
                                    {activeIndex === index ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                                </div>
                            </button>

                            <AnimatePresence>
                                {activeIndex === index && (
                                    <motion.div
                                        initial={{ height: 0, opacity: 0 }}
                                        animate={{ height: "auto", opacity: 1 }}
                                        exit={{ height: 0, opacity: 0 }}
                                        transition={{ duration: 0.3, ease: "easeInOut" }}
                                    >
                                        <div className="px-6 pb-6 text-foreground-muted leading-relaxed border-t border-[#C9A050]/10 pt-4">
                                            {faq.answer}
                                        </div>
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
