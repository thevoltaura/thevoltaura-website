import { Link } from 'react-router-dom'
import { Icon } from '../components/ui/Icon'
import { useSEO } from '../hooks/useSEO'

const FEATURES = [
    {
        icon: 'business',
        title: 'Load & Demand Analysis',
        desc: 'We audit your monthly consumption patterns, peak demand periods, and tariff structure to right-size a system that maximises ROI and avoids costly over-engineering.',
    },
    {
        icon: 'architecture',
        title: 'Custom Rooftop & Carport Design',
        desc: 'Whether it\'s a flat commercial terrace, sloped warehouse roof, or a solar carport for your parking lot, our engineers deliver structurally certified, aesthetically clean designs.',
    },
    {
        icon: 'currency_rupee',
        title: 'Accelerated Depreciation & Tax Benefits',
        desc: 'Commercial solar installations qualify for 40% accelerated depreciation in Year 1 under India\'s Income Tax Act, significantly reducing your net capex.',
    },
    {
        icon: 'swap_horiz',
        title: 'Net Metering & Open Access',
        desc: 'Sell surplus power back to the grid or leverage Open Access regulations to trade renewable energy credits, turning your asset into an additional revenue stream.',
    },
    {
        icon: 'groups',
        title: 'Dedicated Project Manager',
        desc: 'A single point of contact handles all coordination including civil, electrical, DISCOM liaisoning, and hand-over, so your operations are never disrupted.',
    },
    {
        icon: 'support_agent',
        title: 'O&M Subscription',
        desc: 'Post-installation, subscribe to our AI-Enhanced O&M plan: remote monitoring, quarterly cleaning, inverter servicing, and rapid-response field teams.',
    },
]

const SECTORS = [
    { icon: 'local_mall', label: 'IT Parks & Offices' },
    { icon: 'warehouse', label: 'Warehouses & Logistics' },
    { icon: 'hotel', label: 'Hotels & Hospitality' },
    { icon: 'school', label: 'Schools & Colleges' },
    { icon: 'local_hospital', label: 'Hospitals & Clinics' },
    { icon: 'store', label: 'Retail & Malls' },
]

const STEPS = [
    { num: '01', title: 'Energy Audit', desc: 'We study 12 months of consumption data and site layout to model the optimal system.' },
    { num: '02', title: 'Financial Modelling', desc: 'Detailed capex/opex/ROI report including depreciation benefits and payback simulation.' },
    { num: '03', title: 'Design & Approval', desc: 'CAD-precise layout submitted for structural approval and DISCOM sanction.' },
    { num: '04', title: 'Installation', desc: 'Certified crews complete installation within agreed timelines with minimal operational disruption.' },
    { num: '05', title: 'Commissioning & Handover', desc: 'Grid synchronisation, net meter activation, and full system training for your team.' },
    { num: '06', title: 'Ongoing O&M', desc: 'Real-time monitoring dashboard + scheduled maintenance keeps performance at peak.' },
]

