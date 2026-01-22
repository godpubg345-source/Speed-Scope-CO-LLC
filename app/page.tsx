"use client";

import Navbar from "@/components/navbar";
import Hero from "@/components/hero";
import Partners from "@/components/partners";
import StatsCounter from "@/components/stats-counter";
import ServicesGrid from "@/components/services-grid";
import ProcessSection from "@/components/process-section";
import IndustriesSection from "@/components/industries-section";
import GlobalNetwork from "@/components/global-network";
import FAQSection from "@/components/faq-section";
import BlogPreview from "@/components/blog-preview";
import AboutSection from "@/components/about-section";
import Testimonials from "@/components/testimonials";
import QuoteSection from "@/components/quote-section";
import Newsletter from "@/components/newsletter";
import ShippingCalculator from "@/components/shipping-calculator";
import ScrollToTop from "@/components/scroll-to-top";
import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight, Globe, Shield, Clock, Zap, HeadphonesIcon, Target, Ship, Mail, Phone, MapPin, Facebook, Instagram, Linkedin, Twitter } from "lucide-react";

export default function Home() {
  return (
    <main className="min-h-screen bg-white selection:bg-[#C9A050] selection:text-white">
      <Navbar />
      <section id="home"><Hero /></section>
      <Partners />
      <StatsCounter />
      <section id="services"><ServicesGrid /></section>
      <section id="process"><ProcessSection /></section>
      <section id="industries"><IndustriesSection /></section>
      <section id="network"><GlobalNetwork /></section>
      <FAQSection />
      <BlogPreview />
      <section id="about"><AboutSection /></section>

      {/* Why Choose Us Section */}
      <section className="py-28 px-6 relative bg-white overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_0%_0%,_rgba(201,160,80,0.03)_0%,transparent_50%)]" />
        <div className="absolute bottom-0 right-0 w-full h-full bg-[radial-gradient(circle_at_100%_100%,_rgba(201,160,80,0.03)_0%,transparent_50%)]" />

        <div className="max-w-7xl mx-auto relative z-10">
          <div className="text-center mb-20">
            <span className="text-[#C9A050] font-bold tracking-[0.3em] uppercase text-xs mb-4 block">Infrastructure</span>
            <h2 className="font-playfair text-4xl md:text-6xl font-bold text-[#1A1A1A] tracking-tight mb-6">
              The <span className="gold-gradient-text italic">Logistics</span> Standard
            </h2>
            <p className="text-[#6B6B6B] text-lg font-medium max-w-2xl mx-auto leading-relaxed">
              Engineered for precision. Built for scale. SpeedScope delivers the operational backbone for global commerce.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { title: "Global Intelligence", desc: "Adaptive route optimization connecting 150+ economic zones.", icon: <Globe className="w-6 h-6" /> },
              { title: "Protocol Security", desc: "Military-grade handling standards with multi-tier risk mitigation.", icon: <Shield className="w-6 h-6" /> },
              { title: "Velocity First", desc: "Prioritized transit lanes for time-critical mission parameters.", icon: <Zap className="w-6 h-6" /> },
              { title: "Command Center", desc: "24/7 dedicated operational oversight and mission support.", icon: <HeadphonesIcon className="w-6 h-6" /> },
              { title: "Precision Costing", desc: "Algorithmically optimized pricing for maximum fiscal efficiency.", icon: <Target className="w-6 h-6" /> },
              { title: "Quantum Visibility", desc: "Sub-second tracking updates with predictive arrival analytics.", icon: <Clock className="w-6 h-6" /> }
            ].map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05 }}
                viewport={{ once: true }}
                className="bg-white border border-[#E5E2DB] p-10 rounded-[2.5rem] group hover:border-[#C9A050] hover:shadow-[0_20px_40px_rgba(201,160,80,0.05)] transition-all duration-500"
              >
                <div className="w-14 h-14 rounded-2xl bg-[#C9A050]/5 flex items-center justify-center text-[#C9A050] mb-8 group-hover:bg-[#C9A050] group-hover:text-white transition-all duration-500 group-hover:scale-110 shadow-sm">
                  {item.icon}
                </div>
                <h4 className="text-xl font-outfit font-black text-[#1A1A1A] mb-4 uppercase tracking-tight">{item.title}</h4>
                <p className="text-[#6B6B6B] font-medium text-sm leading-[1.8] group-hover:text-[#1A1A1A] transition-colors">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <div id="quote"><QuoteSection /></div>
      <Testimonials />

      {/* Corporate Benchmarks (Stats) */}
      <section className="py-32 px-6 bg-[#1A1A1A] relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-10 mix-blend-overlay"></div>
        <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-[#C9A050]/50 to-transparent"></div>

        <div className="max-w-7xl mx-auto relative z-10">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-12 text-center">
            {[
              { value: "08", label: "Years Mastery", suffix: "" },
              { value: "150", label: "Global Nodes", suffix: "+" },
              { value: "1250", label: "Client Assets", suffix: "+" },
              { value: "45", label: "Monthly Tons", suffix: "k+" },
            ].map((stat, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ delay: i * 0.1, duration: 0.8 }}
                viewport={{ once: true }}
                className="group cursor-default"
              >
                <div className="flex justify-center items-baseline gap-1 mb-2">
                  <span className="font-playfair text-6xl md:text-8xl font-black gold-gradient-text tracking-tighter opacity-80 group-hover:opacity-100 transition-opacity">
                    {stat.value}
                  </span>
                  <span className="text-3xl font-playfair font-black text-[#C9A050]">{stat.suffix}</span>
                </div>
                <p className="text-white/30 font-bold uppercase tracking-[0.4em] text-[10px]">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-32 px-6 bg-elegant relative">
        <div className="max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 50, scale: 0.95 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            viewport={{ once: true }}
            className="p-16 md:p-24 rounded-[3rem] glass-gold relative overflow-hidden text-center shadow-2xl border border-white/60"
          >
            <div className="absolute top-0 right-0 w-96 h-96 bg-[#C9A050]/10 blur-[150px] rounded-full mix-blend-multiply" />
            <div className="absolute bottom-0 left-0 w-80 h-80 bg-[#C9A050]/10 blur-[120px] rounded-full mix-blend-multiply" />

            <h2 className="font-playfair text-5xl md:text-7xl font-bold text-foreground mb-8 tracking-tight relative z-10 leading-tight">
              Ready to Ship with <br /><span className="gold-gradient-text">Excellence?</span>
            </h2>
            <p className="text-foreground-muted text-lg md:text-xl mb-12 max-w-2xl mx-auto font-medium leading-relaxed relative z-10">
              Partner with <span className="text-foreground font-bold">Speed scope logistics co llc</span> for unparalleled efficiency, reliability, and global reach.
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-6 relative z-10">
              <button className="btn-gold px-12 py-6 rounded-full font-bold text-lg inline-flex items-center justify-center gap-4 cursor-pointer shadow-xl hover:shadow-2xl hover:shadow-[#C9A050]/20 transition-all">
                Get Your Custom Quote <ArrowRight className="w-5 h-5" />
              </button>
              <button className="btn-outline-gold px-12 py-6 rounded-full font-bold text-lg cursor-pointer bg-white/50 backdrop-blur-md hover:bg-[#C9A050] hover:text-white transition-all">
                Call Us: +971 4 000 0000
              </button>
            </div>
          </motion.div>
        </div>
      </section>

      <ShippingCalculator />

      {/* Newsletter */}
      <Newsletter />

      {/* Footer */}
      <footer id="footer" className="py-24 px-6 bg-[#FAFAF8] border-t border-[#C9A050]/20 relative">
        <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-transparent via-[#C9A050]/30 to-transparent"></div>
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 mb-20">
            <div className="lg:col-span-4">
              <Link href="/" className="flex items-center gap-3 mb-4 group">
                <div className="w-14 h-14 rounded-2xl gold-gradient flex items-center justify-center shadow-lg group-hover:scale-105 transition-transform duration-300">
                  <Ship className="w-8 h-8 text-white" />
                </div>
                <div className="flex flex-col">
                  <span className="font-outfit font-black text-2xl text-foreground tracking-tight">SPEEDSCOPE</span>
                  <span className="font-arabic text-[#C9A050] text-sm font-bold">سبيد سكوب لخدمات الشحن</span>
                </div>
              </Link>
              <div className="flex items-center gap-2 mb-6">
                <div className="flex gap-0.5 h-3 items-center opacity-80">
                  <div className="w-1 h-full bg-[#FF0000]"></div>
                  <div className="w-3 h-full flex flex-col">
                    <div className="h-1/3 bg-[#007A33]"></div>
                    <div className="h-1/3 bg-[#FFFFFF]"></div>
                    <div className="h-1/3 bg-[#000000]"></div>
                  </div>
                </div>
                <span className="text-[10px] font-bold text-foreground-muted uppercase tracking-widest">Licensed in UAE</span>
              </div>
              <p className="text-foreground-muted text-lg font-medium leading-relaxed max-w-sm mb-10">
                Premier logistics and freight forwarding services in Dubai, UAE. Delivering comprehensive air, sea, and land transport solutions globally since 2017.
              </p>
              <div className="flex gap-4">
                {[Facebook, Instagram, Linkedin, Twitter].map((Icon, i) => (
                  <a key={i} href="#" className="w-12 h-12 rounded-full bg-white border border-[#E5E2DB] flex items-center justify-center text-foreground-muted hover:bg-[#C9A050] hover:text-white hover:border-[#C9A050] transition-all duration-300 shadow-sm">
                    <Icon className="w-5 h-5" />
                  </a>
                ))}
              </div>
            </div>

            <div className="lg:col-span-8 grid grid-cols-2 md:grid-cols-4 gap-10">
              <div>
                <h4 className="font-bold text-[#C9A050] text-xs uppercase tracking-[0.25em] mb-8">Services</h4>
                <ul className="space-y-4 text-foreground-muted font-medium">
                  <li><Link href="#" className="hover:text-[#C9A050] transition-colors">Air Freight</Link></li>
                  <li><Link href="#" className="hover:text-[#C9A050] transition-colors">Sea Freight</Link></li>
                  <li><Link href="#" className="hover:text-[#C9A050] transition-colors">Land Freight</Link></li>
                  <li><Link href="#" className="hover:text-[#C9A050] transition-colors">Customs Clearance</Link></li>
                  <li><Link href="#" className="hover:text-[#C9A050] transition-colors">Warehousing</Link></li>
                </ul>
              </div>
              <div>
                <h4 className="font-bold text-[#C9A050] text-xs uppercase tracking-[0.25em] mb-8">Company</h4>
                <ul className="space-y-4 text-foreground-muted font-medium">
                  <li><Link href="#" className="hover:text-[#C9A050] transition-colors">About Us</Link></li>
                  <li><Link href="#" className="hover:text-[#C9A050] transition-colors">Our Team</Link></li>
                  <li><Link href="#" className="hover:text-[#C9A050] transition-colors">Careers</Link></li>
                  <li><Link href="#" className="hover:text-[#C9A050] transition-colors">Blog</Link></li>
                </ul>
              </div>
              <div>
                <h4 className="font-bold text-[#C9A050] text-xs uppercase tracking-[0.25em] mb-8">Legal</h4>
                <ul className="space-y-4 text-foreground-muted font-medium">
                  <li><Link href="#" className="hover:text-[#C9A050] transition-colors">Privacy Policy</Link></li>
                  <li><Link href="#" className="hover:text-[#C9A050] transition-colors">Terms of Service</Link></li>
                  <li><Link href="#" className="hover:text-[#C9A050] transition-colors">Cookie Policy</Link></li>
                </ul>
              </div>
              <div>
                <h4 className="font-bold text-[#C9A050] text-xs uppercase tracking-[0.25em] mb-8">Contact</h4>
                <ul className="space-y-5 text-foreground-muted font-medium">
                  <li className="flex items-start gap-4"><Mail className="w-5 h-5 text-[#C9A050] shrink-0" /><span>info@speedscopelogistics.com</span></li>
                  <li className="flex items-start gap-4"><Phone className="w-5 h-5 text-[#C9A050] shrink-0" /><span>+971 4 000 0000</span></li>
                  <li className="flex items-start gap-4"><MapPin className="w-5 h-5 text-[#C9A050] shrink-0" /><span>Dubai, UAE</span></li>
                </ul>
              </div>
            </div>
          </div>

          <div className="pt-8 border-t border-[#E5E2DB] flex flex-col md:flex-row justify-between items-center gap-6">
            <div className="text-foreground-muted text-sm font-medium">
              © 2025 Speed scope logistics co llc. All Rights Reserved.
            </div>
            <div className="flex gap-8 text-foreground-muted font-medium text-xs uppercase tracking-wider">
              <Link href="#" className="hover:text-[#C9A050] transition-colors">Privacy</Link>
              <Link href="#" className="hover:text-[#C9A050] transition-colors">Terms</Link>
              <Link href="#" className="hover:text-[#C9A050] transition-colors">Sitemap</Link>
            </div>
          </div>
        </div>
      </footer>

      {/* WhatsApp Floating Button */}
      <a
        href="https://wa.me/971501234567"
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 z-50 w-16 h-16 bg-[#25D366] rounded-full flex items-center justify-center shadow-2xl hover:scale-110 hover:shadow-[0_0_30px_rgba(37,211,102,0.5)] transition-all duration-300 group"
        aria-label="Chat on WhatsApp"
      >
        <svg className="w-8 h-8 text-white" fill="currentColor" viewBox="0 0 24 24">
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
        </svg>
        <span className="absolute -top-2 -right-2 w-5 h-5 bg-red-500 rounded-full flex items-center justify-center text-white text-xs font-bold animate-pulse">1</span>
      </a>

      {/* Scroll to Top Button */}
      <ScrollToTop />
    </main>
  );
}
