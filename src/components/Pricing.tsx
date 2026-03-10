const APP_URL = "https://recruiting-ai-agent.vercel.app/";

const plans = [
    {
        name: "Starter",
        price: "Free",
        desc: "Perfect for startups and small teams exploring AI recruiting.",
        cta: "Get Started Free",
        href: APP_URL,
        featured: false,
        features: [
            "Up to 3 active jobs",
            "AI screening for 50 candidates/mo",
            "Basic pipeline visualization",
            "Email support",
        ],
    },
    {
        name: "Growth",
        badge: "Most Popular",
        price: "$79",
        period: "/mo",
        desc: "Built for growing companies ready to scale their hiring.",
        cta: "Start Free Trial",
        href: APP_URL,
        featured: true,
        features: [
            "Unlimited active jobs",
            "AI screening for 500 candidates/mo",
            "Advanced pipeline & analytics",
            "Bias-free AI evaluations",
            "Priority support",
        ],
    },
    {
        name: "Enterprise",
        price: "Custom",
        desc: "For large organizations with complex hiring needs.",
        cta: "Contact Sales",
        href: "mailto:hello@talentlyx.com",
        featured: false,
        features: [
            "Everything in Growth",
            "Unlimited AI screening",
            "Custom AI model fine-tuning",
            "HRIS integrations",
            "Dedicated success manager",
        ],
    },
];

function CheckIcon() {
    return (
        <svg className="flex-shrink-0 text-sky-400" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
            <polyline points="20 6 9 17 4 12" />
        </svg>
    );
}

export default function Pricing() {
    return (
        <section className="py-24" id="pricing">
            <div className="max-w-[1200px] mx-auto px-6">
                {/* Header */}
                <div className="text-center max-w-2xl mx-auto mb-16">
                    <div className="inline-block px-4 py-1.5 rounded-full bg-sky-400/10 border border-sky-400/20 text-sky-400 text-xs font-bold uppercase tracking-widest mb-5">
                        Pricing
                    </div>
                    <h2 className="font-[family-name:var(--font-poppins)] font-extrabold text-4xl md:text-5xl leading-tight mb-4">
                        Simple, transparent{" "}
                        <span className="gradient-text">pricing</span>
                    </h2>
                    <p className="text-slate-400 text-lg">Start free. Scale as you grow. No surprise fees.</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-center max-w-5xl mx-auto">
                    {plans.map((plan) => (
                        <div
                            key={plan.name}
                            className={`relative rounded-3xl p-8 border transition-all duration-300 hover:-translate-y-1 ${plan.featured
                                    ? "bg-gradient-to-b from-sky-400/[0.08] to-indigo-400/[0.04] border-sky-400/30 shadow-2xl shadow-sky-400/10 scale-[1.04]"
                                    : "bg-white/[0.04] border-white/[0.08] hover:border-sky-400/20 hover:shadow-xl hover:shadow-sky-400/10"
                                }`}
                        >
                            {plan.badge && (
                                <span className="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-gradient-to-r from-sky-500 to-indigo-500 text-white text-xs font-bold px-4 py-1 rounded-full">
                                    {plan.badge}
                                </span>
                            )}

                            <div className="font-[family-name:var(--font-poppins)] font-bold text-lg mb-3 text-slate-200">{plan.name}</div>

                            <div className="flex items-baseline gap-1 mb-3">
                                {plan.period && <span className="text-sky-400 text-xl font-bold">$</span>}
                                <span className="font-[family-name:var(--font-poppins)] font-extrabold text-5xl gradient-text leading-none">
                                    {plan.period ? plan.price.replace("$", "") : plan.price}
                                </span>
                                {plan.period && <span className="text-slate-500 text-sm">{plan.period}</span>}
                            </div>

                            <p className="text-slate-400 text-sm mb-6 leading-relaxed">{plan.desc}</p>

                            <ul className="flex flex-col gap-3 mb-8">
                                {plan.features.map((f) => (
                                    <li key={f} className="flex items-center gap-2.5 text-sm text-slate-300">
                                        <CheckIcon />
                                        {f}
                                    </li>
                                ))}
                            </ul>

                            <a
                                href={plan.href}
                                target={plan.href.startsWith("http") ? "_blank" : undefined}
                                rel={plan.href.startsWith("http") ? "noopener noreferrer" : undefined}
                                className={`w-full flex items-center justify-center py-3.5 rounded-xl font-semibold text-sm transition-all duration-200 hover:-translate-y-0.5 ${plan.featured
                                        ? "bg-gradient-to-r from-sky-500 to-indigo-500 text-white shadow-lg shadow-sky-500/30 hover:shadow-sky-500/50"
                                        : "border border-sky-400/30 text-sky-400 hover:bg-sky-400/10"
                                    }`}
                            >
                                {plan.cta}
                            </a>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
