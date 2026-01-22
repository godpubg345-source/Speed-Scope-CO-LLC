export default function Loading() {
    return (
        <div className="h-screen w-screen flex items-center justify-center bg-[#0A0B10]">
            <div className="flex flex-col items-center gap-6">
                <div className="relative">
                    <div className="w-16 h-16 border-4 border-[#C9A050]/20 border-t-[#C9A050] rounded-full animate-spin" />
                    <div className="absolute inset-0 flex items-center justify-center">
                        <div className="w-2 h-2 bg-white rounded-full animate-pulse" />
                    </div>
                </div>
                <span className="text-[#C9A050] font-bold text-xs uppercase tracking-[0.3em] animate-pulse">
                    SpeedScope
                </span>
            </div>
        </div>
    );
}
