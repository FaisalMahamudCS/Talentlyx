const features = [
    {
        title: "Autonomous AI Screening",
        description:
            "Deploy AI agents that analyze resumes, score candidates against your job requirements, and rank applicants by fit — in real-time without human intervention.",
        icon: "M12 2a10 10 0 100 20A10 10 0 0012 2zM12 6v6l4 2",
        large: true,
        visual: true,
    },
    {
        title: "Smart Job Creation",
        description:
            "Describe your role in plain language and let AI generate optimized job descriptions, required skills, and scoring criteria automatically.",
        icon: "M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z",
        large: false,
    },
    {
        title: "Candidate Pipeline",
        description:
            "Visualize your entire recruiting funnel from application to offer with intelligent status updates and AI recommendations.",
        icon: "M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2M12 11a4 4 0 100-8 4 4 0 000 8zM23 21v-2a4 4 0 00-3-3.87M16 3.13a4 4 0 010 7.75",
        large: false,
    },
    {
        title: "Real-Time Analytics",
        description:
            "Get instant insights into your hiring funnel, time-to-hire, AI match rates, and diversity metrics to continuously improve your strategy.",
        icon: "M22 12l-4 0-3 9-6-18-3 9-4 0",
        large: false,
    },
    {
        title: "Bias-Free Evaluation",
        description:
            "Our AI evaluates candidates solely on qualifications, helping you build diverse teams and eliminate unconscious bias from your process.",
        icon: "M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z",
        large: false,
    },
    {
        title: "Instant Job Posting",
        description:
            "Publish jobs across Remote, Onsite, and Hybrid categories instantly from a centralized dashboard with a single click.",
        icon: "M13 2L3 14h9l-1 8 10-12h-9l1-8z",
        large: false,
    },
];

const screeningBars = [
    { label: "Resume Analysis", pct: 94 },
    { label: "Skills Match", pct: 87 },
    { label: "Culture Fit", pct: 91 },
];

export default function Features() {
    return (
        <section className="py-24" id="features">
            <div className="max-w-[1200px] mx-auto px-6">
                {/* Header */}
                <div className="text-center max-w-2xl mx-auto mb-16">
                    <div className="inline-block px-4 py-1.5 rounded-full bg-sky-400/10 border border-sky-400/20 text-sky-400 text-xs font-bold uppercase tracking-widest mb-5">
                        Features
                    </div>
                    <h2 className="font-[family-name:var(--font-poppins)] font-extrabold text-4xl md:text-5xl leading-tight mb-4">
                        Everything you need to{" "}
                        <span className="gradient-text">hire at speed</span>
                    </h2>
                    <p className="text-slate-400 text-lg leading-relaxed">
                        Talentlyx combines autonomous AI agents with powerful automation to transform your entire recruiting workflow.
                    </p>
                </div>

                {/* Grid */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-5 auto-rows-auto">
                    {features.map((f, i) => (
                        <div
                            key={f.title}
                            className={`group relative bg-white/[0.04] border border-white/[0.08] rounded-2xl p-7 transition-all duration-300 hover:bg-white/[0.07] hover:border-sky-400/20 hover:-translate-y-1 hover:shadow-xl hover:shadow-sky-400/10 overflow-hidden ${i === 0 ? "md:row-span-2" : ""
                                }`}
                        >
                            {/* Shimmer on top edge */}
                            <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-sky-400/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                            <div className="w-14 h-14 rounded-xl bg-sky-400/10 border border-sky-400/20 flex items-center justify-center mb-5">
                                <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#38bdf8" strokeWidth="1.5">
                                    <path d={f.icon} />
                                </svg>
                            </div>

                            <h3 className="font-[family-name:var(--font-poppins)] font-bold text-lg mb-3 text-slate-100">{f.title}</h3>
                            <p className="text-slate-400 text-sm leading-relaxed">{f.description}</p>

                            {/* Screening visual for large card */}
                            {f.visual && (
                                <div className="mt-6 bg-black/30 border border-white/[0.07] rounded-xl p-4">
                                    {screeningBars.map((s) => (
                                        <div key={s.label} className="mb-3 last:mb-0">
                                            <div className="flex justify-between text-xs mb-1.5">
                                                <span className="text-slate-500">{s.label}</span>
                                                <span className="text-sky-400 font-bold">{s.pct}%</span>
                                            </div>
                                            <div className="h-1.5 bg-white/5 rounded-full overflow-hidden">
                                                <div
                                                    className="h-full rounded-full pipe-fill"
                                                    style={{ width: `${s.pct}%` }}
                                                />
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
