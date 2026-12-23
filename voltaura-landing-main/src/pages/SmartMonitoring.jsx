import { Link } from 'react-router-dom'
import { Icon } from '../components/ui/Icon'
import { useSEO } from '../hooks/useSEO'

const FEATURES = [
    {
        icon: 'speed',
        title: 'Real-Time Performance Dashboard',
        desc: 'Live kW generation, consumption, grid export, battery state-of-charge, and PR (Performance Ratio) visible on any device, updated every 5 seconds.',
    },
    {
        icon: 'crisis_alert',
        title: 'AI Anomaly Detection',
        desc: 'Our ML models continuously compare actual vs. predicted generation. Any deviation, from a dusty string to a failing inverter, triggers an instant alert before it impacts yield.',
    },
    {
        icon: 'cleaning_services',
        title: 'Soiling & Cleaning Scheduler',
        desc: 'We correlate satellite dust index data and panel IR thermography to auto-schedule cleaning crews only when yield loss justifies it, eliminating unnecessary visits.',
    },
    {
        icon: 'build',
        title: 'Predictive Maintenance Engine',
        desc: 'Vibration, thermal, and electrical signature analysis predicts component failures weeks in advance, replacing reactive maintenance with planned, cost-effective intervention.',
    },
    {
        icon: 'notifications_active',
        title: 'Multi-Channel Alerting',
        desc: 'Alerts delivered via app push notifications, SMS, email, and WhatsApp with severity tiering. Critical faults escalate automatically to field teams within 2 minutes.',
    },
    {
        icon: 'bar_chart',
        title: 'Yield & Financial Reports',
        desc: 'Automated monthly reports covering generation, specific yield, performance ratio, savings, CO₂ offset, and O&M activity, ready for CFO review or ESG filing.',
    },
    {
        icon: 'thermostat',
        title: 'Thermal Imaging (IR Drones)',
        desc: 'Quarterly aerial thermographic surveys using drones identify hotspots, bypass diode failures, and delamination at the panel level, all invisible to the naked eye.',
    },
    {
        icon: 'lock',
        title: 'Secure Remote Access',
        desc: 'End-to-end encrypted remote access to your inverter, SCADA, and data logger. Our NOC team can diagnose and resolve most faults without visiting the site.',
    },
]

const TIERS = [
    {
        name: 'Essential',
        tag: 'Residential',
        color: 'border-slate-200 dark:border-slate-700',
        features: ['Real-time dashboard', 'Monthly PDF reports', 'App alerts', 'Annual IR survey'],
    },
    {
        name: 'Professional',
        tag: 'Commercial',
        color: 'border-primary',
        features: ['Everything in Essential', 'AI anomaly detection', 'Predictive maintenance', 'Quarterly IR drone survey', 'WhatsApp + SMS alerts', 'Cleaning scheduler'],
        highlight: true,
    },
    {
        name: 'Enterprise',
        tag: 'Industrial',
        color: 'border-slate-200 dark:border-slate-700',
        features: ['Everything in Professional', 'SCADA/EMS integration', 'Dedicated NOC team', 'SLA-backed uptime guarantee', 'Carbon credit reporting', 'Monthly on-site visit'],
    },
]

