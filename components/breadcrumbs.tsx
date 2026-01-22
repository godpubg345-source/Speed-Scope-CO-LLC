"use client";

import Link from "next/link";
import { ChevronRight, Home } from "lucide-react";

interface BreadcrumbItem {
    label: string;
    href?: string;
}

interface BreadcrumbsProps {
    items: BreadcrumbItem[];
}

export default function Breadcrumbs({ items }: BreadcrumbsProps) {
    return (
        <nav aria-label="Breadcrumb" className="py-4">
            <ol className="flex items-center gap-2 text-sm">
                <li>
                    <Link
                        href="/"
                        className="text-[#666] hover:text-[#C9A050] transition-colors flex items-center gap-1"
                    >
                        <Home className="w-4 h-4" />
                        <span className="sr-only">Home</span>
                    </Link>
                </li>

                {items.map((item, index) => (
                    <li key={index} className="flex items-center gap-2">
                        <ChevronRight className="w-4 h-4 text-[#999]" />
                        {item.href ? (
                            <Link
                                href={item.href}
                                className="text-[#666] hover:text-[#C9A050] transition-colors font-medium"
                            >
                                {item.label}
                            </Link>
                        ) : (
                            <span className="text-[#C9A050] font-bold">{item.label}</span>
                        )}
                    </li>
                ))}
            </ol>
        </nav>
    );
}
