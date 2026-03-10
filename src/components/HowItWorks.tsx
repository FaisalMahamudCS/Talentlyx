const steps = [
    {
        num: "01",
        title: "Create Your Job",
        desc: "Define the role, requirements, location type, and any specific criteria. Our AI helps you write the perfect job description that attracts the right talent.",
        icon: "M11 4H4a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2v-7M18.5 2.5a2.121 2.121 0 013 3L12 15l-4 1 1-4 9.5-9.5z",
    },
    {
        num: "02",
        title: "AI Screens & Scores",
        desc: "The moment applications arrive, Talentlyx's AI agent analyzes every resume, matches skills to requirements, and generates a ranked shortlist — automatically.",
        icon: "M21 21l-4.35-4.35M11 19a8 8 0 100-16 8 8 0 000 16z",
    },
    {
        num: "03",
        title: "Review & Hire",
        desc: "Your team reviews only the top AI-curated candidates. No more wading through hundreds of unqualified resumes. Focus on the people who matter.",
        icon: "M22 11.08V12a10 10 0 11-5.93-9.14M22 4L12 14.01l-3-3",
    },
];

export default function HowItWorks() {
    return (
        <section className="py-24 bg-gradient-to-b from-transparent via-sky-400/[0.03] to-transparent" id="how-it-works">
            <div className="max-w-[1200px] mx-auto px-6">
                {/* Header */}
                <div className="text-center max-w-2xl mx-auto mb-16">
                    <div className="inline-block px-4 py-1.5 rounded-full bg-sky-400/10 border border-sky-400/20 text-sky-400 text-xs font-bold uppercase tracking-widest mb-5">
                        Process
                    </div>
                    <h2 className="font-[family-name:var(--font-poppins)] font-extrabold text-4xl md:text-5xl leading-tight mb-4">
                        From job post to{" "}
                        <span className="gradient-text">hired in 3 steps</span>
                    </h2>
                    <p className="text-slate-400 text-lg leading-relaxed">
                        Talentlyx handles the heavy lifting — you just approve the best candidates.
                    </p>
                </div>

                {/* Steps */}
                <div className="max-w-2xl mx-auto flex flex-col gap-0">
                    {steps.map((step, i) => (
                        <div key={step.num} className="relative grid grid-cols-[64px_1fr] gap-6 pb-12 last:pb-0">
                            {/* Number */}
                            <div className="font-[family-name:var(--font-poppins)] font-extrabold text-4xl leading-none gradient-text opacity-30 pt-1">
                                {step.num}
                            </div>

                            {/* Card */}
                            <div className="group flex items-start gap-5 bg-white/[0.04] border border-white/[0.08] rounded-2xl p-6 hover:border-sky-400/25 hover:bg-white/[0.06] hover:shadow-xl hover:shadow-sky-400/10 transition-all duration-300">
                                <div className="w-13 h-13 flex-shrink-0 w-12 h-12 rounded-xl bg-sky-400/10 border border-sky-400/20 flex items-center justify-center">
                                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#38bdf8" strokeWidth="1.5">
                                        <path d={step.icon} />
                                    </svg>
                                </div>
                                <div>
                                    <h3 className="font-[family-name:var(--font-poppins)] font-bold text-lg mb-2 text-slate-100">{step.title}</h3>
                                    <p className="text-slate-400 text-sm leading-relaxed">{step.desc}</p>
                                </div>
                            </div>

                            {/* Connector line */}
                            {i < steps.length - 1 && (
                                <div className="absolute left-8 top-[100%] -translate-x-1/2 w-px h-12 bg-gradient-to-b from-sky-400/30 to-transparent" />
                            )}
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
