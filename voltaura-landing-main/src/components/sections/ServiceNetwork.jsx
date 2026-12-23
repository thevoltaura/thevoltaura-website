import { useScrollAnimation } from '../../hooks/useScrollAnimation'
import { Icon } from '../ui/Icon'

const OAM_STEPS = [
    { title: 'AI-Enhanced Monitoring', desc: 'Continuous real-time tracking of your plant to instantly detect yield drops or anomalies.' },
    { title: 'Expert Cleaning Teams', desc: 'Scheduled physical cleaning crews dispatched everywhere to maintain peak panel efficiency.' },
    { title: 'Electrical Maintenance', desc: 'Rapid response squads for inverter faults, string failures, or grid-sync issues.' },
    { title: 'Physical Rectification', desc: 'On-ground experts to immediately repair physical damage to hardware or mounting structures.' },
]

export function ServiceNetwork() {
    const ref = useScrollAnimation()

    return (
        <section id="service-network" ref={ref} className="fade-in-section py-14 sm:py-16 bg-bg-light dark:bg-bg-dark border-t border-slate-100 dark:border-slate-800">
            <div className="max-w-7xl mx-auto px-4 sm:px-6">
                
                <div className="text-center mb-10">
                    <span className="text-primary font-bold tracking-widest uppercase text-sm mb-4 block">Commercial & Industrial</span>
                    <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-slate-900 dark:text-white mb-6">
                        AI-Enhanced <span className="font-serif italic text-primary">O&M Subscription</span>
                    </h2>
                    <p className="text-slate-600 dark:text-slate-400 max-w-2xl mx-auto text-base sm:text-lg">
                        Solar is an investment that requires continuous care. Subscribe to our comprehensive Operations & Maintenance service for expert teams stationed across the nation.
                    </p>
                </div>

                <div className="max-w-2xl mx-auto">

                    {/* O&M Steps */}
                    <div className="space-y-4">
                        {OAM_STEPS.map((step, idx) => (
                            <div key={idx} className="flex gap-4 sm:gap-6 group">
                                <div className="flex flex-col items-center">
                                    <div className="size-10 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-400 group-hover:bg-primary group-hover:text-bg-dark font-black flex items-center justify-center transition-colors">
                                        {idx + 1}
                                    </div>
                                    {idx !== OAM_STEPS.length - 1 && (
                                        <div className="w-[2px] h-full bg-slate-100 dark:bg-slate-800 my-2 group-hover:bg-primary/20 transition-colors" />
                                    )}
                                </div>
                                <div className="pb-3">
                                    <h4 className="text-xl font-bold text-slate-900 dark:text-white mb-2">{step.title}</h4>
                                    <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed">
                                        {step.desc}
                                    </p>
                                </div>
                            </div>
                        ))}
                        
                        <button
                            type="button"
                            disabled
                            aria-disabled="true"
                            className="group w-full sm:w-auto px-6 py-3 rounded-xl border-2 border-primary text-primary font-bold hover:bg-primary hover:text-bg-dark transition-colors flex items-center justify-center gap-2 cursor-not-allowed"
                        >
                            <Icon name="handyman" size={20} />
                            <span className="relative inline-block min-w-[150px] sm:min-w-[170px] text-left">
                                <span className="transition-opacity duration-150 opacity-100 group-hover:opacity-0">Subscribe to O&M Care</span>
                                <span className="absolute left-0 top-0 transition-opacity duration-150 opacity-0 group-hover:opacity-100">Coming Soon</span>
                            </span>
                        </button>
                    </div>

                </div>

            </div>
        </section>
    )
}
