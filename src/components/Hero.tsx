import Image from "next/image";

const APP_URL = "https://recruiting-ai-agent.vercel.app/";

const candidates = [
    { seed: "alice", name: "Sophie M.", role: "Senior Backend Engineer", score: "97%", scoreClass: "bg-emerald-500/15 text-emerald-400" },
    { seed: "bob", name: "James T.", role: "Full-Stack Developer", score: "91%", scoreClass: "bg-emerald-500/15 text-emerald-400" },
    { seed: "carol", name: "Priya K.", role: "ML Engineer", score: "84%", scoreClass: "bg-amber-500/15 text-amber-400" },
];

const pipelineStages = [
    { label: "Applied", count: 247, pct: "100%" },
    { label: "Screened", count: 176, pct: "71%" },
    { label: "Interviewed", count: 89, pct: "36%" },
    { label: "Shortlisted", count: 44, pct: "18%" },
    { label: "Offered", count: 18, pct: "7%" },
];

export default function Hero() {
    return (
        <section className="relative min-h-screen grid grid-cols-1 lg:grid-cols-2 items-center gap-12 lg:gap-16 max-w-[1200px] mx-auto px-6 pt-28 pb-20">
            {/* Background effects */}
            <div className="hero-grid-bg absolute inset-0 pointer-events-none" />
            <div className="absolute -top-36 -left-24 w-[600px] h-[600px] bg-sky-500/20 rounded-full blur-[100px] pointer-events-none" />
            <div className="absolute top-12 -right-24 w-[500px] h-[500px] bg-indigo-500/15 rounded-full blur-[100px] pointer-events-none" />
            <div className="absolute bottom-0 left-1/3 w-[400px] h-[400px] bg-purple-500/10 rounded-full blur-[100px] pointer-events-none" />

            {/* Left — Copy */}
            <div className="relative z-10">
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-sky-400/10 border border-sky-400/20 text-sky-400 text-xs font-semibold mb-6">
                    <span className="w-2 h-2 bg-sky-400 rounded-full animate-pulse-dot" />
                    AI-Powered Recruitment Automation
                </div>

                <h1 className="font-[family-name:var(--font-poppins)] font-extrabold text-5xl sm:text-6xl lg:text-[4.5rem] leading-[1.07] mb-5">
                    Hire Smarter.<br />
                    <span className="gradient-text">Not Harder.</span>
                </h1>

                <p className="text-lg text-slate-400 leading-relaxed max-w-[520px] mb-9">
                    Talentlyx deploys AI recruiting agents that autonomously source, screen, and shortlist top candidates — so your team focuses on what matters most.
                </p>

                <div className="flex flex-wrap gap-4 mb-10">
                    <a
                        href={APP_URL}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 px-7 py-4 rounded-xl bg-gradient-to-r from-sky-500 to-indigo-500 text-white font-bold text-base shadow-xl shadow-sky-500/30 hover:shadow-sky-500/50 hover:-translate-y-0.5 transition-all duration-200"
                    >
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polygon points="5 3 19 12 5 21 5 3" /></svg>
                        Start Recruiting Free
                    </a>
                    <a
                        href="#how-it-works"
                        className="inline-flex items-center gap-2 px-7 py-4 rounded-xl border border-sky-400/30 text-sky-400 font-bold text-base hover:bg-sky-400/10 hover:-translate-y-0.5 transition-all duration-200"
                    >
                        See How It Works
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M5 12h14M12 5l7 7-7 7" /></svg>
                    </a>
                </div>

                {/* Trust row */}
                <div className="flex items-center gap-4">
                    <div className="flex">
                        {[1, 2, 3, 4, 5].map((i) => (
                            <Image
                                key={i}
                                src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${i}`}
                                alt="user"
                                width={36}
                                height={36}
                                className={`w-9 h-9 rounded-full border-2 border-[#050b16] bg-sky-900 ${i > 1 ? "-ml-2.5" : ""}`}
                            />
                        ))}
                    </div>
                    <div className="text-sm text-slate-400">
                        <div className="text-amber-400 text-sm mb-0.5">★★★★★</div>
                        Trusted by <strong className="text-slate-200">2,000+</strong> hiring teams worldwide
                    </div>
                </div>
            </div>

            {/* Right — Dashboard Preview */}
            <div className="relative z-10 lg:order-none order-first">
                {/* Floating badge - top */}
                <div className="absolute -top-4 right-3 z-20 flex items-center gap-2 px-4 py-2 bg-[#050b16]/90 border border-emerald-400/25 rounded-full text-xs text-emerald-400 backdrop-blur-md shadow-xl animate-badge-float-1">
                    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M22 11.08V12a10 10 0 11-5.93-9.14" /><polyline points="22 4 12 14.01 9 11.01" /></svg>
                    AI just screened 48 candidates
                </div>

                {/* Dashboard card */}
                <div className="bg-[#0f172a]/90 border border-white/[0.08] rounded-2xl overflow-hidden shadow-2xl shadow-black/50 backdrop-blur-xl animate-float">
                    {/* Topbar */}
                    <div className="bg-white/[0.03] border-b border-white/[0.07] px-4 py-3 flex items-center gap-3">
                        <div className="flex gap-1.5">
                            <span className="w-3 h-3 rounded-full bg-red-500/70" />
                            <span className="w-3 h-3 rounded-full bg-amber-500/70" />
                            <span className="w-3 h-3 rounded-full bg-emerald-500/70" />
                        </div>
                        <span className="text-xs text-slate-500 font-medium">Talentlyx — AI Recruiter Dashboard</span>
                    </div>

                    {/* Body */}
                    <div className="flex">
                        {/* Sidebar */}
                        <div className="hidden sm:flex w-36 border-r border-white/[0.07] p-3 flex-col gap-1">
                            {[
                                { icon: "M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z", label: "Dashboard", active: true },
                                { icon: "M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2M12 11a4 4 0 100-8 4 4 0 000 8z", label: "Candidates", active: false },
                                { icon: "M20 7H4a2 2 0 00-2 2v10a2 2 0 002 2h16a2 2 0 002-2V9a2 2 0 00-2-2zM16 3H8a2 2 0 00-2 2v2h12V5a2 2 0 00-2-2z", label: "Jobs", active: false },
                            ].map((item) => (
                                <div key={item.label} className={`flex items-center gap-2 px-2.5 py-2 rounded-lg text-xs font-medium transition-colors ${item.active ? "bg-sky-400/12 text-sky-400" : "text-slate-600"}`}>
                                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d={item.icon} /></svg>
                                    {item.label}
                                </div>
                            ))}
                        </div>

                        {/* Main */}
                        <div className="flex-1 p-4 min-w-0">
                            {/* Stats */}
                            <div className="grid grid-cols-3 gap-2.5 mb-4">
                                {[
                                    { val: "247", label: "Screened", cyan: false },
                                    { val: "94%", label: "Match Rate", cyan: true },
                                    { val: "3.2x", label: "Faster Hire", cyan: false },
                                ].map((s) => (
                                    <div key={s.label} className="bg-white/[0.03] border border-white/[0.07] rounded-lg p-2.5 text-center">
                                        <div className={`font-[family-name:var(--font-poppins)] font-bold text-xl ${s.cyan ? "text-sky-400" : "text-slate-100"}`}>{s.val}</div>
                                        <div className="text-[10px] text-slate-600 mt-0.5">{s.label}</div>
                                    </div>
                                ))}
                            </div>

                            {/* Pipeline */}
                            <div className="text-[10px] font-bold uppercase tracking-widest text-slate-500 mb-2">Pipeline</div>
                            <div className="flex flex-col gap-1.5 mb-3">
                                {pipelineStages.map((s) => (
                                    <div key={s.label} className="grid items-center gap-2" style={{ gridTemplateColumns: "65px 1fr 28px" }}>
                                        <span className="text-[10px] text-slate-600">{s.label}</span>
                                        <div className="h-1.5 bg-white/5 rounded-full overflow-hidden">
                                            <div className="h-full pipe-fill rounded-full" style={{ width: s.pct }} />
                                        </div>
                                        <span className="text-[10px] text-slate-500 text-right">{s.count}</span>
                                    </div>
                                ))}
                            </div>

                            {/* Candidates */}
                            <div className="text-[10px] font-bold uppercase tracking-widest text-slate-500 mb-2">Top Matches</div>
                            <div className="flex flex-col gap-2">
                                {candidates.map((c) => (
                                    <div key={c.seed} className="flex items-center gap-2.5 p-2 bg-white/[0.03] border border-white/[0.06] rounded-lg">
                                        <Image src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${c.seed}`} alt={c.name} width={28} height={28} className="w-7 h-7 rounded-full bg-sky-900/50 flex-shrink-0" />
                                        <div className="flex-1 min-w-0">
                                            <div className="text-xs font-semibold text-slate-200 truncate">{c.name}</div>
                                            <div className="text-[10px] text-slate-600 truncate">{c.role}</div>
                                        </div>
                                        <span className={`text-[11px] font-bold px-2 py-0.5 rounded-full flex-shrink-0 ${c.scoreClass}`}>{c.score}</span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>

                {/* Floating badge - bottom */}
                <div className="absolute -bottom-4 left-3 z-20 flex items-center gap-2 px-4 py-2 bg-[#050b16]/90 border border-white/[0.08] rounded-full text-xs text-slate-400 backdrop-blur-md shadow-xl animate-badge-float-2">
                    <span className="w-2 h-2 bg-emerald-400 rounded-full animate-live-dot" />
                    Live Recruiting Agent Active
                </div>
            </div>
        </section>
    );
}
