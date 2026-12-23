// Testimonials.jsx — masonry card grid with reviews and image cards

import { Icon } from '../ui/Icon'
import { useScrollAnimation } from '../../hooks/useScrollAnimation'

const REVIEWS = [
    {
        type: 'review',
        quote: "Voltaura's 3D scan revealed our roof had 30% more potential than traditional estimates. The installation is as beautiful as it is functional.",
        name: 'Ananya Reddy',
        role: 'Principal Architect, Bengaluru',
        avatar: 'https://ui-avatars.com/api/?name=Ananya+Reddy&background=4F46E5&color=fff&font-size=0.4&bold=true',
    },
    {
        type: 'image',
        src: `${import.meta.env.BASE_URL}images/heatmap.webp`,
        label: 'Solar installation commercial rooftop',
        sublabel: 'Irradiance analysis for efficiency',
        height: 'h-80',
    },
    {
        type: 'highlight',
        quote: '"The best investment we\'ve made for our sustainable lifestyle."',
        name: 'Rohan & Naina Malhotra',
        role: 'Eco-Homeowners, Chandigarh',
    },
    {
        type: 'review',
        quote: '"As a tech enthusiast, the LiDAR scan process was fascinating. The data accuracy is unmatched in the solar industry."',
        name: 'Vikram Singh',
        role: 'CTO, CleanGrid Systems, Jaipur',
        avatar: 'https://ui-avatars.com/api/?name=Vikram+Singh&background=0EA5E9&color=fff&font-size=0.4&bold=true',
    },
    {
        type: 'image',
        src: `${import.meta.env.BASE_URL}images/indus-solar.webp`,
        label: 'Amar Logic Labs',
        sublabel: 'Industrial solar installation',
        height: 'h-64',
    },
    {
        type: 'dark',
        quote: '"The ROI was evident within 18 months. Voltaura\'s precision analysis paid for itself twice over."',
        name: 'Meera Iyer',
        role: 'Green Building Director, Chennai',
        avatar: 'https://ui-avatars.com/api/?name=Meera+Iyer&background=10B981&color=fff&font-size=0.4&bold=true',
    },
]

const Stars = () => (
    <div className="flex gap-1 mb-4 text-primary">
        {[...Array(5)].map((_, i) => (
            <span key={i} className="material-symbols-outlined" style={{ fontSize: 18, fontVariationSettings: "'FILL' 1" }}>star</span>
        ))}
    </div>
)

function Card({ card }) {
    if (card.type === 'review') return (
        <div className="break-inside-avoid bg-white dark:bg-slate-900 p-6 sm:p-8 rounded-3xl shadow-xl border border-slate-100 dark:border-slate-800 hover:-translate-y-2 transition-transform duration-300 mb-6">
            <Stars />
            <p className="text-base sm:text-lg italic mb-6">{card.quote}</p>
            <div className="flex items-center gap-4">
                <img src={card.avatar} alt={card.name} width="48" height="48" loading="lazy" decoding="async" className="size-12 rounded-full object-cover" />
                <div>
                    <p className="font-bold">{card.name}</p>
                    <p className="text-xs text-slate-500">{card.role}</p>
                </div>
            </div>
        </div>
    )

    if (card.type === 'image') return (
        <div className="break-inside-avoid relative rounded-3xl overflow-hidden group mb-6">
            <img src={card.src} alt={card.label} width="1200" height="800" loading="lazy" decoding="async" className={`w-full ${card.height} object-cover group-hover:scale-110 transition-transform duration-500`} />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent flex flex-col justify-end p-6">
                <p className="text-white font-bold">{card.label}</p>
                <p className="text-slate-300 text-sm">{card.sublabel}</p>
            </div>
        </div>
    )

    if (card.type === 'highlight') return (
        <div className="break-inside-avoid bg-primary p-6 sm:p-8 rounded-3xl text-bg-dark hover:-translate-y-2 transition-transform duration-300 mb-6">
            <span className="material-symbols-outlined mb-4 opacity-40" style={{ fontSize: 40 }}>format_quote</span>
            <h4 className="text-xl sm:text-2xl font-black mb-4 tracking-tight">{card.quote}</h4>
            <div className="flex items-center gap-4">
                <div className="size-12 rounded-full bg-bg-dark flex items-center justify-center text-primary">
                    <Icon name="person" size={22} />
                </div>
                <div>
                    <p className="font-bold">{card.name}</p>
                    <p className="text-xs opacity-70">{card.role}</p>
                </div>
            </div>
        </div>
    )

    // dark card
    return (
        <div className="break-inside-avoid bg-slate-900 dark:bg-slate-800 p-6 sm:p-8 rounded-3xl text-white hover:-translate-y-2 transition-transform duration-300 mb-6">
            <Stars />
            <p className="text-base sm:text-lg italic mb-6 text-slate-300">{card.quote}</p>
            <div className="flex items-center gap-4">
                <img src={card.avatar} alt={card.name} width="48" height="48" loading="lazy" decoding="async" className="size-12 rounded-full object-cover" />
                <div>
                    <p className="font-bold">{card.name}</p>
                    <p className="text-xs text-slate-400">{card.role}</p>
                </div>
            </div>
        </div>
    )
}

export function Testimonials() {
    const ref = useScrollAnimation()

    return (
        <section id="testimonials" ref={ref} className="fade-in-section py-16 sm:py-24 bg-slate-50 dark:bg-slate-900/50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6">
                <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 sm:mb-16 gap-8">
                    <div className="max-w-xl">
                        <h2 className="text-3xl sm:text-4xl font-bold mb-4">Building a Brighter Future, One Home at a Time.</h2>
                        <p className="text-slate-500">Join the architectural elite who have decoded their energy consumption with Voltaura.</p>
                    </div>
                    <div className="flex flex-wrap justify-start md:justify-end gap-4 sm:gap-6 flex-shrink-0">
                        <div className="text-center">
                            <p className="text-3xl font-black text-primary">500+</p>
                            <p className="text-[10px] uppercase font-bold tracking-widest text-slate-500">Homes Analyzed</p>
                        </div>
                        <div className="w-px h-10 bg-slate-200 dark:bg-slate-700" />
                        <div className="text-center">
                            <p className="text-3xl font-black text-primary">12MW</p>
                            <p className="text-[10px] uppercase font-bold tracking-widest text-slate-500">Energy Optimized</p>
                        </div>
                    </div>
                </div>

                <div className="columns-1 sm:columns-2 xl:columns-3 gap-6">
                    {REVIEWS.map((card, i) => <Card key={i} card={card} />)}
                </div>
            </div>
        </section>
    )
}
