const APP_URL = "https://recruiting-ai-agent.vercel.app/";

export default function CTA() {
    return (
        <section className="relative py-32 overflow-hidden text-center">
            {/* Background orbs */}
            <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-sky-500/20 rounded-full blur-[120px] pointer-events-none -translate-x-1/2" />
            <div className="absolute bottom-0 right-1/4 w-[400px] h-[400px] bg-indigo-500/15 rounded-full blur-[100px] pointer-events-none" />

            <div className="relative z-10 max-w-3xl mx-auto px-6">
                <h2 className="font-[family-name:var(--font-poppins)] font-extrabold text-4xl md:text-6xl leading-[1.07] mb-5">
                    Ready to transform{" "}
                    <span className="gradient-text">your hiring?</span>
                </h2>
                <p className="text-slate-400 text-lg leading-relaxed mb-10 max-w-xl mx-auto">
                    Join 2,000+ teams already using Talentlyx to hire smarter. Start free — no credit card required.
                </p>

                <a
                    href={APP_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-10 py-5 rounded-xl bg-gradient-to-r from-sky-500 to-indigo-500 text-white font-bold text-lg shadow-2xl shadow-sky-500/40 hover:shadow-sky-500/60 hover:-translate-y-1 transition-all duration-200"
                    style={{ boxShadow: "0 0 40px rgba(56,189,248,0.35), 0 8px 30px rgba(14,165,233,0.35)" }}
                >
                    Get Started Free
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M5 12h14M12 5l7 7-7 7" />
                    </svg>
                </a>

                <p className="mt-5 text-xs text-slate-600">
                    ✓ Free plan available &nbsp;·&nbsp; ✓ No credit card &nbsp;·&nbsp; ✓ Setup in 2 minutes
                </p>
            </div>
        </section>
    );
}
