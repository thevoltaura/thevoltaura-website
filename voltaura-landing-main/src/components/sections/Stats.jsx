
import { useScrollAnimation } from '../../hooks/useScrollAnimation'

const STAT_ITEMS = [
    { value: '5+', label: 'Total Installations', desc: 'Growing across residential and commercial sectors.' },
    { value: '3+', label: 'Awards Won', desc: 'Recognized for innovation in renewable tech.' },
    { value: '95%', label: 'Service Resolution', desc: 'Issues resolved within 48 hours.' },
    { value: '₹1Cr+', label: 'Energy Savings', desc: 'Generated for our clients this year.' },
]

export function Stats() {
    const ref = useScrollAnimation()

    return (
        <section id="stats" ref={ref} className="fade-in-section py-24 bg-primary text-bg-dark border-t border-primary-dark">
            <div className="max-w-7xl mx-auto px-6">
                
                <div className="grid lg:grid-cols-12 gap-12 items-center">
                    
                    {/* Left Intro */}
                    <div className="lg:col-span-5">
                        <span className="font-bold tracking-widest uppercase text-sm mb-4 block text-bg-dark/70">Innovative Solar Startup</span>
                        <h2 className="text-3xl md:text-5xl font-black mb-6 leading-tight">
                            Powering Growth.<br />
                            <span className="font-serif italic font-normal text-bg-dark/80">Enabling Sustainability.</span>
                        </h2>
                        <p className="text-bg-dark/80 text-lg leading-relaxed mb-8">
                            We're building the future of renewable energy with cutting-edge technology, personalized service, and a commitment to making solar accessible to everyone.
                        </p>
                        <button className="px-8 py-4 rounded-xl bg-bg-dark text-white font-bold hover:shadow-2xl hover:bg-slate-900 transition-all flex items-center gap-2 w-fit">
                            Learn Our Story
                        </button>
                    </div>

                    {/* Right Grid */}
                    <div className="lg:col-span-7 grid sm:grid-cols-2 gap-6">
                        {STAT_ITEMS.map((stat, idx) => (
                            <div 
                                key={stat.label} 
                                className="bg-white/10 p-8 rounded-3xl border border-white/20 backdrop-blur-sm"
                            >
                                <div className="text-4xl lg:text-5xl font-black mb-3">{stat.value}</div>
                                <div className="text-lg font-bold mb-2">{stat.label}</div>
                                <p className="text-sm font-medium text-bg-dark/70 leading-relaxed">
                                    {stat.desc}
                                </p>
                            </div>
                        ))}
                    </div>

                </div>

            </div>
        </section>
    )
}
