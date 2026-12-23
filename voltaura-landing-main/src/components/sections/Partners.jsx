import { useScrollAnimation } from '../../hooks/useScrollAnimation'

const BRANDS = ['TATA SOLAR', 'ADANI GREEN', 'RELIANCE', 'SUZLON', 'WAAREE', 'VIKRAM SOLAR']

export function Partners() {
    const ref = useScrollAnimation()

    return (
        <section ref={ref} className="fade-in-section py-16 border-y border-slate-100 dark:border-slate-800 bg-white/50 dark:bg-slate-900/30 overflow-hidden">
            <div className="max-w-7xl mx-auto px-6 mb-8">
                <p className="text-center text-xs uppercase font-bold tracking-widest text-slate-500">
                    Trusted by Industry Leaders
                </p>
            </div>
            
            {/* Simple CSS Marquee implementation */}
            <div className="relative w-full overflow-hidden flex whitespace-nowrap">
                <div className="animate-[marquee_20s_linear_infinite] flex items-center gap-16 px-8">
                    {BRANDS.map((b, i) => (
                        <span key={`${b}-${i}`} className="text-3xl font-black tracking-tighter text-slate-400 dark:text-slate-600 hover:text-primary transition-colors">
                            {b}
                        </span>
                    ))}
                    {/* Duplicate for infinite effect */}
                    {BRANDS.map((b, i) => (
                        <span key={`dup-${b}-${i}`} className="text-3xl font-black tracking-tighter text-slate-400 dark:text-slate-600 hover:text-primary transition-colors">
                            {b}
                        </span>
                    ))}
                </div>
            </div>
        </section>
    )
}
