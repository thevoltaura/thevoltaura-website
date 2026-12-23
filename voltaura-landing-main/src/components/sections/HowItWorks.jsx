import { SectionHeader } from '../ui/SectionHeader'
import { Icon } from '../ui/Icon'
import { useScrollAnimation } from '../../hooks/useScrollAnimation'

const FLOW_STEPS = [
    { icon: 'wb_sunny', title: 'Solar Energy', desc: 'Sunlight is captured by high-efficiency solar panels.', color: 'text-amber-500', bg: 'bg-amber-500/10' },
    { icon: 'engineering', title: 'Smart Integration', desc: 'The system seamlessly integrates with your home to provide stable, clean power.', color: 'text-primary', bg: 'bg-primary/10' },
    { icon: 'home', title: 'Power Your Home', desc: 'Clean energy is immediately used to power household appliances.', color: 'text-sky-500', bg: 'bg-sky-500/10' },
    { icon: 'electric_meter', title: 'Net Metering', desc: 'Excess power is exported to the local grid for credits.', color: 'text-green-500', bg: 'bg-green-500/10' },
]

export function HowItWorks() {
    const ref = useScrollAnimation()

    return (
        <section id="how-it-works" ref={ref} className="fade-in-section py-24 bg-white dark:bg-slate-900 border-t border-slate-100 dark:border-slate-800 overflow-hidden">
            <div className="max-w-7xl mx-auto px-6">
                
                <div className="text-center mb-20">
                    <span className="text-primary font-bold tracking-widest uppercase text-sm mb-4 block">How It Works</span>
                    <h2 className="text-3xl md:text-5xl font-bold text-slate-900 dark:text-white mb-6">
                        The Flow of <span className="font-serif italic text-primary">Clean Energy</span>
                    </h2>
                </div>

                <div className="relative max-w-5xl mx-auto">
                    {/* Connecting Line (Desktop) */}
                    <div className="absolute top-1/2 left-0 w-full h-1 bg-gradient-to-r from-amber-500 via-primary to-green-500 hidden md:block -translate-y-1/2 opacity-20 rounded-full" />

                    <div className="grid grid-cols-1 md:grid-cols-4 gap-8 md:gap-4 relative z-10">
                        {FLOW_STEPS.map((step, idx) => (
                            <div key={idx} className="flex flex-col items-center text-center group">
                                {/* Icon Circle */}
                                <div className={`size-24 rounded-full ${step.bg} ${step.color} flex items-center justify-center mb-6 shadow-lg border-4 border-white dark:border-slate-900 group-hover:scale-110 transition-transform duration-300 relative z-10`}>
                                    <Icon name={step.icon} size={40} />
                                </div>
                                
                                {/* Connecting Arrow (Mobile) */}
                                {idx < FLOW_STEPS.length - 1 && (
                                    <div className="md:hidden text-slate-300 dark:text-slate-700 my-2">
                                        <Icon name="arrow_downward" size={24} />
                                    </div>
                                )}

                                {/* Content */}
                                <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-3">{step.title}</h3>
                                <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed max-w-[200px]">
                                    {step.desc}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>

            </div>
        </section>
    )
}
