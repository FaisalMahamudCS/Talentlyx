import Link from "next/link";

const APP_URL = "https://recruiting-ai-agent.vercel.app/";

const footerLinks = {
    Product: [
        { label: "Features", href: "#features" },
        { label: "How It Works", href: "#how-it-works" },
        { label: "Pricing", href: "#pricing" },
        { label: "Dashboard", href: APP_URL },
    ],
    Company: [
        { label: "About", href: "#" },
        { label: "Blog", href: "#" },
        { label: "Careers", href: "#" },
        { label: "Press", href: "#" },
    ],
    Legal: [
        { label: "Privacy Policy", href: "#" },
        { label: "Terms of Service", href: "#" },
        { label: "Security", href: "#" },
        { label: "Cookies", href: "#" },
    ],
};

export default function Footer() {
    return (
        <footer className="border-t border-white/[0.08] bg-black/30">
            <div className="max-w-[1200px] mx-auto px-6 pt-16 pb-12 grid grid-cols-1 gap-10 md:grid-cols-[2fr_repeat(3,1fr)]">
                {/* Brand */}
                <div>
                    <Link href="#" className="flex items-center gap-2.5 mb-4">
                        <svg width="24" height="24" viewBox="0 0 28 28" fill="none">
                            <path d="M14 2L25 8V20L14 26L3 20V8L14 2Z" stroke="url(#fl1)" strokeWidth="1.5" fill="none" />
                            <circle cx="14" cy="14" r="4" fill="url(#fl1)" />
                            <defs>
                                <linearGradient id="fl1" x1="3" y1="2" x2="25" y2="26" gradientUnits="userSpaceOnUse">
                                    <stop offset="0%" stopColor="#38bdf8" />
                                    <stop offset="100%" stopColor="#818cf8" />
                                </linearGradient>
                            </defs>
                        </svg>
                        <span className="font-[family-name:var(--font-poppins)] font-extrabold text-lg gradient-text">Talentlyx</span>
                    </Link>
                    <p className="text-sm text-slate-500 leading-relaxed max-w-[260px]">
                        AI-powered recruiting automation for modern hiring teams. Find better people, faster.
                    </p>
                    <div className="flex gap-3 mt-5">
                        {[
                            <path key="tw" d="M23 3a10.9 10.9 0 01-3.14 1.53 4.48 4.48 0 00-7.86 3v1A10.66 10.66 0 013 4s-4 9 5 13a11.64 11.64 0 01-7 2c9 5 20 0 20-11.5a4.5 4.5 0 00-.08-.83A7.72 7.72 0 0023 3z" />,
                            <><path key="li1" d="M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-2-2 2 2 0 00-2 2v7h-4v-7a6 6 0 016-6zM2 9h4v12H2z" /><circle key="li2" cx="4" cy="4" r="2" /></>,
                            <><path key="gh" d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 00-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0020 4.77 5.07 5.07 0 0019.91 1S18.73.65 16 2.48a13.38 13.38 0 00-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 005 4.77a5.44 5.44 0 00-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 009 18.13V22" /></>,
                        ].map((icon, i) => (
                            <a
                                key={i}
                                href="#"
                                className="w-9 h-9 rounded-lg border border-white/[0.08] flex items-center justify-center text-slate-500 hover:text-sky-400 hover:border-sky-400/30 hover:bg-sky-400/10 transition-all"
                            >
                                <svg width="16" height="16" viewBox="0 0 24 24" fill={i === 0 ? "currentColor" : "none"} stroke={i === 0 ? "none" : "currentColor"} strokeWidth={i === 0 ? 0 : 2}>
                                    {icon}
                                </svg>
                            </a>
                        ))}
                    </div>
                </div>

                {/* Link columns */}
                {Object.entries(footerLinks).map(([heading, links]) => (
                    <div key={heading}>
                        <h4 className="text-xs font-bold uppercase tracking-widest text-slate-400 mb-4">{heading}</h4>
                        <ul className="flex flex-col gap-3">
                            {links.map((link) => (
                                <li key={link.label}>
                                    <a
                                        href={link.href}
                                        target={link.href.startsWith("http") ? "_blank" : undefined}
                                        rel={link.href.startsWith("http") ? "noopener noreferrer" : undefined}
                                        className="text-sm text-slate-500 hover:text-slate-200 transition-colors"
                                    >
                                        {link.label}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>
                ))}
            </div>

            <div className="max-w-[1200px] mx-auto px-6 py-5 border-t border-white/[0.08] flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-slate-600">
                <span>© 2025 Talentlyx. All rights reserved.</span>
                <span>Built with ❤️ for hiring teams everywhere</span>
            </div>
        </footer>
    );
}
