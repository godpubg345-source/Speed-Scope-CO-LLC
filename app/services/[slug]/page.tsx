"use client";

import { useParams } from "next/navigation";
import Navbar from "@/components/navbar";
import { motion } from "framer-motion";
import { ArrowRight, CheckCircle, Ship, Plane, Truck, Package, Shield, Globe } from "lucide-react";
import Link from "next/link";
import QuoteSection from "@/components/quote-section";

const servicesData: Record<string, any> = {
  "air-freight": {
    title: "Air Freight",
    subtitle: "Speed & Precision Above All",
    description: "When time is critical, our global air freight services ensure your cargo reaches its destination with unmatched speed and reliability. We partner with leading airlines to offer flexible routing and competitive rates.",
    icon: <Plane className="w-12 h-12 text-[#C9A050]" />,
    image: "/images/hero-bg-ultra.png", // Fallback to hero for now
    features: [
      "Express & Economy Options",
      "Door-to-Door Delivery",
      "Charter Services",
      "Temperature Controlled Cargo",
      "Hazardous Goods Handling"
    ],
    stats: [
      { label: "Transit Time", value: "1-3 Days" },
      { label: "Global Reach", value: "150+ Airports" },
      { label: "Reliability", value: "99.9%" }
    ]
  },
  "sea-freight": {
    title: "Sea Freight",
    subtitle: "Scalable Solutions for Global Trade",
    description: "Our ocean freight services provide cost-effective solutions for large volumes. From FCL to LCL, we manage the entire shipping process, ensuring compliance and timely delivery across all major trade lanes.",
    icon: <Ship className="w-12 h-12 text-[#C9A050]" />,
    image: "/images/hero-bg-ultra.png",
    features: [
      "FCL (Full Container Load)",
      "LCL (Less than Container Load)",
      "Project Cargo",
      "Port-to-Port & Door-to-Door",
      "Customs Clearance"
    ],
    stats: [
      { label: "Capacity", value: "Unlimited" },
      { label: "Network", value: "500+ Ports" },
      { label: "Cost Efficiency", value: "Maximum" }
    ]
  },
  "land-freight": {
    title: "Land Transport",
    subtitle: "Seamless Cross-Border Connectivity",
    description: "Connecting the GCC and beyond with a modern fleet of trucks. Our land transport network offers reliable road freight solutions for domestic and international distribution.",
    icon: <Truck className="w-12 h-12 text-[#C9A050]" />,
    image: "/images/hero-bg-ultra.png",
    features: [
      "FTL (Full Truck Load)",
      "LTL (Less than Truck Load)",
      "Refrigerated Transport",
      "Cross-Border Logistics",
      "GPS Tracked Fleet"
    ],
    stats: [
      { label: "Fleet Size", value: "200+ Units" },
      { label: "Coverage", value: "GCC Wide" },
      { label: "Safety", value: "ISO Certified" }
    ]
  },
  "customs-clearance": {
    title: "Customs Clearance",
    subtitle: "Seamless Border Compliance",
    description: "Navigate the complexities of international trade with our expert customs brokerage services. We handle all documentation, tariff classification, and regulatory compliance to ensure your goods clear customs without delays.",
    icon: <Shield className="w-12 h-12 text-[#C9A050]" />,
    image: "/images/hero-bg-ultra.png",
    features: [
      "Import & Export Clearance",
      "Tariff Classification",
      "Duty & Tax Calculation",
      "Trade Compliance Advisory",
      "Document Preparation"
    ],
    stats: [
      { label: "Clearance Time", value: "< 24 Hours" },
      { label: "Success Rate", value: "99.8%" },
      { label: "Ports Covered", value: "All UAE" }
    ]
  },
  "warehousing": {
    title: "Warehousing",
    subtitle: "Secure Storage Solutions",
    description: "State-of-the-art warehousing facilities in strategic locations across the UAE. Our comprehensive storage and distribution solutions include inventory management, pick & pack services, and temperature-controlled options.",
    icon: <Package className="w-12 h-12 text-[#C9A050]" />,
    image: "/images/hero-bg-ultra.png",
    features: [
      "Bonded & Free Zone Storage",
      "Inventory Management System",
      "Pick & Pack Services",
      "Temperature Controlled Units",
      "24/7 Security & CCTV"
    ],
    stats: [
      { label: "Storage Capacity", value: "50,000 sqm" },
      { label: "Locations", value: "5 Facilities" },
      { label: "Uptime", value: "99.9%" }
    ]
  }
};

