// Dashboard.jsx — floating mock dashboard card + feature list

import { Badge } from '../ui/Badge'
import { Icon } from '../ui/Icon'
import { useScrollAnimation } from '../../hooks/useScrollAnimation'

const FEATURES = [
    { icon: 'wb_cloudy', title: 'Real-time Weather Prediction', desc: 'Optimizes storage based on upcoming cloud cover.' },
    { icon: 'electrical_services', title: 'Appliance Integration', desc: 'Smart-syncs high-draw devices with peak production.' },
    { icon: 'psychology', title: 'AI-Powered Forecasting', desc: '30-day energy generation predictions updated hourly.' },
]

export function Dashboard() {
    const ref = useScrollAnimation()

    return (
        <section id="dashboard" ref={ref} className="fade-in-section py-16 sm:py-24 overflow-hidden relative">
            <div className="max-w-7xl mx-auto px-4 sm:px-6">
                <div className="grid lg:grid-cols-2 gap-10 sm:gap-16 items-center">

                    {/* ── Floating Dashboard Card ── */}
                    <div className="order-2 lg:order-1 relative">
                        <div className="relative bg-white dark:bg-slate-900 rounded-[2rem] p-5 sm:p-8 shadow-2xl border border-primary/10 max-w-md mx-auto transform lg:-rotate-2 hover:rotate-0 transition-transform duration-500">
                            {/* Header */}
                            <div className="flex items-center justify-between mb-8">
                                <h4 className="font-bold text-lg">Solar Intelligence</h4>
                                <div className="flex items-center gap-2">
                                    <span className="inline-flex h-2 w-2 rounded-full bg-green-500 animate-pulse" />
                                    <span className="text-xs text-green-500 font-bold">Live</span>
                                </div>
                            </div>

                            {/* Live generation bar */}
                            <div className="mb-6">
                                <div className="flex justify-between items-end mb-2">
                                    <p className="text-sm font-medium text-slate-500">Live Generation</p>
                                    <p className="text-2xl font-black text-primary">42.5 <span className="text-sm font-normal">kWh</span></p>
                                </div>
                                <div className="h-2 w-full bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                                    <div className="h-full bg-primary rounded-full w-3/4 transition-all duration-1000" />
                                </div>
                            </div>

                            {/* Efficiency pulse */}
                            <div className="bg-primary/5 rounded-2xl p-4 border border-primary/10 mb-6">
                                <div className="flex items-center gap-4">
                                    <div className="flex-1">
                                        <p className="text-slate-500 text-xs font-bold uppercase mb-2">Efficiency Pulse</p>
                                        <svg fill="none" height="40" preserveAspectRatio="none" viewBox="0 0 400 100" width="100%">
                                            <path d="M0 80C50 80 50 20 100 20C150 20 150 60 200 60C250 60 250 10 300 10C350 10 350 90 400 90" stroke="#f49d25" strokeLinecap="round" strokeWidth="4" />
                                        </svg>
                                    </div>
                                    <div className="text-right">
                                        <p className="text-green-500 font-bold text-sm">+12%</p>
                                        <p className="text-[10px] text-slate-400 uppercase">vs yesterday</p>
                                    </div>
                                </div>
                            </div>

                            {/* Grid / usage cells */}
                            <div className="grid sm:grid-cols-2 gap-4 mb-4">
                                <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/50">
                                    <p className="text-[10px] uppercase font-bold text-slate-500 mb-1">Grid Export</p>
                                    <p className="text-lg font-bold">12.8 kWh</p>
                                </div>
                                <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/50">
                                    <p className="text-[10px] uppercase font-bold text-slate-500 mb-1">Home Usage</p>
                                    <p className="text-lg font-bold">18.2 kWh</p>
                                </div>
                            </div>

                            {/* Savings row */}
                            <div className="flex items-center justify-between p-3 rounded-xl bg-green-50 dark:bg-green-900/20 border border-green-100 dark:border-green-800/30">
                                <div className="flex items-center gap-2">
                                    <Icon name="savings" size={16} className="text-green-500" />
                                    <p className="text-xs font-bold text-green-600 dark:text-green-400">Monthly Savings</p>
                                </div>
                                <p className="text-sm font-black text-green-600 dark:text-green-400">₹23,615</p>
                            </div>
                        </div>

                        {/* Ghost / glow */}
                        <div className="absolute -top-10 -right-10 w-full h-full bg-primary/5 rounded-[2rem] -z-10 rotate-3" />
                        <div className="absolute -bottom-10 -left-10 w-32 h-32 bg-primary/20 rounded-full blur-3xl" />
                    </div>

                    {/* ── Copy ── */}
                    <div className="order-1 lg:order-2">
                        <Badge className="mb-6">Live Intelligence</Badge>
                        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6 sm:mb-8 leading-tight">
                            Master your energy with{' '}
                            <span className="text-primary italic">Live 3D Telemetry.</span>
                        </h2>
                        <p className="text-base sm:text-lg text-slate-600 dark:text-slate-400 mb-8 leading-relaxed">
                            Our dashboard isn't just numbers. It's a living digital twin of your home, showing real-time photon
                            absorption and energy flow across every structural plane.
                        </p>

                        <ul className="space-y-5 mb-10">
                            {FEATURES.map(f => (
                                <li key={f.title} className="flex items-start gap-3">
                                    <span className="material-symbols-outlined text-primary bg-primary/10 rounded p-1" style={{ fontSize: 18 }}>check_circle</span>
                                    <div>
                                        <p className="font-bold">{f.title}</p>
                                        <p className="text-sm text-slate-500">{f.desc}</p>
                                    </div>
                                </li>
                            ))}
                        </ul>

                        <button className="flex items-center gap-3 text-primary font-bold hover:gap-5 transition-all group">
                            Explore the Dashboard Demo
                            <Icon name="arrow_right_alt" size={22} className="group-hover:translate-x-1 transition-transform" />
                        </button>
                    </div>
                </div>
            </div>
        </section>
    )
}
