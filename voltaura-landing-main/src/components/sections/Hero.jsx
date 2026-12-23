import { useScrollAnimation } from '../../hooks/useScrollAnimation'

const STATS = [
    { value: '120+', label: 'Sites Analyzed' },
    { value: '1MW', label: 'Energy Optimized' },
    { value: '94%', label: 'Satisfaction Rate' },
]

export function Hero() {
    const ref = useScrollAnimation()

    return (
        <section
            id="hero"
            ref={ref}
            className="fade-in-section relative min-h-[80vh] sm:min-h-[90vh] flex items-center overflow-hidden py-16 sm:py-20"
        >
            {/* Solar panel background image */}
            <div className="absolute inset-0">
                <img
                    src="https://images.unsplash.com/photo-1509391366360-2e959784a276?w=1800&q=80"
                    alt="Solar panels"
                    width="1920"
                    height="1080"
                    fetchPriority="high"
                    decoding="async"
                    className="w-full h-full object-cover object-center"
                />
                {/* Dark overlay so text is readable */}
                <div className="absolute inset-0 bg-slate-900/70" />
                {/* Subtle primary glow */}
                <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-black/40" />
            </div>

            <div className="max-w-3xl mx-auto px-4 sm:px-6 w-full relative z-10 text-center">
                
                {/* Headline */}
                <h1 className="text-4xl sm:text-5xl md:text-7xl font-black leading-[0.95] tracking-tighter mb-6 sm:mb-8 text-white">
                    The Sun,<br/><span className="text-primary italic font-light">Decoded.</span>
                </h1>

                <p className="text-base sm:text-lg md:text-xl text-slate-200 max-w-xl mx-auto mb-8 leading-relaxed">
                    India's leading solar installation, operation &amp; maintenance company, serving homes, businesses, and industries.
                </p>

                {/* CTAs */}
                <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12">
                    <a href="#claim-subsidy" className="w-full sm:w-auto bg-primary text-background-dark px-7 py-3.5 rounded-xl font-bold text-base hover:shadow-2xl hover:shadow-primary/40 transition-all flex items-center justify-center gap-2 group">
                        Start Free Scan
                        <span className="material-symbols-outlined group-hover:translate-x-1 transition-transform">arrow_forward</span>
                    </a>
                    <a href="#testimonials" className="w-full sm:w-auto border-2 border-white/40 text-white px-7 py-3.5 rounded-xl font-bold text-base hover:bg-white/10 transition-all text-center">
                        View Portfolio
                    </a>
                </div>

                {/* Stats Bar */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6 pt-6 sm:pt-8 border-t border-white/20 max-w-xl mx-auto">
                    {STATS.map((stat) => (
                        <div key={stat.label} className="space-y-0">
                            <div className="text-2xl sm:text-3xl font-black text-white tracking-tight">{stat.value}</div>
                            <div className="text-[10px] sm:text-[11px] uppercase tracking-[0.2em] text-slate-300 font-bold">{stat.label}</div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}
