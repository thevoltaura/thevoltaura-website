import { Icon } from '../ui/Icon'
import { useScrollAnimation } from '../../hooks/useScrollAnimation'

const STEPS = [
    { icon: 'center_focus_weak', title: 'Site Visit', desc: 'Comprehensive analysis of your property architecture and energy requirements.', offset: false },
    { icon: 'view_in_ar', title: 'Analyze', desc: 'Precision modeling to simulate sunlight exposure and optimize system yield.', offset: true },
    { icon: 'architecture', title: 'Install', desc: 'Seamless integration ensuring solar panels enhance your property\'s aesthetic.', offset: false },
    { icon: 'monitoring', title: 'Monitor', desc: 'Real-time energy optimization through our advanced smart monitoring dashboard.', offset: true },
]

const ROTATIONS = ['rotate-3', '-rotate-6', 'rotate-6', '-rotate-3']

export function Process() {
    const ref = useScrollAnimation()

    return (
        <section id="process" ref={ref} className="fade-in-section py-16 sm:py-24 bg-black text-white relative overflow-hidden curved-path">
            {/* Blobs */}
            <div className="absolute top-0 left-1/4 w-64 h-64 sm:w-96 sm:h-96 bg-primary/5 rounded-full blur-3xl pointer-events-none" />
            <div className="absolute bottom-0 right-1/4 w-64 h-64 sm:w-96 sm:h-96 bg-primary/5 rounded-full blur-3xl pointer-events-none" />

            <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
                <div className="mb-12 sm:mb-16 text-center">
                    <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4 leading-tight">Our Celestial Workflow</h2>
                    <p className="text-zinc-300 text-base sm:text-lg leading-relaxed max-w-2xl mx-auto">
                        We've refined the transition to solar into a seamless, high-tech journey from initial visit to lifetime monitoring.
                    </p>
                </div>

                <div className="relative">
                    {/* Flowing dashed line */}
                    <svg className="absolute top-1/2 left-0 w-full h-24 -translate-y-1/2 hidden lg:block overflow-visible" fill="none" viewBox="0 0 1200 100">
                        <path
                            d="M0,50 Q150,0 300,50 T600,50 T900,50 T1200,50"
                            stroke="url(#gline)"
                            strokeDasharray="8 8"
                            strokeWidth="2"
                        />
                        <defs>
                            <linearGradient id="gline" gradientUnits="userSpaceOnUse" x1="0" x2="1200">
                                <stop stopColor="#f49d25" stopOpacity="0" />
                                <stop offset="0.5" stopColor="#f49d25" />
                                <stop offset="1" stopColor="#f49d25" stopOpacity="0" />
                            </linearGradient>
                        </defs>
                    </svg>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 sm:gap-12 relative z-20">
                        {STEPS.map((step, i) => (
                            <div key={step.title} className={`flex flex-col items-center text-center group ${step.offset ? 'lg:mt-12' : ''}`}>
                                <div className="relative mb-6">
                                    <div className={`size-16 sm:size-20 rounded-2xl bg-zinc-900 border border-zinc-800 flex items-center justify-center group-hover:bg-primary group-hover:text-bg-dark transition-all duration-500 ${ROTATIONS[i]} group-hover:rotate-0 shadow-xl shadow-black/40`}>
                                        <Icon name={step.icon} size={30} />
                                    </div>
                                    <div className="absolute -top-2 -right-2 size-6 rounded-full bg-primary text-bg-dark text-xs font-black flex items-center justify-center">
                                        {i + 1}
                                    </div>
                                </div>
                                <h3 className="text-xl font-bold mb-3">{step.title}</h3>
                                <p className="text-sm text-zinc-300 leading-relaxed max-w-xs">{step.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    )
}