export default function ServicePage() {
  const params = useParams();
  const slug = params.slug as string;
  const service = servicesData[slug] || servicesData["air-freight"]; // Default fallbak

  return (
    <main className="min-h-screen bg-white selection:bg-[#C9A050] selection:text-white pb-20">
      <Navbar />

      {/* Hero Header */}
      <section className="relative h-[60vh] flex items-center justify-center overflow-hidden bg-[#0A0B10]">
        <div className="absolute inset-0 opacity-40">
          {/* Placeholder for dynamic image based on service */}
          <div className="w-full h-full bg-gradient-to-r from-[#0A0B10] to-[#1A1A1A]" />
        </div>
        <div className="absolute inset-0 bg-gradient-to-t from-[#0A0B10] via-transparent to-transparent" />

        <div className="relative z-10 text-center max-w-4xl px-6">
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            className="w-20 h-20 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center mx-auto mb-8 backdrop-blur-md"
          >
            {service.icon}
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="font-playfair text-6xl md:text-8xl font-black text-white mb-6"
          >
            {service.title}
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-xl text-white/70 font-medium tracking-wide uppercase"
          >
            {service.subtitle}
          </motion.p>
        </div>
      </section>

      {/* Content Section */}
      <section className="py-24 px-6 max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-[1.5fr_1fr] gap-20">

        {/* Left: Description & Features */}
        <div>
          <motion.h2
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            className="font-playfair text-4xl font-bold text-[#1A1A1A] mb-8"
          >
            Overview
          </motion.h2>
          <p className="text-[#666] text-lg leading-relaxed mb-12">
            {service.description}
          </p>

          <h3 className="font-playfair text-2xl font-bold text-[#1A1A1A] mb-8">Key Capabilities</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {service.features.map((feature: string, i: number) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                className="flex items-center gap-4 p-4 rounded-xl bg-[#F9F9F7] border border-transparent hover:border-[#C9A050]/20 transition-all"
              >
                <CheckCircle className="text-[#C9A050]" size={20} />
                <span className="font-bold text-[#1A1A1A]">{feature}</span>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Right: Stats & Widget */}
        <div className="space-y-8">
          <div className="bg-[#1A1A1A] text-white p-10 rounded-[2.5rem] relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-[#C9A050]/20 blur-3xl rounded-full" />
            <h3 className="font-playfair text-2xl font-bold mb-8 relative z-10">Service Metrics</h3>
            <div className="space-y-6 relative z-10">
              {service.stats.map((stat: any, i: number) => (
                <div key={i} className="flex justify-between items-center pb-4 border-b border-white/10 last:border-0">
                  <span className="text-white/50 uppercase tracking-widest text-xs font-bold">{stat.label}</span>
                  <span className="text-xl font-playfair font-bold text-[#C9A050]">{stat.value}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-[#C9A050] p-10 rounded-[2.5rem] text-center">
            <h3 className="font-playfair text-3xl font-bold text-white mb-4">Ready to Ship?</h3>
            <p className="text-white/80 mb-8 font-medium">Get a competitive quote for your {service.title} requirements today.</p>
            <Link href="#quote" className="inline-block w-full bg-white text-[#C9A050] py-4 rounded-xl font-bold uppercase tracking-widest text-xs hover:bg-black hover:text-white transition-all">
              Request Quote
            </Link>
          </div>
        </div>
      </section>

      {/* Shared Quote Section */}
      <div id="quote">
        <QuoteSection />
      </div>

    </main>
  );
}
