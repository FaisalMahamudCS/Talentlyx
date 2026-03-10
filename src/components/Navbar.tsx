"use client";

import { useState, useEffect } from "react";
import Link from "next/link";

const APP_URL = "https://recruiting-ai-agent.vercel.app/";

export default function Navbar() {
    const [scrolled, setScrolled] = useState(false);
    const [mobileOpen, setMobileOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => setScrolled(window.scrollY > 20);
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    const navLinks = [
        { href: "#features", label: "Features" },
        { href: "#how-it-works", label: "How It Works" },
        { href: "#metrics", label: "Results" },
        { href: "#pricing", label: "Pricing" },
    ];

    return (
        <nav
            className={`fixed top-0 left-0 right-0 z-50 h-[68px] flex items-center px-6 transition-all duration-300 ${scrolled
                    ? "bg-[#050b16]/90 backdrop-blur-xl border-b border-white/[0.08]"
                    : "bg-transparent border-b border-transparent"
                }`}
        >
            <div className="max-w-[1200px] w-full mx-auto flex items-center gap-10">
                {/* Logo */}
                <Link href="#" className="flex items-center gap-2.5 flex-shrink-0 group">
                    <div className="w-9 h-9 flex items-center justify-center">
                        <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
                            <path d="M14 2L25 8V20L14 26L3 20V8L14 2Z" stroke="url(#lg1)" strokeWidth="1.5" fill="none" />
                            <circle cx="14" cy="14" r="4" fill="url(#lg1)" />
                            <line x1="14" y1="6" x2="14" y2="10" stroke="url(#lg1)" strokeWidth="1.5" />
                            <line x1="14" y1="18" x2="14" y2="22" stroke="url(#lg1)" strokeWidth="1.5" />
                            <line x1="7" y1="10" x2="11" y2="12" stroke="url(#lg1)" strokeWidth="1.5" />
                            <line x1="17" y1="16" x2="21" y2="18" stroke="url(#lg1)" strokeWidth="1.5" />
                            <line x1="21" y1="10" x2="17" y2="12" stroke="url(#lg1)" strokeWidth="1.5" />
                            <line x1="7" y1="18" x2="11" y2="16" stroke="url(#lg1)" strokeWidth="1.5" />
                            <defs>
                                <linearGradient id="lg1" x1="3" y1="2" x2="25" y2="26" gradientUnits="userSpaceOnUse">
                                    <stop offset="0%" stopColor="#38bdf8" />
                                    <stop offset="100%" stopColor="#818cf8" />
                                </linearGradient>
                            </defs>
                        </svg>
                    </div>
                    <span className="font-[family-name:var(--font-poppins)] font-extrabold text-xl gradient-text">
                        Talentlyx
                    </span>
                </Link>

                {/* Desktop links */}
                <ul className="hidden md:flex items-center gap-8 flex-1">
                    {navLinks.map((l) => (
                        <li key={l.href}>
                            <a
                                href={l.href}
                                className="text-sm text-slate-400 hover:text-slate-100 transition-colors relative group"
                            >
                                {l.label}
                                <span className="absolute -bottom-1 left-0 h-px w-0 bg-sky-400 group-hover:w-full transition-all duration-300" />
                            </a>
                        </li>
                    ))}
                </ul>

                {/* Actions */}
                <div className="hidden md:flex items-center gap-3 ml-auto">
                    <a
                        href={APP_URL}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-sm font-semibold text-slate-400 hover:text-slate-100 transition-colors px-4 py-2"
                    >
                        Log In
                    </a>
                    <a
                        href={APP_URL}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-sm font-semibold px-5 py-2.5 rounded-lg bg-gradient-to-r from-sky-500 to-indigo-500 text-white shadow-lg shadow-sky-500/30 hover:shadow-sky-500/50 hover:-translate-y-0.5 transition-all duration-200"
                    >
                        Get Started Free
                    </a>
                </div>

                {/* Mobile menu button */}
                <button
                    className="md:hidden ml-auto flex flex-col gap-1.5 p-1.5"
                    onClick={() => setMobileOpen(!mobileOpen)}
                    aria-label="Toggle menu"
                >
                    <span className={`block w-5 h-0.5 bg-slate-400 transition-all ${mobileOpen ? "rotate-45 translate-y-2" : ""}`} />
                    <span className={`block w-5 h-0.5 bg-slate-400 transition-all ${mobileOpen ? "opacity-0" : ""}`} />
                    <span className={`block w-5 h-0.5 bg-slate-400 transition-all ${mobileOpen ? "-rotate-45 -translate-y-2" : ""}`} />
                </button>
            </div>

            {/* Mobile menu */}
            {mobileOpen && (
                <div className="absolute top-[68px] left-0 right-0 bg-[#050b16]/98 border-b border-white/[0.08] px-6 py-4 flex flex-col gap-4 md:hidden">
                    {navLinks.map((l) => (
                        <a
                            key={l.href}
                            href={l.href}
                            className="text-slate-300 font-medium"
                            onClick={() => setMobileOpen(false)}
                        >
                            {l.label}
                        </a>
                    ))}
                    <a
                        href={APP_URL}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-center font-semibold px-5 py-3 rounded-lg bg-gradient-to-r from-sky-500 to-indigo-500 text-white"
                    >
                        Get Started Free
                    </a>
                </div>
            )}
        </nav>
    );
}