export default function SmartMonitoring() {
    useSEO({
        title: 'Smart Solar Monitoring - Voltaura | AI-Powered Energy Management',
        description: 'Real-time solar monitoring with AI anomaly detection, predictive maintenance, soiling detection, and multi-channel alerts for maximum system performance.',
        keywords: 'solar monitoring, energy management, predictive maintenance, solar dashboard, AI monitoring',
        ogImage: 'https://thevoltaura.com/images/heatmap.webp'
    })
    return (
        <main className="pt-24 bg-bg-light dark:bg-bg-dark min-h-screen">

            {/* Hero */}
            <section className="py-16 sm:py-20 bg-gradient-to-br from-primary/10 via-transparent to-transparent border-b border-slate-100 dark:border-slate-800">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 grid lg:grid-cols-2 gap-10 sm:gap-12 items-center">
                    <div>
                        <span className="inline-block text-primary font-bold tracking-widest uppercase text-sm mb-4">AI-Powered O&M</span>
                        <h1 className="text-4xl sm:text-5xl md:text-7xl font-black text-slate-900 dark:text-white leading-tight mb-6">
                            Smart <br /><span className="font-serif italic text-primary">Monitoring</span>
                        </h1>
                        <p className="text-base sm:text-xl text-slate-600 dark:text-slate-400 leading-relaxed mb-8 max-w-xl">
                            A solar system only delivers value when it performs at peak. Our AI-Enhanced monitoring platform watches your plant 24/7, predicts failures before they happen, and dispatches expert crews the moment intervention is needed.
                        </p>
                        <div className="flex flex-col sm:flex-row sm:flex-wrap gap-4">
                            <Link to="/service-network" className="w-full sm:w-auto text-center px-7 py-3.5 bg-primary text-bg-dark font-bold rounded-xl hover:brightness-110 transition-all">
                                View O&M Plans
                            </Link>
                            <Link to="/" className="w-full sm:w-auto text-center px-7 py-3.5 border-2 border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-300 font-bold rounded-xl hover:border-primary transition-colors">
                                ← Back to Home
                            </Link>
                        </div>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        {[
                            { value: '5s', label: 'Data Refresh Interval' },
                            { value: '2 Min', label: 'Critical Alert Response' },
                            { value: '99.5%', label: 'Monitoring Uptime SLA' },
                            { value: '24/7', label: 'NOC Coverage' },
                        ].map(stat => (
                            <div key={stat.label} className="p-6 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm">
                                <div className="text-3xl font-black text-primary mb-1">{stat.value}</div>
                                <div className="text-sm text-slate-500 dark:text-slate-400 font-medium">{stat.label}</div>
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
                            Platform <span className="font-serif italic text-primary">Capabilities</span>
                        </h2>
                        <p className="text-slate-500 dark:text-slate-400 max-w-xl mx-auto">
                            Every tool your solar plant needs to stay at peak performance: automated, intelligent, and always on.
                        </p>
                    </div>
                    <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
                        {FEATURES.map(f => (
                            <div key={f.title} className="p-6 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 hover:border-primary/50 transition-colors group">
                                <div className="size-11 rounded-xl bg-primary/10 flex items-center justify-center text-primary mb-4 group-hover:bg-primary group-hover:text-bg-dark transition-colors">
                                    <Icon name={f.icon} size={22} />
                                </div>
                                <h3 className="text-base font-bold text-slate-900 dark:text-white mb-2">{f.title}</h3>
                                <p className="text-slate-500 dark:text-slate-400 text-xs leading-relaxed">{f.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Pricing Tiers */}
            <section className="py-16 sm:py-20 border-b border-slate-100 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/40">
                <div className="max-w-5xl mx-auto px-4 sm:px-6">
                    <div className="text-center mb-14">
                        <h2 className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white mb-4">
                            Monitoring <span className="font-serif italic text-primary">Plans</span>
                        </h2>
                        <p className="text-slate-500 dark:text-slate-400 max-w-xl mx-auto">
                            From a single home rooftop to a multi-site industrial mesh, pick the coverage your plant deserves.
                        </p>
                    </div>
                    <div className="grid md:grid-cols-3 gap-6">
                        {TIERS.map(tier => (
                            <div key={tier.name} className={`p-6 sm:p-8 bg-white dark:bg-slate-900 rounded-2xl border-2 ${tier.color} relative flex flex-col`}>
                                {tier.highlight && (
                                    <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-primary text-bg-dark text-xs font-black px-4 py-1 rounded-full uppercase tracking-wider">
                                        Most Popular
                                    </div>
                                )}
                                <div className="mb-6">
                                    <div className="text-xs font-bold text-primary uppercase tracking-widest mb-1">{tier.tag}</div>
                                    <div className="text-2xl font-black text-slate-900 dark:text-white">{tier.name}</div>
                                </div>
                                <ul className="space-y-3 flex-grow">
                                    {tier.features.map(feat => (
                                        <li key={feat} className="flex items-start gap-2 text-sm text-slate-600 dark:text-slate-400">
                                            <Icon name="check_circle" size={18} className="text-primary flex-shrink-0 mt-0.5" />
                                            {feat}
                                        </li>
                                    ))}
                                </ul>
                                <Link
                                    to="/#service-network"
                                    className={`mt-8 block text-center py-3 rounded-xl font-bold text-sm transition-all ${tier.highlight ? 'bg-primary text-bg-dark hover:brightness-110' : 'border-2 border-primary text-primary hover:bg-primary hover:text-bg-dark'}`}
                                >
                                    Get Started
                                </Link>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA */}
            <section className="py-16 sm:py-20">
                <div className="max-w-3xl mx-auto px-4 sm:px-6 text-center">
                    <h2 className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white mb-4">
                        Never miss a unit of generation.
                    </h2>
                    <p className="text-slate-500 dark:text-slate-400 mb-8">
                        Connect your existing solar plant to our monitoring platform. Works with all major inverter brands.
                    </p>
                    <Link to="/#service-network" className="inline-block px-8 py-4 bg-primary text-bg-dark font-bold rounded-xl text-lg hover:brightness-110 transition-all">
                        Subscribe to Monitoring
                    </Link>
                </div>
            </section>

        </main>
    )
}
