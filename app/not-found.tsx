import Link from "next/link";
import { ArrowLeft, Ship } from "lucide-react";

export default function NotFound() {
    return (
        <div className="h-screen w-screen bg-[#0A0B10] flex items-center justify-center text-center p-6 bg-[url('https://grainy-gradients.vercel.app/noise.svg')]">
            <div className="max-w-md">
                <div className="w-20 h-20 rounded-3xl bg-[#C9A050]/10 border border-[#C9A050]/20 flex items-center justify-center mx-auto mb-8">
                    <Ship className="w-10 h-10 text-[#C9A050]" />
                </div>
                <h1 className="font-playfair text-8xl font-black text-white mb-2">404</h1>
                <h2 className="text-[#C9A050] uppercase tracking-widest font-bold text-sm mb-6">Destination Not Found</h2>
                <p className="text-white/50 mb-10 leading-relaxed">
                    The page you are looking for seems to have drifted off course. Let's get you back on track.
                </p>
                <Link
                    href="/"
                    className="inline-flex items-center gap-3 bg-[#C9A050] text-white px-8 py-4 rounded-xl font-bold uppercase tracking-widest text-xs hover:bg-white hover:text-[#C9A050] transition-all"
                >
                    <ArrowLeft size={16} /> Return Home
                </Link>
            </div>
        </div>
    );
}
