"use client";

import { useEffect, useRef } from "react";

const metrics = [
    { val: 78, suffix: "%", label: "Reduction in screening time", decimal: false },
    { val: 3.2, suffix: "x", label: "Faster time-to-hire", decimal: true },
    { val: 94, suffix: "%", label: "Candidate match accuracy", decimal: false },
    { val: 2000, suffix: "+", label: "Teams using Talentlyx", decimal: false },
];

function useCountUp(target: number, decimal: boolean, duration = 2000) {
    const ref = useRef<HTMLSpanElement>(null);
    const started = useRef(false);

    useEffect(() => {
        const el = ref.current;
        if (!el) return;

        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting && !started.current) {
                    started.current = true;
                    const start = performance.now();
                    const step = (now: number) => {
                        const progress = Math.min((now - start) / duration, 1);
                        const eased = 1 - Math.pow(1 - progress, 3);
                        const current = eased * target;
                        el.textContent = decimal ? current.toFixed(1) : Math.floor(current).toLocaleString();
                        if (progress < 1) requestAnimationFrame(step);
                    };
                    requestAnimationFrame(step);
                }
            },
            { threshold: 0.5 }
        );
        observer.observe(el);
        return () => observer.disconnect();
    }, [target, decimal, duration]);

    return ref;
}

function MetricItem({ val, suffix, label, decimal }: typeof metrics[0]) {
    const ref = useCountUp(val, decimal);
    return (
        <div className="relative text-center">
            <div className="inline-flex items-baseline gap-0.5">
                <span
                    ref={ref}
                    className="font-[family-name:var(--font-poppins)] font-extrabold text-5xl md:text-6xl gradient-text"
                >
                    0
                </span>
                <span className="font-[family-name:var(--font-poppins)] font-extrabold text-3xl md:text-4xl text-sky-400">
                    {suffix}
                </span>
            </div>
            <p className="mt-3 text-slate-400 text-sm">{label}</p>
        </div>
    );
}

export default function Metrics() {
    return (
        <section
            className="py-24 bg-gradient-to-r from-sky-400/[0.06] via-indigo-400/[0.06] to-purple-400/[0.04] border-y border-white/[0.07]"
            id="metrics"
        >
            <div className="max-w-[1200px] mx-auto px-6">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-12">
                    {metrics.map((m, i) => (
                        <div key={i} className={`${i < metrics.length - 1 ? "md:border-r border-white/[0.07]" : ""} md:px-6`}>
                            <MetricItem {...m} />
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