export default function CommercialHubs() {
    useSEO({
        title: 'Commercial Solar Solutions - Voltaura | Business Energy Systems',
        description: 'Enterprise-grade solar solutions for businesses. Load analysis, custom rooftop design, net metering, accelerated depreciation benefits, and dedicated project management.',
        keywords: 'commercial solar, business solar energy, solar for companies, net metering, commercial solar installation',
        ogImage: 'https://thevoltaura.com/images/indus-solar.webp'
    })
    return (
        <main className="pt-24 bg-bg-light dark:bg-bg-dark min-h-screen">

            {/* Hero */}
            <section className="py-16 sm:py-20 bg-gradient-to-br from-primary/10 via-transparent to-transparent border-b border-slate-100 dark:border-slate-800">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 grid lg:grid-cols-2 gap-10 sm:gap-12 items-center">
                    <div>
                        <span className="inline-block text-primary font-bold tracking-widest uppercase text-sm mb-4">For Businesses</span>
                        <h1 className="text-4xl sm:text-5xl md:text-7xl font-black text-slate-900 dark:text-white leading-tight mb-6">
                            Commercial <br /><span className="font-serif italic text-primary">Solar Hubs</span>
                        </h1>
                        <p className="text-base sm:text-xl text-slate-600 dark:text-slate-400 leading-relaxed mb-8 max-w-xl">
                            Slash your commercial electricity bill by up to 90% while unlocking tax depreciation benefits. We build, commission, and maintain solar power plants for offices, retail, warehouses, and hospitality, with zero operational disruption.
                        </p>
                        <div className="flex flex-col sm:flex-row sm:flex-wrap gap-4">
                            <Link to="/#calculator" className="w-full sm:w-auto text-center px-7 py-3.5 bg-primary text-bg-dark font-bold rounded-xl hover:brightness-110 transition-all">
                                Get ROI Report
                            </Link>
                            <Link to="/" className="w-full sm:w-auto text-center px-7 py-3.5 border-2 border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-300 font-bold rounded-xl hover:border-primary transition-colors">
                                ← Back to Home
                            </Link>
                        </div>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        {[
                            { value: '40%', label: 'Accelerated Depreciation (Yr 1)' },
                            { value: '90%', label: 'Bill Reduction Potential' },
                            { value: '3–5 Yr', label: 'Typical ROI Period' },
                            { value: '25 Yr', label: 'Plant Lifespan' },
                        ].map(stat => (
                            <div key={stat.label} className="p-6 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm">
                                <div className="text-3xl font-black text-primary mb-1">{stat.value}</div>
                                <div className="text-sm text-slate-500 dark:text-slate-400 font-medium">{stat.label}</div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Sectors */}
            <section className="py-12 sm:py-14 border-b border-slate-100 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/50">
                <div className="max-w-7xl mx-auto px-4 sm:px-6">
                    <p className="text-center text-slate-500 dark:text-slate-400 font-semibold uppercase tracking-widest text-xs mb-8">Sectors We Serve</p>
                    <div className="flex flex-wrap justify-center gap-4">
                        {SECTORS.map(s => (
                            <div key={s.label} className="flex items-center gap-2 px-5 py-3 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-full text-sm font-semibold text-slate-700 dark:text-slate-300">
                                <Icon name={s.icon} size={18} className="text-primary" />
                                {s.label}
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Features */}
            <section className="py-16 sm:py-20 border-b border-slate-100 dark:border-slate-800">
                <div className="max-w-7xl mx-auto px-4 sm:px-6">
                    <div className="text-center mb-14">
                        <h2 className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white mb-4">
                            What Your <span className="font-serif italic text-primary">Package Includes</span>
                        </h2>
                        <p className="text-slate-500 dark:text-slate-400 max-w-xl mx-auto">
                            A comprehensive commercial solar solution built around your business goals.
                        </p>
                    </div>
                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {FEATURES.map(f => (
                            <div key={f.title} className="p-7 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 hover:border-primary/50 transition-colors group">
                                <div className="size-12 rounded-xl bg-primary/10 flex items-center justify-center text-primary mb-5 group-hover:bg-primary group-hover:text-bg-dark transition-colors">
                                    <Icon name={f.icon} size={24} />
                                </div>
                                <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-2">{f.title}</h3>
                                <p className="text-slate-500 dark:text-slate-400 text-sm leading-relaxed">{f.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Process */}
            <section className="py-16 sm:py-20 border-b border-slate-100 dark:border-slate-800">
                <div className="max-w-4xl mx-auto px-4 sm:px-6">
                    <div className="text-center mb-14">
                        <h2 className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white mb-4">
                            From Audit to <span className="font-serif italic text-primary">First Unit Generated</span>
                        </h2>
                    </div>
                    <div className="space-y-6">
                        {STEPS.map((step, i) => (
                            <div key={step.num} className="flex gap-4 sm:gap-6 items-start group">
                                <div className="flex flex-col items-center flex-shrink-0">
                                    <div className="size-12 rounded-full bg-primary/10 text-primary font-black text-sm flex items-center justify-center group-hover:bg-primary group-hover:text-bg-dark transition-colors">
                                        {step.num}
                                    </div>
                                    {i < STEPS.length - 1 && <div className="w-px h-8 bg-slate-200 dark:bg-slate-700 mt-2" />}
                                </div>
                                <div className="pb-4">
                                    <h4 className="text-lg font-bold text-slate-900 dark:text-white mb-1">{step.title}</h4>
                                    <p className="text-slate-500 dark:text-slate-400 text-sm">{step.desc}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA */}
            <section className="py-16 sm:py-20">
                <div className="max-w-3xl mx-auto px-4 sm:px-6 text-center">
                    <h2 className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white mb-4">
                        Ready to power your business with solar?
                    </h2>
                    <p className="text-slate-500 dark:text-slate-400 mb-8">
                        Get a free energy audit and detailed ROI projection for your facility.
                    </p>
                    <Link to="/#calculator" className="inline-block px-8 py-4 bg-primary text-bg-dark font-bold rounded-xl text-lg hover:brightness-110 transition-all">
                        Request Free Energy Audit
                    </Link>
                </div>
            </section>

        </main>
    )
}
