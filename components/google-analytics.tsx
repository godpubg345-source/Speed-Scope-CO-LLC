"use client";

import Script from "next/script";

const GA_TRACKING_ID = "G-XXXXXXXXXX"; // Replace with actual GA4 ID

export default function GoogleAnalytics() {
    return (
        <>
            <Script
                strategy="afterInteractive"
                src={`https://www.googletagmanager.com/gtag/js?id=${GA_TRACKING_ID}`}
            />
            <Script
                id="google-analytics"
                strategy="afterInteractive"
                dangerouslySetInnerHTML={{
                    __html: `
                        window.dataLayer = window.dataLayer || [];
                        function gtag(){dataLayer.push(arguments);}
                        gtag('js', new Date());
                        gtag('config', '${GA_TRACKING_ID}', {
                            page_path: window.location.pathname,
                        });
                    `,
                }}
            />
        </>
    );
}

// Event tracking helper functions
export const trackEvent = (action: string, category: string, label?: string, value?: number) => {
    if (typeof window !== "undefined" && (window as any).gtag) {
        (window as any).gtag("event", action, {
            event_category: category,
            event_label: label,
            value: value,
        });
    }
};

export const trackQuoteSubmission = (serviceType: string) => {
    trackEvent("quote_submission", "engagement", serviceType);
};

export const trackWhatsAppClick = () => {
    trackEvent("whatsapp_click", "engagement", "floating_button");
};

export const trackServicePageView = (serviceName: string) => {
    trackEvent("service_view", "page_view", serviceName);
};
