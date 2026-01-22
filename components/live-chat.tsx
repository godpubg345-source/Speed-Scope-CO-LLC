"use client";

import { useEffect } from "react";

export default function LiveChat() {
    useEffect(() => {
        // Tawk.to Live Chat Integration
        // Replace with your Tawk.to property ID
        const tawkPropertyId = "XXXXXXXXXX"; // Get from tawk.to dashboard
        const tawkWidgetId = "default";

        if (typeof window !== "undefined" && tawkPropertyId !== "XXXXXXXXXX") {
            const script = document.createElement("script");
            script.async = true;
            script.src = `https://embed.tawk.to/${tawkPropertyId}/${tawkWidgetId}`;
            script.charset = "UTF-8";
            script.setAttribute("crossorigin", "*");

            document.body.appendChild(script);

            return () => {
                document.body.removeChild(script);
            };
        }
    }, []);

    // Render nothing - Tawk.to creates its own widget
    return null;
}

// Alternative: Custom chat button that opens WhatsApp/Email
export function ChatButton() {
    return (
        <button
            onClick={() => window.open("https://wa.me/971501234567", "_blank")}
            className="fixed bottom-24 right-6 z-40 w-14 h-14 bg-[#C9A050] rounded-full flex items-center justify-center shadow-xl hover:scale-110 transition-all group"
            aria-label="Live Chat"
        >
            <svg
                className="w-6 h-6 text-white"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
            >
                <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"
                />
            </svg>
            <span className="absolute -top-1 -right-1 w-4 h-4 bg-green-500 rounded-full border-2 border-white animate-pulse" />
        </button>
    );
}
