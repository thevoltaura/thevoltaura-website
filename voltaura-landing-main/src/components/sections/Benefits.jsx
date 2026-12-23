import { useScrollAnimation } from '../../hooks/useScrollAnimation'
import { Icon } from '../ui/Icon'

export function Benefits() {
    const ref = useScrollAnimation()

    return (
        <section id="benefits" ref={ref} className="fade-in-section py-24 bg-bg-light dark:bg-bg-dark border-t border-slate-100 dark:border-slate-800">
            <div className="max-w-7xl mx-auto px-6">
                
                <div className="grid lg:grid-cols-2 gap-16 items-center">
                    {/* Left: Content */}
                    <div>
                        <span className="text-primary font-bold tracking-widest uppercase text-sm mb-4 block">Solar Investment</span>
                        <h2 className="text-3xl md:text-5xl font-bold text-slate-900 dark:text-white mb-6 leading-tight">
                            Smart for your Wallet.<br />
                            <span className="font-serif text-slate-500 italic">Right for the Planet.</span>
                        </h2>
                        <p className="text-slate-600 dark:text-slate-400 text-lg mb-10 leading-relaxed">
                            Switching to Voltaura solar solutions delivers immediate financial returns while drastically reducing your carbon footprint. It is an investment that pays for itself.
                        </p>

                        <div className="space-y-6">
                            {/* Benefit 1 */}
                            <div className="flex gap-4">
                                <div className="size-12 rounded-xl bg-green-500/10 flex items-center justify-center text-green-600 shrink-0">
                                    <Icon name="payments" size={24} />
                                </div>
                                <div>
                                    <h4 className="text-xl font-bold text-slate-900 dark:text-white mb-2">Up to 80% Bill Reduction</h4>
                                    <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed">
                                        Offset your daily electricity usage with high-yield energy generation. Store excess power or supply it back to the grid for massive monthly savings.
                                    </p>
                                </div>
                            </div>

                            {/* Benefit 2 */}
                            <div className="flex gap-4">
                                <div className="size-12 rounded-xl bg-sky-500/10 flex items-center justify-center text-sky-600 shrink-0">
                                    <Icon name="forest" size={24} />
                                </div>
                                <div>
                                    <h4 className="text-xl font-bold text-slate-900 dark:text-white mb-2">Zero Carbon Operations</h4>
                                    <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed">
                                        A standard 5kW residential system prevents over 4 tons of CO2 emissions annually, equivalent to planting over 100 trees every year.
                                    </p>
                                </div>
                            </div>
                            
                            {/* Benefit 3 */}
                            <div className="flex gap-4">
                                <div className="size-12 rounded-xl bg-amber-500/10 flex items-center justify-center text-amber-600 shrink-0">
                                    <Icon name="trending_up" size={24} />
                                </div>
                                <div>
                                    <h4 className="text-xl font-bold text-slate-900 dark:text-white mb-2">3-5 Year ROI & Subsidies</h4>
                                    <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed">
                                        Benefit from central and state government solar subsidies (up to 40%). Most installations pay for themselves in under 4 years.
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Right: Premium Financial Telemetry Visual */}
                    <div className="relative h-full flex flex-col justify-center">
                        <div className="w-full bg-[#0a0a0a] rounded-[2rem] p-8 border border-white/10 shadow-[0_0_50px_rgba(0,0,0,0.5)] relative overflow-hidden font-mono group">
                            
                            {/* Abstract Tech Background */}
                            <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(244,157,37,0.05),transparent_70%)] pointer-events-none" />
                            <div className="absolute top-0 w-full h-px bg-gradient-to-r from-transparent via-primary/50 to-transparent opacity-50" />
                            
                            {/* Dashboard Header Bar */}
                            <div className="flex items-center justify-between mb-8 pb-4 border-b border-white/5">
                                <div className="flex items-center gap-3">
                                    <div className="size-2 bg-primary rounded-full animate-pulse shadow-[0_0_8px_#f49d25]" />
                                    <span className="text-slate-400 text-xs tracking-[0.2em] uppercase font-semibold">Financial Telemetry // V2.4</span>
                                </div>
                                <div className="flex gap-2">
                                    <div className="h-1 w-8 bg-white/10 rounded-full overflow-hidden">
                                        <div className="h-full bg-primary/40 w-full animate-[shimmer_2s_infinite]" />
                                    </div>
                                    <div className="h-1 w-2 bg-white/20 rounded-full" />
                                </div>
                            </div>

                            {/* Main ROI Readout */}
                            <div className="mb-10 relative">
                                <div className="text-slate-500 text-sm uppercase tracking-widest mb-2 flex items-center gap-2">
                                    <Icon name="timeline" size={16} className="text-primary/70" />
                                    Projected Break-Even
                                </div>
                                <div className="flex items-baseline gap-3">
                                    <div className="text-6xl font-black text-white tracking-tighter tabular-nums drop-shadow-md">3.8</div>
                                    <div className="text-xl text-slate-400 font-medium">Years</div>
                                </div>
                                <div className="absolute right-0 top-0 text-right space-y-1">
                                    <div className="text-emerald-400 text-xs font-bold bg-emerald-400/10 px-3 py-1 rounded-full border border-emerald-400/20 inline-flex items-center gap-1.5 shadow-[0_0_15px_rgba(16,185,129,0.1)]">
                                        <span className="size-1.5 bg-emerald-400 rounded-full animate-ping" />
                                        Subsidized Model
                                    </div>
                                    <div className="text-[10px] text-slate-500 tracking-wider">LCOE: ₹2.4/kWh</div>
                                </div>
                            </div>

                            {/* Sleek Data Grid */}
                            <div className="grid grid-cols-2 gap-px bg-white/5 rounded-xl border border-white/10 overflow-hidden mb-6">
                                {/* Cell 1 */}
                                <div className="bg-[#0f0f0f] p-5 hover:bg-white/[0.02] transition-colors relative overflow-hidden">
                                    <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-emerald-500/20 to-transparent group-hover:via-emerald-500/50 transition-colors" />
                                    <div className="text-[10px] text-slate-500 font-bold tracking-widest uppercase mb-1 flex items-center justify-between">
                                        Avg. Savings <Icon name="savings" size={12} className="opacity-50" />
                                    </div>
                                    <div className="text-2xl font-bold text-white tabular-nums tracking-tight">₹24,000<span className="text-xs text-slate-500 font-normal ml-1">/mo</span></div>
                                </div>

                                {/* Cell 2 */}
                                <div className="bg-[#0f0f0f] p-5 hover:bg-white/[0.02] transition-colors relative overflow-hidden">
                                    <div className="absolute top-0 right-0 w-px h-full bg-gradient-to-b from-transparent via-primary/20 to-transparent group-hover:via-primary/50 transition-colors" />
                                    <div className="text-[10px] text-slate-500 font-bold tracking-widest uppercase mb-1 flex items-center justify-between">
                                        Asset Value <Icon name="trending_up" size={12} className="opacity-50" />
                                    </div>
                                    <div className="text-2xl font-bold text-white tabular-nums tracking-tight">+14.2<span className="text-xs text-slate-500 font-normal ml-1">%</span></div>
                                </div>

                                {/* Cell 3 */}
                                <div className="bg-[#0f0f0f] p-5 hover:bg-white/[0.02] transition-colors">
                                    <div className="text-[10px] text-slate-500 font-bold tracking-widest uppercase mb-1 flex items-center justify-between">
                                        Yield Forecast <Icon name="solar_power" size={12} className="opacity-50" />
                                    </div>
                                    <div className="text-xl font-bold text-slate-300 tabular-nums">1.2M <span className="text-xs text-slate-500 font-normal">kWh/yr</span></div>
                                </div>

                                {/* Cell 4 */}
                                <div className="bg-[#0f0f0f] p-5 hover:bg-white/[0.02] transition-colors">
                                    <div className="text-[10px] text-slate-500 font-bold tracking-widest uppercase mb-1 flex items-center justify-between">
                                        CO2 Offset <Icon name="eco" size={12} className="opacity-50" />
                                    </div>
                                    <div className="text-xl font-bold text-slate-300 tabular-nums">4.5 <span className="text-xs text-slate-500 font-normal">Tons/yr</span></div>
                                </div>
                            </div>

                            {/* Minimalist Tech Bar Chart */}
                            <div className="h-16 flex items-end justify-between gap-2 px-1 opacity-80 group-hover:opacity-100 transition-opacity">
                                {[30, 45, 25, 60, 40, 75, 55, 90, 85, 100, 95, 80].map((height, i) => (
                                    <div key={i} className="relative w-full group/bar">
                                        <div className="absolute bottom-full mb-2 left-1/2 -translate-x-1/2 text-[9px] text-primary opacity-0 group-hover/bar:opacity-100 transition-opacity font-bold">
                                            {height}%
                                        </div>
                                        <div 
                                            className={`w-full rounded-t-sm transition-all duration-500 ease-out hover:opacity-100 cursor-crosshair ${i > 7 ? 'bg-primary/80 opacity-90' : 'bg-white/10 opacity-30'}`}
                                            style={{ height: `${height}%` }}
                                        />
                                    </div>
                                ))}
                            </div>
                            <div className="flex justify-between text-[8px] text-slate-600 font-bold tracking-widest uppercase mt-2 px-1">
                                <span>Yr 1</span>
                                <span>Cumulative Return Profile</span>
                                <span>Yr 10</span>
                            </div>
                            
                            {/* Scanning line effect */}
                            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-primary/30 to-transparent blur-sm animate-[scanY_4s_ease-in-out_infinite]" />
                        </div>
                        
                        {/* Hover Decorative Element */}
                        <div className="absolute -right-4 top-1/2 -translate-y-1/2 w-8 h-32 bg-gradient-to-b from-transparent via-primary/5 to-transparent blur-xl pointer-events-none" />
                    </div>
                </div>

            </div>
        </section>
    )
}
