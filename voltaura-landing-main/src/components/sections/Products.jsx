import { useState } from 'react'
import { SectionHeader } from '../ui/SectionHeader'
import { Icon } from '../ui/Icon'
import { useScrollAnimation } from '../../hooks/useScrollAnimation'
import { EnergyDiagram } from './EnergyDiagram'

const PRODUCTS = {
    'On-Grid': {
        title: 'On-Grid Solar Systems',
        desc: 'Seamlessly integrated rooftop solar systems tied directly to the public utility grid. Maximize your savings by exporting excess generated power.',
        features: ['Net Metering', 'Zero Battery Maintenance', 'Highest ROI', 'Seamless Grid Fallback'],
        components: [
            { icon: 'solar_power', name: 'Solar Panels', desc: 'High-efficiency monocrystalline panels.' },
            { icon: 'bolt', name: 'String Inverter', desc: 'Converts DC to usable AC power.' },
            { icon: 'swap_horiz', name: 'Bi-Directional Meter', desc: 'Tracks imported and exported energy.' },
            { icon: 'home', name: 'Home Load', desc: 'Powers your household appliances.' }
        ]
    },
    'Off-Grid': {
        title: 'Off-Grid Battery Solutions',
        desc: 'Complete energy independence with intelligent battery backup. Continue powering your life smoothly even during complete grid blackouts.',
        features: ['Total Independence', 'Blackout Protection', 'Smart Load Delivery', 'High-Capacity Storage'],
        components: [
            { icon: 'solar_power', name: 'Solar Array', desc: 'Captures and yields high energy.' },
            { icon: 'battery_charging_full', name: 'Battery Bank', desc: 'Stores energy for night use.' },
            { icon: 'router', name: 'Hybrid Inverter', desc: 'Manages solar, battery, and load.' },
            { icon: 'power', name: 'Generator Prep', desc: 'Optional automatic backup input.' }
        ]
    },
    'Commercial': {
        title: 'Commercial Solar Hubs',
        desc: 'Heavy-duty, large-scale energy generation for factories and institutions to massively reduce operational expenditures and carbon footprint.',
        features: ['ROI Analysis', '3-Phase Synchronization', 'Heavy-Duty Mounting', 'SCADA Monitoring'],
        components: [
            { icon: 'grid_on', name: 'Mega Array', desc: 'Optimized multi-string roof arrays.' },
            { icon: 'cable', name: 'Central Inverters', desc: 'Heavy-duty 3-phase power conversion.' },
            { icon: 'electric_meter', name: 'Net Metering', desc: 'Exports massive excess power.' },
            { icon: 'factory', name: 'Facility Load', desc: 'Directly powers heavy machinery.' }
        ]
    }
}

export function Products() {
    const ref = useScrollAnimation()
    const [activeTab, setActiveTab] = useState('On-Grid')
    const currentProduct = PRODUCTS[activeTab]

    return (
        <section id="products" ref={ref} className="fade-in-section py-16 sm:py-20 bg-black border-t border-zinc-900">
            <div className="max-w-7xl mx-auto px-4 sm:px-6">
                
                <div className="text-center mb-10 sm:mb-12">
                    <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-4 sm:mb-6">
                        Intelligent Systems for <br />
                        <span className="font-serif italic text-primary">Every Application</span>
                    </h2>
                    <p className="text-zinc-300 text-sm sm:text-base max-w-2xl mx-auto">
                        Explore the anatomy of our solar installations. Each system is specifically engineered providing dynamic flow, maximum efficiency, and longevity.
                    </p>
                </div>

                {/* Tabs */}
                <div className="flex flex-wrap justify-center gap-3 sm:gap-4 mb-10 sm:mb-12">
                    {Object.keys(PRODUCTS).map(key => (
                        <button
                            key={key}
                            onClick={() => setActiveTab(key)}
                            className={`px-5 sm:px-8 py-3 rounded-full font-bold text-sm transition-all duration-300 ${
                                activeTab === key 
                                    ? 'bg-primary text-slate-900 shadow-[0_0_20px_rgba(244,157,37,0.4)]' 
                                    : 'bg-zinc-900 text-zinc-300 hover:bg-zinc-800 hover:text-white'
                            }`}
                        >
                            {key}
                        </button>
                    ))}
                </div>

                {/* Content Area */}
                <div className="bg-zinc-900 rounded-3xl overflow-hidden shadow-2xl border border-zinc-800">
                    <div className="grid lg:grid-cols-2">
                        {/* Animated Energy Flow Diagram Side */}
                        <div className="relative h-72 sm:h-96 lg:h-auto border-b lg:border-b-0 lg:border-r border-zinc-800/70">
                            <EnergyDiagram systemType={activeTab} />
                        </div>

                        {/* Text Side */}
                        <div className="p-6 sm:p-8 lg:p-14 flex flex-col justify-center bg-zinc-900">
                            <h3 className="text-2xl sm:text-3xl font-bold text-white mb-4">{currentProduct.title}</h3>
                            <p className="text-zinc-300 text-base sm:text-lg leading-relaxed mb-8">
                                {currentProduct.desc}
                            </p>

                            <div className="grid sm:grid-cols-2 gap-4 mb-10">
                                {currentProduct.features.map((feature, i) => (
                                    <div key={i} className="flex items-center gap-3">
                                        <div className="size-6 rounded-full bg-primary/20 text-primary flex items-center justify-center shrink-0">
                                            <Icon name="check" size={14} />
                                        </div>
                                        <span className="text-zinc-200 font-medium text-sm">{feature}</span>
                                    </div>
                                ))}
                            </div>

                            <button className="flex items-center gap-2 text-primary font-bold hover:gap-4 transition-all w-fit group text-sm sm:text-base">
                                View Technical Documentation 
                                <span className="group-hover:translate-x-1 transition-transform">
                                    <Icon name="arrow_forward" size={18} />
                                </span>
                            </button>
                        </div>
                    </div>
                </div>

            </div>
        </section>
    )
}
