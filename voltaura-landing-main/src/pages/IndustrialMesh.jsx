import { Link } from 'react-router-dom'
import { Icon } from '../components/ui/Icon'
import { useSEO } from '../hooks/useSEO'

const FEATURES = [
    {
        icon: 'factory',
        title: 'Megawatt-Scale System Design',
        desc: 'Our engineering team designs MW-class ground-mount and rooftop solar arrays tailored to industrial load profiles, including captive consumption, open access, and third-party sale configurations.',
    },
    {
        icon: 'cable',
        title: 'HT/LT Grid Integration',
        desc: 'We engineer full HT/LT electrical infrastructure including step-up transformers, switchgear, busbar systems, and protection relays to integrate seamlessly with your existing grid connection.',
    },
    {
        icon: 'hub',
        title: 'Multi-Site Mesh Networking',
        desc: 'For industrial groups with multiple plants, our mesh architecture connects all sites under a single monitoring and control platform, enabling centralised energy dispatch and peak-shaving across facilities.',
    },
    {
        icon: 'savings',
        title: 'Power Purchase Agreement (PPA)',
        desc: 'No upfront capex? We offer OPEX/PPA models where you pay only for units consumed, fixing your energy cost per unit at below-grid rates for 15 to 25 years.',
    },
    {
        icon: 'inventory',
        title: 'Energy Storage Systems (BESS)',
        desc: 'Large-format Battery Energy Storage Systems integrated with your solar plant allow peak shaving, demand charge reduction, and backup power during grid failures.',
    },
    {
        icon: 'eco',
        title: 'Carbon Credit & ESG Reporting',
        desc: 'We generate verified carbon offset certificates and provide audit-ready ESG data to support your sustainability disclosures, investor reporting, and BRSR compliance.',
    },
]

const SCALES = [
    { range: '100 kW – 1 MW', label: 'Medium Industry', example: 'Textile mills, cold chains, auto ancillaries' },
    { range: '1 MW – 10 MW', label: 'Heavy Industry', example: 'Steel plants, cement, paper & pulp' },
    { range: '10 MW+', label: 'Utility Scale', example: 'SEZs, export processing zones, industrial parks' },
]

const STEPS = [
    { num: '01', title: 'Load Flow & Feasibility Study', desc: 'Detailed modelling of plant load curves, grid capacity, shadow analysis, and generation simulation (P50/P90).' },
    { num: '02', title: 'Techno-Commercial Proposal', desc: 'Full capex/opex/PPA financial models with NPV, IRR, and DSCR analysis for board-level decision making.' },
    { num: '03', title: 'Regulatory & Utility Clearances', desc: 'We handle all CEIG/SEB approvals, open-access applications, and connectivity agreements.' },
    { num: '04', title: 'EPC Execution', desc: 'Civil, structural, and electrical works executed under strict QA/QC protocols with daily progress reporting.' },
    { num: '05', title: 'SCADA Commissioning', desc: 'Full SCADA/EMS integration with your plant DCS for real-time visibility and automated fault management.' },
    { num: '06', title: 'Long-Term O&M', desc: 'Dedicated on-site or remote O&M teams with guaranteed availability SLAs and performance guarantees.' },
]

