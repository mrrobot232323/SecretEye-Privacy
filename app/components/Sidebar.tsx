"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";


import { ChevronDown } from "lucide-react";

export function Sidebar() {
    const pathname = usePathname();
    const [activeHash, setActiveHash] = useState("");
    const [isPoliciesOpen, setIsPoliciesOpen] = useState(true);

    useEffect(() => {
        // Function to handle scroll and update active hash
        const handleScroll = () => {
            // Only run this logic if we are on the policy page
            if (pathname !== "/policy") return;

            const sections = ["privacy", "subscription-refund", "shipping", "terms"];

            // Check if we are at the bottom of the page
            if ((window.innerHeight + Math.round(window.scrollY)) >= document.body.offsetHeight - 50) {
                setActiveHash(`#${sections[sections.length - 1]}`);
                return;
            }

            let current = "";
            for (const sectionId of sections) {
                const element = document.getElementById(sectionId);
                if (element) {
                    // Activate section if we've scrolled past its top (minus offset)
                    if (window.scrollY >= (element.offsetTop - 150)) {
                        current = sectionId;
                    }
                }
            }

            if (current) {
                setActiveHash(`#${current}`);
            }
        };

        window.addEventListener("scroll", handleScroll);
        // Initial check
        handleScroll();

        return () => {
            window.removeEventListener("scroll", handleScroll);
        };
    }, [pathname]);

    useEffect(() => {
        // Update hash on mount and when it changes
        const updateHash = () => {
            if (typeof window !== "undefined") {
                setActiveHash(window.location.hash);
            }
        };

        updateHash();

        window.addEventListener("hashchange", updateHash);
        // Also listen to click events on anchor links if necessary, 
        // but next/link should update the URL.

        return () => {
            window.removeEventListener("hashchange", updateHash);
        };
    }, []);

    // Update hash when pathname changes (e.g. navigating from / to /policy#privacy)
    useEffect(() => {
        if (typeof window !== "undefined") {
            setActiveHash(window.location.hash);
        }
    }, [pathname]);

    const isActive = (path: string, hash?: string) => {
        if (hash) {
            return pathname === path && activeHash === hash;
        }
        // For root path, exact match
        if (path === "/") {
            return pathname === "/";
        }
        // generic matching can be added here
        return pathname === path;
    };

    return (
        <aside className="w-64 bg-slate-50 border-r border-slate-200 sticky top-14 h-[calc(100vh-3.5rem)] overflow-y-auto hidden md:block">
            <div className="p-6">
                <nav className="space-y-6">
                    <div>
                        <Link
                            href="/"
                            className={`block px-2 py-1.5 text-sm font-bold rounded-md transition-colors ${isActive("/")
                                ? "text-slate-900 bg-slate-200"
                                : "text-slate-600 hover:text-slate-900 hover:bg-slate-100"
                                }`}
                        >
                            Introduction
                        </Link>
                    </div>

                    <div>
                        <button
                            onClick={() => setIsPoliciesOpen(!isPoliciesOpen)}
                            className="w-full flex items-center gap-2 px-2 text-xs font-semibold text-slate-500 mb-2 hover:text-slate-700 transition-colors"
                        >
                            <span>Privacy and Policies</span>
                            <ChevronDown
                                className={`w-4 h-4 transition-transform duration-200 ${isPoliciesOpen ? "" : "-rotate-90"}`}
                            />
                        </button>

                        {isPoliciesOpen && (
                            <div className="space-y-1">
                                <Link
                                    href="/policy#privacy"
                                    onClick={() => setActiveHash("#privacy")}
                                    className={`block px-2 py-1.5 text-xs font-medium rounded-md transition-colors ${isActive("/policy", "#privacy")
                                        ? "text-slate-900 bg-slate-200"
                                        : "text-slate-600 hover:text-slate-900 hover:bg-slate-100"
                                        }`}
                                >
                                    Privacy Policy
                                </Link>
                                <Link
                                    href="/policy#subscription-refund"
                                    onClick={() => setActiveHash("#subscription-refund")}
                                    className={`block px-2 py-1.5 text-xs font-medium rounded-md transition-colors ${isActive("/policy", "#subscription-refund")
                                        ? "text-slate-900 bg-slate-200"
                                        : "text-slate-600 hover:text-slate-900 hover:bg-slate-100"
                                        }`}
                                >
                                    Subscription & Refund Policy
                                </Link>
                                <Link
                                    href="/policy#shipping"
                                    onClick={() => setActiveHash("#shipping")}
                                    className={`block px-2 py-1.5 text-xs font-medium rounded-md transition-colors ${isActive("/policy", "#shipping")
                                        ? "text-slate-900 bg-slate-200"
                                        : "text-slate-600 hover:text-slate-900 hover:bg-slate-100"
                                        }`}
                                >
                                    Shipping Policy
                                </Link>
                            </div>
                        )}
                    </div>

                    <div>
                        <Link
                            href="/terms"
                            className={`block px-2 py-1.5 text-sm font-bold rounded-md transition-colors ${isActive("/terms")
                                ? "text-slate-900 bg-slate-200"
                                : "text-slate-600 hover:text-slate-900 hover:bg-slate-100"
                                }`}
                        >
                            Terms & Conditions
                        </Link>
                    </div>
                </nav>
            </div>

            <div className="absolute bottom-0 left-0 right-0 p-4 border-t border-slate-200 bg-slate-50/80 backdrop-blur-sm">
                <p className="text-xs text-slate-400 text-center">
                    © 2026 SecretEye
                </p>
            </div>
        </aside>
    );
}
