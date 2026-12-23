import { useScrollAnimation } from '../../hooks/useScrollAnimation'
import { Icon } from '../ui/Icon'
import { SolarAnalysisPanel } from '../ui/SolarAnalysisPanel'

export function About() {
    const ref = useScrollAnimation()

    return (
        <section id="about" ref={ref} className="fade-in-section py-24 bg-white dark:bg-slate-900 border-t border-slate-100 dark:border-slate-800">
            <div className="max-w-7xl mx-auto px-6">
                
                <div className="grid lg:grid-cols-2 gap-16 items-center mb-20">
                    <div className="space-y-6">
                        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 text-xs font-bold tracking-[0.1em] uppercase">
                            Our Story
                        </div>
                        <h2 className="text-3xl md:text-5xl font-bold text-slate-900 dark:text-white leading-tight">
                            Solar for Every Scale. <br />
                            <span className="text-primary italic">Powered by Intelligence.</span>
                        </h2>
                        <p className="text-lg text-slate-600 dark:text-slate-400 leading-relaxed max-w-xl">
                            Voltaura specializes in precision solar installations for every site, from compact residential rooftops to large-scale industrial mega-arrays. For homeowners, we handle the entire process of claiming your <strong className="font-semibold text-slate-800 dark:text-white">assured ₹78,000 government subsidy</strong>. For commercial and industrial clients, we offer our <strong className="font-semibold text-slate-800 dark:text-white">AI-Enhanced O&M subscription</strong>, a continuous care program backed by on-ground expert squads.
                        </p>
                    </div>

                    <div className="relative">
                        <SolarAnalysisPanel />
                        

                    </div>
                </div>

                <div className="grid md:grid-cols-2 gap-8">
                    {/* What We Do Card */}
                    <div className="p-10 rounded-3xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700 hover:border-primary/50 transition-colors group">
                        <div className="size-16 rounded-2xl bg-white dark:bg-slate-700 shadow-sm flex items-center justify-center text-primary mb-6 group-hover:scale-110 transition-transform">
                            <Icon name="domain" size={32} />
                        </div>
                        <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-4 font-serif">What We Actually Deliver</h3>
                        <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
                            From independent homes to large factories, we plan, design, and install complete solar systems built for the way each property really uses power. We also handle subsidy guidance end-to-end, so clients get clear numbers, clear timelines, and no guesswork.
                        </p>
                    </div>

                    {/* What Makes Us Different Card */}
                    <div className="p-10 rounded-3xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700 hover:border-primary/50 transition-colors group">
                        <div className="size-16 rounded-2xl bg-white dark:bg-slate-700 shadow-sm flex items-center justify-center text-primary mb-6 group-hover:scale-110 transition-transform">
                            <Icon name="bolt" size={32} />
                        </div>
                        <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-4 font-serif">Why Performance Stays High</h3>
                        <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
                            Installation is just the start. Our O&amp;M program combines live performance monitoring with on-ground service teams for cleaning, electrical troubleshooting, and physical rectification, so your system keeps producing at its best year after year.
                        </p>
                    </div>
                </div>

            </div>
        </section>
    )
}
