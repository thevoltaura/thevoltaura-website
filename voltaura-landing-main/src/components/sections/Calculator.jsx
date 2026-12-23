import { useState, useEffect } from 'react'
import { Icon } from '../ui/Icon'

const DOMESTIC_BIMONTHLY_SLABS = [
    { upto: 100, rate: 0 },
    { upto: 200, rate: 2.35 },
    { upto: 400, rate: 4.7 },
    { upto: 500, rate: 6.3 },
    { upto: 600, rate: 8.4 },
    { upto: 800, rate: 9.45 },
    { upto: 1000, rate: 10.5 },
    { upto: Infinity, rate: 11.5 },
]

function calculateDomesticBiMonthlyBill(units) {
    let remaining = Math.max(0, units)
    let previousUpto = 0
    let bill = 0

    for (const slab of DOMESTIC_BIMONTHLY_SLABS) {
        if (remaining <= 0) break
        const slabWidth = slab.upto === Infinity ? remaining : slab.upto - previousUpto
        const unitsInSlab = Math.min(remaining, slabWidth)
        bill += unitsInSlab * slab.rate
        remaining -= unitsInSlab
        previousUpto = slab.upto
    }

    return Math.round(bill)
}

function estimateUnitsFromBiMonthlyBill(amount, consumerType) {
    const target = Math.max(0, amount)
    if (consumerType === 'commercial') {
        const TARIFF_RATE_COMMERCIAL = 11
        return Math.round(target / TARIFF_RATE_COMMERCIAL)
    }

    // Invert slab billing with binary search for domestic consumers.
    let low = 0
    let high = 10000
    while (low < high) {
        const mid = Math.floor((low + high) / 2)
        const calc = calculateDomesticBiMonthlyBill(mid)
        if (calc < target) low = mid + 1
        else high = mid
    }
    return low
}

