const companies = ["Stripe", "Notion", "Linear", "Vercel", "Figma", "Loom", "Retool", "Rippling"];
const doubled = [...companies, ...companies];

export default function Logos() {
    return (
        <div className="py-10 border-y border-white/[0.07] overflow-hidden">
            <p className="text-center text-xs text-slate-600 uppercase tracking-widest mb-6">Trusted by teams at</p>
            <div className="overflow-hidden" style={{ maskImage: "linear-gradient(90deg, transparent, black 10%, black 90%, transparent)" }}>
                <div className="flex gap-16 w-max animate-scroll-logos">
                    {doubled.map((name, i) => (
                        <span key={i} className="font-[family-name:var(--font-poppins)] font-bold text-base text-slate-600 opacity-50 hover:opacity-90 hover:text-slate-400 transition-all cursor-default whitespace-nowrap">
                            {name}
                        </span>
                    ))}
                </div>
            </div>
        </div>
    );
}
