import { Link } from 'react-router-dom'
import { Icon } from '../components/ui/Icon'
import { useSEO } from '../hooks/useSEO'

const FEATURES = [
    {
        icon: 'roofing',
        title: 'Site & Roof Assessment',
        desc: 'Our engineers perform a detailed aerial + on-ground survey using 3D mapping tools to evaluate roof orientation, shading, structural strength, and optimal panel placement.',
    },
    {
        icon: 'account_balance',
        title: '₹78,000 Subsidy Handling',
        desc: 'We manage the entire PM Surya Ghar subsidy paperwork end-to-end: application, DISCOM approvals, and net-metering registration, so you receive the full government benefit hassle-free.',
    },
    {
        icon: 'electric_bolt',
        title: 'Premium Panel Installation',
        desc: 'Tier-1 monocrystalline panels with anti-reflective coating are mounted using weather-sealed racking systems rated for wind loads up to 150 km/h.',
    },
    {
        icon: 'battery_charging_full',
        title: 'Battery Storage Add-on',
        desc: 'Pair your system with lithium iron phosphate (LFP) battery banks for 24/7 power independence and protection from grid outages.',
    },
    {
        icon: 'phone_android',
        title: 'Homeowner App',
        desc: 'Track live generation, consumption, savings, and CO₂ offset from your smartphone. Receive instant alerts for any system anomaly.',
    },
    {
        icon: 'verified',
        title: '25-Year Performance Warranty',
        desc: 'Industry-leading warranty covering 80% minimum output at year 25, backed by our in-house service team and not outsourced to any third party.',
    },
]

const STEPS = [
    { num: '01', title: 'Free Consultation', desc: 'Book a call. We assess your bill, roof, and goals in 30 minutes.' },
    { num: '02', title: '3D Design & Quote', desc: 'Receive a precise system design with exact savings projections within 48 hours.' },
    { num: '03', title: 'Subsidy Application', desc: 'We submit all paperwork to DISCOM & PM Surya Ghar portal on your behalf.' },
    { num: '04', title: 'Installation Day', desc: 'Certified crew installs your system in a single day with zero mess.' },
    { num: '05', title: 'Net Meter & Go Live', desc: 'Grid synchronisation and net-meter activation so your panels start earning from day one.' },
]

export default function ResidentialSystems() {
    useSEO({
        title: 'Residential Solar Systems - Voltaura | Home Solar Installation & Subsidy',
        description: 'Transform your home with solar energy. Voltaura provides residential solar installations with ₹78,000 subsidy handling, premium panels, and real-time monitoring.',
        keywords: 'residential solar systems, home solar panels, solar installation, solar subsidy, rooftop solar, PM Surya Ghar',
        ogImage: 'https://thevoltaura.com/images/indus-solar.webp'
    })
    return (
        <main className="pt-24 bg-bg-light dark:bg-bg-dark min-h-screen">

            {/* Hero */}
            <section className="py-16 sm:py-20 bg-gradient-to-br from-primary/10 via-transparent to-transparent border-b border-slate-100 dark:border-slate-800">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 grid lg:grid-cols-2 gap-10 sm:gap-12 items-center">
                    <div>
                        <span className="inline-block text-primary font-bold tracking-widest uppercase text-sm mb-4">For Homeowners</span>
                        <h1 className="text-4xl sm:text-5xl md:text-7xl font-black text-slate-900 dark:text-white leading-tight mb-6">
                            Residential <br /><span className="font-serif italic text-primary">Solar Systems</span>
                        </h1>
                        <p className="text-base sm:text-xl text-slate-600 dark:text-slate-400 leading-relaxed mb-8 max-w-xl">
                            Turn your rooftop into a power station. We design, install, and maintain residential solar systems that eliminate electricity bills, and we handle every rupee of your government subsidy.
                        </p>
                        <div className="flex flex-col sm:flex-row sm:flex-wrap gap-4">
                            <Link to="/#calculator" className="w-full sm:w-auto text-center px-7 py-3.5 bg-primary text-bg-dark font-bold rounded-xl hover:brightness-110 transition-all">
                                Calculate My Savings
                            </Link>
                            <Link to="/" className="w-full sm:w-auto text-center px-7 py-3.5 border-2 border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-300 font-bold rounded-xl hover:border-primary transition-colors">
                                ← Back to Home
                            </Link>
                        </div>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        {[
                            { value: '₹78K', label: 'Govt. Subsidy Claimed' },
                            { value: '1-Day', label: 'Installation Time' },
                            { value: '4 Yrs', label: 'Average Payback' },
                            { value: '25 Yr', label: 'Performance Warranty' },
                        ].map(stat => (
                            <div key={stat.label} className="p-6 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm">
                                <div className="text-3xl font-black text-primary mb-1">{stat.value}</div>
                                <div className="text-sm text-slate-500 dark:text-slate-400 font-medium">{stat.label}</div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* What We Do */}
            <section className="py-16 sm:py-20 border-b border-slate-100 dark:border-slate-800">
                <div className="max-w-7xl mx-auto px-4 sm:px-6">
                    <div className="text-center mb-14">
                        <h2 className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white mb-4">
                            Everything Under <span className="font-serif italic text-primary">One Roof</span>
                        </h2>
                        <p className="text-slate-500 dark:text-slate-400 max-w-xl mx-auto">
                            From first consultation through decades of maintenance, our residential package covers it all.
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

            {/* How It Works */}
            <section className="py-16 sm:py-20 border-b border-slate-100 dark:border-slate-800">
                <div className="max-w-4xl mx-auto px-4 sm:px-6">
                    <div className="text-center mb-14">
                        <h2 className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white mb-4">
                            Your Journey to <span className="font-serif italic text-primary">Zero Bills</span>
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
                        Ready to go solar?
                    </h2>
                    <p className="text-slate-500 dark:text-slate-400 mb-8">
                        Get a free roof analysis and personalised savings report in 48 hours.
                    </p>
                    <Link to="/#calculator" className="inline-block px-8 py-4 bg-primary text-bg-dark font-bold rounded-xl text-lg hover:brightness-110 transition-all">
                        Get Free Analysis
                    </Link>
                </div>
            </section>

        </main>
    )
}