export function Calculator() {
    const [consumerType, setConsumerType] = useState('domestic')
    const [inputMode, setInputMode] = useState('units')
    const [biMonthlyUnits, setBiMonthlyUnits] = useState(300) // units / 2 months
    const [biMonthlyBillInput, setBiMonthlyBillInput] = useState(2400) // Rs / 2 months

    // Calculation states
    const [results, setResults] = useState({
        monthlyBill: 0,
        systemSize: 0,
        systemCost: 0,
        subsidy: 0,
        finalCost: 0,
        yearlySavings: 0,
        breakEven: 0,
        annualGeneration: 0,
        areaRequired: 0,
        treesSaved: 0,
        panelCount: 0,
        totalPanelWeight: 0
    })

    useEffect(() => {
        // Constants
        const TARIFF_RATE_COMMERCIAL = 11 // ₹ per kWh approx average
        const COST_PER_KW = 65000 // Average installed cost
        const YIELD_PER_KW_MONTH = 120 // ~120 kWh per month per kW
        const TREES_PER_KW = 45 // Over 25 yr lifespan

        const effectiveBiMonthlyUnits = inputMode === 'units'
            ? Math.max(0, biMonthlyUnits)
            : estimateUnitsFromBiMonthlyBill(biMonthlyBillInput, consumerType)

        const biMonthlyBill = consumerType === 'domestic'
            ? calculateDomesticBiMonthlyBill(effectiveBiMonthlyUnits)
            : Math.round(effectiveBiMonthlyUnits * TARIFF_RATE_COMMERCIAL)

        const consumption = effectiveBiMonthlyUnits / 2

        // Typical panel specs (as requested)
        const PANEL_SPECS = consumerType === 'domestic'
            ? {
                wattage: 330, // 60-cell residential panel
                areaSqFt: 16.25, // ~65 in x 39 in
                weightLb: 45 // average of 40-50 lb
            }
            : {
                wattage: 400, // 72-cell commercial panel
                areaSqFt: 21.78, // ~78 in x 39 in
                weightLb: 52 // typical 50+ lb
            }

        // 1. Calculate Monthly Bill from bi-monthly bill
        const monthlyBill = biMonthlyBill / 2

        // 2. Calculate System Size (kW) - round to nearest 0.5
        let exactSize = consumption / YIELD_PER_KW_MONTH
        if (exactSize < 0.5) exactSize = 0.5 // Minimum 0.5kW
        // Round up to nearest 0.5
        const systemSize = Math.ceil(exactSize * 2) / 2

        // 3. System Cost
        const systemCost = systemSize * COST_PER_KW

        // 4. Subsidy Calculation (Only valid for domestic under PM Surya Ghar)
        let subsidy = 0
        if (consumerType === 'domestic') {
            if (systemSize <= 2) {
                subsidy = systemSize * 30000
            } else if (systemSize <= 3) {
                subsidy = 60000 + ((systemSize - 2) * 18000)
            } else {
                subsidy = 78000 // Max capped at 78,000 for > 3kW
            }
        }

        // 5. Final Cost
        const finalCost = systemCost - subsidy

        // 6. Savings and ROI
        const yearlySavings = monthlyBill * 12
        const breakEven = yearlySavings > 0 ? (finalCost / yearlySavings) : 0

        // 7. Technicals
        const annualGeneration = systemSize * YIELD_PER_KW_MONTH * 12
        const panelCount = Math.ceil((systemSize * 1000) / PANEL_SPECS.wattage)
        const areaRequired = Math.round(panelCount * PANEL_SPECS.areaSqFt)
        const totalPanelWeight = Math.round(panelCount * PANEL_SPECS.weightLb)
        const treesSaved = Math.round(systemSize * TREES_PER_KW)

        setResults({
            monthlyBill,
            systemSize,
            systemCost,
            subsidy,
            finalCost,
            yearlySavings,
            breakEven,
            annualGeneration,
            areaRequired,
            treesSaved,
            panelCount,
            totalPanelWeight
        })

    }, [consumerType, inputMode, biMonthlyUnits, biMonthlyBillInput])

    // Number formatter for INR
    const formatINR = (num) => {
        return new Intl.NumberFormat('en-IN', {
            style: 'currency',
            currency: 'INR',
            maximumFractionDigits: 0
        }).format(num)
    }

    return (
        <section id="calculator" className="py-24 bg-bg-light dark:bg-bg-dark border-t border-slate-100 dark:border-slate-800">
            <div className="max-w-5xl mx-auto px-6">
                
                <div className="text-center mb-16">
                    <span className="text-primary font-bold tracking-widest uppercase text-sm mb-4 block">Estimate Your Savings</span>
                    <h2 className="text-3xl md:text-5xl font-bold text-slate-900 dark:text-white mb-6">
                        Calculate Your <span className="font-serif italic text-slate-500">Solar Needs</span>
                    </h2>
                </div>

                <div className="bg-white dark:bg-slate-900 rounded-[2rem] border border-slate-200 dark:border-slate-800 shadow-xl overflow-hidden shadow-[0_20px_40px_-15px_rgba(0,0,0,0.05)] dark:shadow-[0_20px_40px_-15px_rgba(0,0,0,0.5)]">
                    <div className="grid md:grid-cols-2 lg:grid-cols-5 divide-y md:divide-y-0 md:divide-x divide-slate-100 dark:divide-slate-800">
                        
                        {/* LEFT: Input Column */}
                        <div className="p-8 lg:p-10 lg:col-span-2 bg-slate-50/50 dark:bg-slate-800/20">
                            <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-6 flex items-center gap-2">
                                <Icon name="tune" size={20} className="text-primary" /> Input Details
                            </h3>

                            <div className="space-y-8">
                                {/* Type Toggle */}
                                <div>
                                    <label className="block text-xs font-bold tracking-wider text-slate-500 uppercase mb-3">Consumer Type</label>
                                    <div className="flex bg-slate-200/50 dark:bg-slate-800 p-1 rounded-xl">
                                        <button 
                                            onClick={() => setConsumerType('domestic')}
                                            className={`flex-1 py-2.5 rounded-lg text-sm font-bold transition-all flex items-center justify-center gap-2 ${consumerType === 'domestic' ? 'bg-white dark:bg-slate-700 shadow-sm text-primary' : 'text-slate-500 hover:text-slate-700 dark:hover:text-slate-300'}`}
                                        >
                                            <Icon name="home" size={16} /> Domestic
                                        </button>
                                        <button 
                                            onClick={() => setConsumerType('commercial')}
                                            className={`flex-1 py-2.5 rounded-lg text-sm font-bold transition-all flex items-center justify-center gap-2 ${consumerType === 'commercial' ? 'bg-white dark:bg-slate-700 shadow-sm text-primary' : 'text-slate-500 hover:text-slate-700 dark:hover:text-slate-300'}`}
                                        >
                                            <Icon name="domain" size={16} /> Commercial
                                        </button>
                                    </div>
                                </div>

                                {/* Consumption Input */}
                                <div>
                                    <label className="block text-xs font-bold tracking-wider text-slate-500 uppercase mb-3">Bi-Monthly Input</label>

                                    <div className="flex bg-slate-200/50 dark:bg-slate-800 p-1 rounded-xl mb-4">
                                        <button
                                            onClick={() => setInputMode('units')}
                                            className={`flex-1 py-2.5 rounded-lg text-sm font-bold transition-all ${inputMode === 'units' ? 'bg-white dark:bg-slate-700 shadow-sm text-primary' : 'text-slate-500 hover:text-slate-700 dark:hover:text-slate-300'}`}
                                        >
                                            Units / 2 Months
                                        </button>
                                        <button
                                            onClick={() => setInputMode('amount')}
                                            className={`flex-1 py-2.5 rounded-lg text-sm font-bold transition-all ${inputMode === 'amount' ? 'bg-white dark:bg-slate-700 shadow-sm text-primary' : 'text-slate-500 hover:text-slate-700 dark:hover:text-slate-300'}`}
                                        >
                                            Bill (Rs) / 2 Months
                                        </button>
                                    </div>
                                    
                                    <div className="flex items-center gap-4 mb-4">
                                        <div className="relative flex-1">
                                            <input 
                                                type="number" 
                                                min="0"
                                                max="100000"
                                                value={inputMode === 'units' ? biMonthlyUnits : biMonthlyBillInput}
                                                onChange={(e) => {
                                                    const value = Number(e.target.value)
                                                    if (inputMode === 'units') setBiMonthlyUnits(value)
                                                    else setBiMonthlyBillInput(value)
                                                }}
                                                className="w-full bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl py-3 pl-4 pr-12 text-lg font-black text-slate-900 dark:text-white focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all tabular-nums"
                                            />
                                            <span className="absolute right-4 top-1/2 -translate-y-1/2 text-sm font-bold text-slate-400 select-none">{inputMode === 'units' ? 'Units' : 'Rs'}</span>
                                        </div>
                                    </div>

                                    <input 
                                        type="range" 
                                        min={inputMode === 'units' ? 0 : 0}
                                        max={inputMode === 'units' ? 5000 : 50000}
                                        step={inputMode === 'units' ? 50 : 500}
                                        value={inputMode === 'units' ? (biMonthlyUnits <= 5000 ? biMonthlyUnits : 5000) : (biMonthlyBillInput <= 50000 ? biMonthlyBillInput : 50000)}
                                        onChange={(e) => {
                                            const value = Number(e.target.value)
                                            if (inputMode === 'units') setBiMonthlyUnits(value)
                                            else setBiMonthlyBillInput(value)
                                        }}
                                        className="w-full h-1.5 bg-slate-200 dark:bg-slate-700 rounded-lg appearance-none cursor-pointer accent-primary"
                                    />
                                    <div className="flex justify-between text-[10px] font-bold text-slate-400 mt-2 uppercase tracking-wider">
                                        <span>{inputMode === 'units' ? '0' : 'Rs 0'}</span>
                                        <span>{inputMode === 'units' ? '5000+' : 'Rs 50000+'}</span>
                                    </div>
                                </div>

                                <div className="p-4 bg-primary/5 rounded-xl border border-primary/10 flex gap-3">
                                    <Icon name="info" size={18} className="text-primary shrink-0 mt-0.5" />
                                    <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed font-medium">
                                        Enter either bi-monthly units or bi-monthly electricity bill amount in rupees. The calculator converts this into monthly usage for solar sizing.
                                    </p>
                                </div>
                            </div>
                        </div>

                        {/* RIGHT: Results Column */}
                        <div className="p-8 lg:p-10 lg:col-span-3 bg-white dark:bg-slate-900 border-l border-slate-100 dark:border-slate-800">
                            <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-8 flex items-center gap-2">
                                <Icon name="analytics" size={20} className="text-emerald-500" /> Your Solar Results
                            </h3>

                            {/* Top Stats Row */}
                            <div className="grid grid-cols-2 gap-6 mb-8">
                                <div className="bg-slate-50 dark:bg-slate-800/50 p-5 rounded-2xl border border-slate-100 dark:border-slate-700/50">
                                    <div className="text-slate-500 text-[10px] sm:text-xs font-bold uppercase tracking-widest mb-1">System Size</div>
                                    <div className="text-3xl sm:text-4xl font-black text-slate-900 dark:text-white tracking-tight">
                                        {results.systemSize.toFixed(1)} <span className="text-lg text-primary font-medium tracking-normal">kW</span>
                                    </div>
                                </div>
                                <div className="bg-slate-50 dark:bg-slate-800/50 p-5 rounded-2xl border border-slate-100 dark:border-slate-700/50">
                                    <div className="text-slate-500 text-[10px] sm:text-xs font-bold uppercase tracking-widest mb-1">Current Bill</div>
                                    <div className="text-2xl sm:text-3xl font-bold text-slate-700 dark:text-slate-300 tabular-nums">
                                        {formatINR(results.monthlyBill)}<span className="text-sm font-normal text-slate-400">/mo</span>
                                    </div>
                                </div>
                            </div>

                            {/* Financial Breakdown (Two Columns) */}
                            <div className="grid sm:grid-cols-2 gap-6 mb-8">
                                
                                {/* Costs Table Box */}
                                <div className="bg-slate-50 dark:bg-slate-800/50 p-6 rounded-2xl border border-slate-100 dark:border-slate-700/50 flex flex-col justify-center space-y-4">
                                    <div className="flex justify-between items-center border-b border-slate-200 dark:border-slate-700 pb-3">
                                        <span className="text-sm font-medium text-slate-600 dark:text-slate-400">System Cost</span>
                                        <span className="font-bold text-slate-900 dark:text-slate-200 tabular-nums">{formatINR(results.systemCost)}</span>
                                    </div>
                                    <div className="flex justify-between items-center border-b border-slate-200 dark:border-slate-700 pb-3">
                                        <span className="text-sm font-medium text-emerald-600 dark:text-emerald-500 flex items-center gap-1"><Icon name="verified" size={14}/> Subsidy</span>
                                        <span className="font-bold text-emerald-600 dark:text-emerald-500 tabular-nums">-{formatINR(results.subsidy)}</span>
                                    </div>
                                    <div className="flex justify-between items-center pt-1">
                                        <span className="text-sm font-black text-slate-900 dark:text-white">Net Cost</span>
                                        <span className="text-2xl font-black text-primary tabular-nums tracking-tight">{formatINR(results.finalCost)}</span>
                                    </div>
                                </div>

                                {/* Returns Box */}
                                <div className="bg-emerald-50 dark:bg-emerald-500/10 p-6 rounded-2xl border border-emerald-100 dark:border-emerald-500/20 flex flex-col justify-center space-y-6">
                                    <div>
                                        <span className="block text-emerald-700 dark:text-emerald-500 text-[10px] font-bold uppercase tracking-widest mb-1 flex items-center gap-1"><Icon name="savings" size={14}/>Yearly Savings</span>
                                        <span className="text-3xl font-black text-emerald-600 dark:text-emerald-400 tabular-nums tracking-tight">{formatINR(results.yearlySavings)}</span>
                                    </div>
                                    <div>
                                        <span className="block text-emerald-700 dark:text-emerald-500 text-[10px] font-bold uppercase tracking-widest mb-1 flex items-center gap-1"><Icon name="timeline" size={14}/>Break-Even ROI</span>
                                        <span className="text-2xl font-bold text-emerald-800 dark:text-emerald-200 tabular-nums tracking-tight">{results.breakEven.toFixed(1)} <span className="text-sm font-medium tracking-normal opacity-80">years</span></span>
                                    </div>
                                </div>

                            </div>

                            {/* Technical Specs & Environment Box */}
                            <div className="bg-slate-50 dark:bg-slate-800/50 p-6 rounded-2xl border border-slate-100 dark:border-slate-700/50 flex flex-wrap gap-y-6">
                                <div className="w-1/2 sm:w-1/3">
                                    <div className="text-slate-500 text-[10px] font-bold uppercase tracking-widest mb-1 flex items-center gap-1"><Icon name="solar_power" size={14}/> Generation</div>
                                    <div className="font-bold text-slate-900 dark:text-white text-lg tabular-nums">
                                        {new Intl.NumberFormat('en-IN').format(results.annualGeneration)} <span className="text-[10px] text-slate-500 font-normal">kWh/yr</span>
                                    </div>
                                </div>
                                <div className="w-1/2 sm:w-1/3">
                                    <div className="text-slate-500 text-[10px] font-bold uppercase tracking-widest mb-1 flex items-center gap-1"><Icon name="aspect_ratio" size={14}/> Area</div>
                                    <div className="font-bold text-slate-900 dark:text-white text-lg tabular-nums">
                                        {results.areaRequired} <span className="text-[10px] text-slate-500 font-normal">sq ft</span>
                                    </div>
                                </div>
                                <div className="w-1/2 sm:w-1/3">
                                    <div className="text-slate-500 text-[10px] font-bold uppercase tracking-widest mb-1 flex items-center gap-1"><Icon name="grid_view" size={14}/> Panels</div>
                                    <div className="font-bold text-slate-900 dark:text-white text-lg tabular-nums">
                                        {results.panelCount} <span className="text-[10px] text-slate-500 font-normal">nos</span>
                                    </div>
                                </div>
                                <div className="w-1/2 sm:w-1/3">
                                    <div className="text-slate-500 text-[10px] font-bold uppercase tracking-widest mb-1 flex items-center gap-1"><Icon name="scale" size={14}/> Array Weight</div>
                                    <div className="font-bold text-slate-900 dark:text-white text-lg tabular-nums">
                                        {results.totalPanelWeight} <span className="text-[10px] text-slate-500 font-normal">lb</span>
                                    </div>
                                </div>
                                <div className="w-full sm:w-1/3 sm:border-l border-slate-200 dark:border-slate-700/50 sm:pl-6 pt-6 sm:pt-0 border-t sm:border-t-0 mt-6 sm:mt-0">
                                    <div className="text-emerald-600 dark:text-emerald-500 text-[10px] font-bold uppercase tracking-widest mb-1 flex items-center gap-1"><Icon name="compost" size={14}/> Trees Saved</div>
                                    <div className="font-bold text-emerald-600 dark:text-emerald-400 text-2xl tabular-nums">
                                        {results.treesSaved} <span className="text-[10px] text-emerald-600/70 dark:text-emerald-500/70 font-normal block mt-0.5">Over 25 yr life</span>
                                    </div>
                                </div>
                            </div>

                        </div>

                    </div>
                </div>

                <p className="mt-6 text-xs sm:text-sm text-slate-500 dark:text-slate-400 text-center leading-relaxed">
                    Disclaimer: These values are approximate estimates for guidance only. Actual tariff, subsidy, generation, and project cost may vary based on EB slab, location, roof condition, and policy updates.
                </p>

            </div>
        </section>
    )
}