export default function IndustrialMesh() {
    useSEO({
        title: 'Industrial Solar Solutions - Voltaura | Megawatt-Scale Systems',
        description: 'Megawatt-scale industrial solar solutions with HT/LT grid integration, mesh networking for multi-site facilities, PPA models, and battery energy storage systems.',
        keywords: 'industrial solar, MW solar systems, solar for factories, power purchase agreement, industrial energy',
        ogImage: 'https://thevoltaura.com/images/indus-solar.webp'
    })
    return (
        <main className="pt-24 bg-bg-light dark:bg-bg-dark min-h-screen">

            {/* Hero */}
            <section className="py-16 sm:py-20 bg-gradient-to-br from-primary/10 via-transparent to-transparent border-b border-slate-100 dark:border-slate-800">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 grid lg:grid-cols-2 gap-10 sm:gap-12 items-center">
                    <div>
                        <span className="inline-block text-primary font-bold tracking-widest uppercase text-sm mb-4">For Heavy Industry</span>
                        <h1 className="text-4xl sm:text-5xl md:text-7xl font-black text-slate-900 dark:text-white leading-tight mb-6">
                            Industrial <br /><span className="font-serif italic text-primary">Solar Mesh</span>
                        </h1>
                        <p className="text-base sm:text-xl text-slate-600 dark:text-slate-400 leading-relaxed mb-8 max-w-xl">
                            MW-scale solar infrastructure engineered for India's most energy-intensive industries. We connect multiple plants into a unified mesh to cut power costs, decarbonise operations, and unlock open-access revenue.
                        </p>
                        <div className="flex flex-col sm:flex-row sm:flex-wrap gap-4">
                            <Link to="/#calculator" className="w-full sm:w-auto text-center px-7 py-3.5 bg-primary text-bg-dark font-bold rounded-xl hover:brightness-110 transition-all">
                                Request Feasibility Study
                            </Link>
                            <Link to="/" className="w-full sm:w-auto text-center px-7 py-3.5 border-2 border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-300 font-bold rounded-xl hover:border-primary transition-colors">
                                ← Back to Home
                            </Link>
                        </div>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        {[
                            { value: '10 MW+', label: 'Largest Projects Executed' },
                            { value: '₹0 Capex', label: 'Available via PPA Model' },
                            { value: 'SCADA', label: 'Real-Time Plant Control' },
                            { value: 'ESG', label: 'Carbon Credit Reporting' },
                        ].map(stat => (
                            <div key={stat.label} className="p-6 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm">
                                <div className="text-3xl font-black text-primary mb-1">{stat.value}</div>
                                <div className="text-sm text-slate-500 dark:text-slate-400 font-medium">{stat.label}</div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Scale Tiers */}
            <section className="py-12 sm:py-14 border-b border-slate-100 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/50">
                <div className="max-w-7xl mx-auto px-4 sm:px-6">
                    <p className="text-center text-slate-500 dark:text-slate-400 font-semibold uppercase tracking-widest text-xs mb-8">We Build at Every Industrial Scale</p>
                    <div className="grid md:grid-cols-3 gap-6">
                        {SCALES.map(s => (
                            <div key={s.label} className="p-7 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 text-center">
                                <div className="text-2xl font-black text-primary mb-2">{s.range}</div>
                                <div className="font-bold text-slate-900 dark:text-white mb-2">{s.label}</div>
                                <div className="text-sm text-slate-500 dark:text-slate-400">{s.example}</div>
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
                            Industrial-Grade <span className="font-serif italic text-primary">Capabilities</span>
                        </h2>
                        <p className="text-slate-500 dark:text-slate-400 max-w-xl mx-auto">
                            Built for factories, not just buildings, with every component engineered for continuous heavy-duty operation.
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

            {/* EPC Process */}
            <section className="py-16 sm:py-20 border-b border-slate-100 dark:border-slate-800">
                <div className="max-w-4xl mx-auto px-4 sm:px-6">
                    <div className="text-center mb-14">
                        <h2 className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white mb-4">
                            Our EPC <span className="font-serif italic text-primary">Execution Process</span>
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
                        Let's engineer your industrial solar plant.
                    </h2>
                    <p className="text-slate-500 dark:text-slate-400 mb-8">
                        Our industrial team will prepare a detailed feasibility study and project report at no cost.
                    </p>
                    <Link to="/#calculator" className="inline-block px-8 py-4 bg-primary text-bg-dark font-bold rounded-xl text-lg hover:brightness-110 transition-all">
                        Request Feasibility Study
                    </Link>
                </div>
            </section>

        </main>
    )
}
