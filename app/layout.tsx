import type { Metadata } from "next";
import { Outfit, Inter, Playfair_Display } from "next/font/google";
import "./main.css";

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: {
    default: "SpeedScope Logistics Co. LLC | Global Freight Forwarding",
    template: "%s | SpeedScope Logistics"
  },
  description: "Premier logistics provider in Dubai, UAE. Expert Air, Sea, and Land freight forwarding solutions connecting the Middle East to the World.",
  keywords: ["Freight Forwarding Dubai", "Logistics UAE", "Air Cargo", "Sea Freight", "Land Transport", "Customs Clearance Dubai", "SpeedScope Logistics"],
  authors: [{ name: "SpeedScope Logistics" }],
  creator: "SpeedScope Logistics",
  publisher: "SpeedScope Logistics",
  metadataBase: new URL("https://speedscopelogistics.com"),
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "SpeedScope Logistics Co. LLC | Global Freight Mastery",
    description: "Delivering excellence in Air, Sea, and Land freight. Your trusted logistics partner in Dubai, UAE.",
    url: "https://speedscopelogistics.com",
    siteName: "SpeedScope Logistics",
    locale: "en_UAE",
    type: "website",
    images: [
      {
        url: "/images/hero-bg-ultra.png", // Using our premium hero bg as preview for now
        width: 1200,
        height: 630,
        alt: "SpeedScope Logistics - Global Operations",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "SpeedScope Logistics - Redefining Global Trade",
    description: "Premium logistics solutions from Dubai to the world.",
    images: ["/images/hero-bg-ultra.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

import GoogleAnalytics from "@/components/google-analytics";
import CookieConsent from "@/components/cookie-consent";

// JSON-LD Structured Data for Business
const jsonLd = {
  "@context": "https://schema.org",
  "@type": "LogisticsService",
  "name": "SpeedScope Logistics Co. LLC",
  "description": "Premier freight forwarding and logistics solutions in Dubai, UAE. Air, Sea, and Land transport services.",
  "url": "https://speedscopelogistics.com",
  "logo": "https://speedscopelogistics.com/images/logo.png",
  "telephone": "+971-50-123-4567",
  "email": "info@speedscopelogistics.com",
  "address": {
    "@type": "PostalAddress",
    "addressLocality": "Dubai",
    "addressRegion": "Dubai",
    "addressCountry": "AE"
  },
  "geo": {
    "@type": "GeoCoordinates",
    "latitude": "25.2048",
    "longitude": "55.2708"
  },
  "areaServed": ["UAE", "GCC", "Middle East", "Worldwide"],
  "serviceType": ["Air Freight", "Sea Freight", "Land Transport", "Customs Clearance", "Warehousing"],
  "priceRange": "$$",
  "openingHoursSpecification": {
    "@type": "OpeningHoursSpecification",
    "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
    "opens": "08:00",
    "closes": "18:00"
  },
  "sameAs": [
    "https://www.linkedin.com/company/speedscope-logistics",
    "https://www.instagram.com/speedscopelogistics"
  ]
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="manifest" href="/manifest.json" />
        <meta name="theme-color" content="#C9A050" />
        <link rel="apple-touch-icon" href="/icons/icon-192x192.png" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className={`${inter.variable} ${outfit.variable} ${playfair.variable} font-inter bg-elegant bg-mesh-gold min-h-screen`}>
        <GoogleAnalytics />
        {children}
        <CookieConsent />
      </body>
    </html>
  );
}
