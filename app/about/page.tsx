import Navbar from "@/components/navbar";
import AboutHero from "@/components/about/about-hero";
import CompanyTimeline from "@/components/about/company-timeline";
import Certifications from "@/components/about/certifications";
import Testimonials from "@/components/testimonials";
import QuoteSection from "@/components/quote-section";
import Link from "next/link";
import { Ship, Facebook, Instagram, Linkedin, Twitter, Mail, Phone, MapPin } from "lucide-react";

export default function AboutPage() {
    return (
        <main className="min-h-screen bg-white">
            <Navbar />

            <AboutHero />

            {/* Mission Statement */}
            <section className="py-24 px-6 bg-white">
                <div className="max-w-4xl mx-auto text-center">
                    <h3 className="font-playfair text-3xl font-bold text-foreground mb-8">Our Mission</h3>
                    <p className="text-2xl md:text-3xl text-foreground-muted font-light italic leading-relaxed">
                        "To provide world-class logistics solutions that empower businesses to grow globally, through precision, reliability, and an unyielding commitment to service excellence."
                    </p>
                </div>
            </section>

            <CompanyTimeline />

            <Certifications />

            <Testimonials />

            <section className="py-24 px-6 bg-[#FAFAF8] text-center">
                <h2 className="font-playfair text-4xl font-bold mb-8">Ready to Work With Us?</h2>
                <Link href="/contact" className="btn-gold px-10 py-4 rounded-full font-bold uppercase tracking-wider shadow-lg">
                    Contact Our Team
                </Link>
            </section>

            {/* Reusing Footer from Home (Ideally should be a component, duplicating for speed now) */}
            <footer className="py-24 px-6 bg-[#FAFAF8] border-t border-[#C9A050]/20 relative">
                <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-transparent via-[#C9A050]/30 to-transparent"></div>
                <div className="max-w-7xl mx-auto">
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 mb-20">
                        <div className="lg:col-span-4">
                            <Link href="/" className="flex items-center gap-3 mb-8 group">
                                <div className="w-14 h-14 rounded-2xl gold-gradient flex items-center justify-center shadow-lg group-hover:scale-105 transition-transform duration-300">
                                    <Ship className="w-8 h-8 text-white" />
                                </div>
                                <span className="font-outfit font-black text-2xl text-foreground tracking-tight">SPEEDSCOPE</span>
                            </Link>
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
                                    <li><Link href="/about" className="hover:text-[#C9A050] transition-colors">About Us</Link></li>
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
        </main>
    );
}
