import Image from "next/image";

const testimonials = [
    {
        quote:
            "Talentlyx reduced our time-to-hire by 60%. We went from spending 20 hours a week on screening to under 4. The AI shortlists are incredibly accurate.",
        name: "Sarah K.",
        role: "Head of Talent, TechCo",
        seed: "sarah",
        featured: false,
    },
    {
        quote:
            "We were skeptical at first, but Talentlyx's AI agent found candidates we would have completely missed. Our last 5 hires all came from AI-sourced shortlists.",
        name: "Marcus L.",
        role: "CTO, BuildFast Inc.",
        seed: "marcus",
        featured: true,
    },
    {
        quote:
            "The bias-free screening is a game changer for our DEI goals. Our team diversity improved significantly in just two hiring cycles with Talentlyx.",
        name: "Priya N.",
        role: "VP of People, Scale Labs",
        seed: "priya",
        featured: false,
    },
];

export default function Testimonials() {
    return (
        <section className="py-24">
            <div className="max-w-[1200px] mx-auto px-6">
                {/* Header */}
                <div className="text-center max-w-2xl mx-auto mb-16">
                    <div className="inline-block px-4 py-1.5 rounded-full bg-sky-400/10 border border-sky-400/20 text-sky-400 text-xs font-bold uppercase tracking-widest mb-5">
                        Testimonials
                    </div>
                    <h2 className="font-[family-name:var(--font-poppins)] font-extrabold text-4xl md:text-5xl leading-tight">
                        What hiring teams{" "}
                        <span className="gradient-text">are saying</span>
                    </h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-center">
                    {testimonials.map((t) => (
                        <div
                            key={t.name}
                            className={`rounded-2xl p-7 border transition-all duration-300 hover:-translate-y-1 ${t.featured
                                    ? "bg-gradient-to-b from-sky-400/10 to-indigo-400/[0.05] border-sky-400/25 shadow-xl shadow-sky-400/10 scale-[1.03]"
                                    : "bg-white/[0.04] border-white/[0.08] hover:border-sky-400/20 hover:shadow-xl hover:shadow-sky-400/10"
                                }`}
                        >
                            <div className="text-amber-400 text-sm mb-4">★★★★★</div>
                            <p className="text-slate-300 text-sm leading-relaxed italic mb-6">
                                &ldquo;{t.quote}&rdquo;
                            </p>
                            <div className="flex items-center gap-3">
                                <Image
                                    src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${t.seed}`}
                                    alt={t.name}
                                    width={40}
                                    height={40}
                                    className="w-10 h-10 rounded-full bg-sky-900/50"
                                />
                                <div>
                                    <div className="text-sm font-semibold text-slate-200">{t.name}</div>
                                    <div className="text-xs text-slate-500">{t.role}</div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
