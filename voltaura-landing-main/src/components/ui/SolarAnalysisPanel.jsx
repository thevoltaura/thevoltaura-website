import { useEffect, useRef, useState } from 'react'

// ── Sun path math ────────────────────────────────────────────────────────────
const SUN_CX = 300, SUN_CY = 135, SUN_R = 120

function sunPos(t) {
    const angle = Math.PI * (1 - t)
    return {
        x: SUN_CX + SUN_R * Math.cos(angle),
        y: SUN_CY - SUN_R * Math.sin(angle),
        irradiance: Math.max(0, Math.sin(Math.PI * t)),
    }
}

// ── GIS solar panel layout (top-down) ────────────────────────────────────────
const BUILDING = [
    [100, 185], [300, 185], [300, 340], [100, 340],
]

const PANELS = []
for (let row = 0; row < 4; row++) {
    for (let col = 0; col < 5; col++) {
        PANELS.push({
            x: 110 + col * 36,
            y: 195 + row * 34,
            w: 32,
            h: 28,
        })
    }
}

const PANELS2 = []
for (let row = 0; row < 3; row++) {
    for (let col = 0; col < 3; col++) {
        PANELS2.push({
            x: 320 + col * 34,
            y: 205 + row * 34,
            w: 28,
            h: 28,
        })
    }
}

function computeMetrics(t) {
    const irr = Math.max(0, Math.sin(Math.PI * t))
    const yield_ = irr * 18.2        
    const loss = yield_ * 0.083      
    const INR_PER_KWH = 8
    const gain = (yield_ - loss) * INR_PER_KWH
    return { yield: yield_, loss, gain }
}

export function SolarAnalysisPanel() {
    const [t, setT] = useState(0.15) 
    const rafRef = useRef(null)
    const startRef = useRef(null)
    const CYCLE = 14000 

    useEffect(() => {
        function tick(ts) {
            if (!startRef.current) startRef.current = ts
            const elapsed = (ts - startRef.current) % CYCLE
            setT(elapsed / CYCLE)
            rafRef.current = requestAnimationFrame(tick)
        }
        rafRef.current = requestAnimationFrame(tick)
        return () => cancelAnimationFrame(rafRef.current)
    }, [])

    const { x: sx, y: sy, irradiance: irr } = sunPos(t)
    const metrics = computeMetrics(t)

    const panelFill = (base = 1) => `rgba(244,157,37,${0.08 + irr * 0.6 * base})`
    const panelStroke = `rgba(244,157,37,${0.15 + irr * 0.5})`
    const sunOpacity = 0.3 + irr * 0.7
    const sunSize = 8 + irr * 5

    const hour = 6 + Math.round(t * 12)
    const ampm = hour < 12 ? 'AM' : 'PM'
    const displayHour = hour > 12 ? hour - 12 : hour

    return (
        <div className="relative w-full rounded-[1.5rem] sm:rounded-3xl overflow-hidden border border-amber-900/30 shadow-2xl"
            style={{ background: '#0a0600', fontFamily: 'monospace' }}>

            {/* ── Header bar ── */}
            <div className="flex items-center justify-between gap-3 px-3 sm:px-4 py-3 border-b border-amber-900/20"
                style={{ background: '#0f0800' }}>
                <div className="flex items-center gap-2">
                    <div className="size-2 rounded-full bg-primary animate-pulse" />
                    <span className="text-primary text-[9px] sm:text-[10px] font-bold tracking-[0.16em] sm:tracking-[0.2em] uppercase">Voltaura GIS · Live Analysis</span>
                </div>
                <div className="flex items-center gap-3">
                    <span className="text-amber-500/60 text-[10px] tabular-nums">{displayHour}:00 {ampm}</span>
                    <span className="text-amber-500/40 text-[10px] hidden sm:inline">28.61°N 77.20°E</span>
                </div>
            </div>

            {/* ── Main SVG canvas ── */}
            <svg viewBox="0 0 600 380" className="w-full h-auto block" preserveAspectRatio="xMidYMid meet">
                <defs>
                    <radialGradient id="sunGlow" cx="50%" cy="50%" r="50%">
                        <stop offset="0%" stopColor="#fff8e0" stopOpacity={sunOpacity} />
                        <stop offset="40%" stopColor="#f49d25" stopOpacity={sunOpacity * 0.8} />
                        <stop offset="100%" stopColor="#f49d25" stopOpacity={0} />
                    </radialGradient>
                    <filter id="sunBloom" x="-60%" y="-60%" width="220%" height="220%">
                        <feGaussianBlur stdDeviation="8" result="blur" />
                        <feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge>
                    </filter>
                    <filter id="panelGlow" x="-20%" y="-20%" width="140%" height="140%">
                        <feGaussianBlur stdDeviation="3" />
                    </filter>
                    <clipPath id="skyClip">
                        <rect x="-50" y="-50" width="700" height="215" />
                    </clipPath>
                </defs>

                <rect x="0" y="0" width="600" height="165"
                    fill={`hsl(${30 - irr * 10}, ${15 + irr * 5}%, ${3 + irr * 4}%)`} />
                <line x1="0" y1="165" x2="600" y2="165" stroke="#2a1800" strokeWidth="1.5" />
                <path
                    d={`M ${SUN_CX - SUN_R} ${SUN_CY} A ${SUN_R} ${SUN_R} 0 0 1 ${SUN_CX + SUN_R} ${SUN_CY}`}
                    fill="none" stroke="rgba(244,157,37,0.15)" strokeWidth="1" strokeDasharray="3 4"
                />
                {t > 0.01 && t < 0.99 && (
                    <path
                        d={`M ${SUN_CX - SUN_R} ${SUN_CY} A ${SUN_R} ${SUN_R} 0 0 1 ${sx} ${sy}`}
                        fill="none" stroke={`rgba(244,157,37,${0.3 + irr * 0.5})`} strokeWidth="1.5" strokeLinecap="round"
                    />
                )}
                <text x="32" y="160" fill="rgba(244,157,37,0.4)" fontSize="10" textAnchor="middle">E</text>
                <text x="568" y="160" fill="rgba(244,157,37,0.4)" fontSize="10" textAnchor="middle">W</text>

                <g transform={`translate(${sx}, ${sy})`}>
                    <circle cx="0" cy="0" r={sunSize * 3} fill={`rgba(244,157,37,${irr * 0.15})`} filter="url(#sunBloom)" />
                    <circle cx="0" cy="0" r={sunSize * 1.8} fill="url(#sunGlow)" />
                    <circle cx="0" cy="0" r={sunSize} fill={`rgba(255,${200 + irr * 55},${80 + irr * 40},${sunOpacity})`} />
                </g>

                <rect x="0" y="165" width="600" height="215" fill="#0d0800" />
                <rect x="80" y="175" width="260" height="195" rx="3" fill="rgba(20,10,0,0.8)" stroke="rgba(244,157,37,0.12)" strokeWidth="1" />
                <polygon points={BUILDING.map(([x, y]) => `${x},${y}`).join(' ')} fill="rgba(30,15,0,0.9)" stroke="rgba(244,157,37,0.25)" strokeWidth="1.5" />

                {PANELS.map((p, i) => (
                    <g key={`m${i}`}>
                        <rect x={p.x} y={p.y} width={p.w} height={p.h} fill={panelFill(1)} filter="url(#panelGlow)" rx="1" />
                        <rect x={p.x} y={p.y} width={p.w} height={p.h} fill="rgba(8,4,0,0.9)" stroke={panelStroke} strokeWidth="0.8" rx="1" />
                    </g>
                ))}

                <rect x="310" y="195" width="115" height="115" rx="2" fill="rgba(20,10,0,0.7)" stroke="rgba(244,157,37,0.15)" strokeWidth="1" />
                {PANELS2.map((p, i) => (
                    <g key={`s${i}`}>
                        <rect x={p.x} y={p.y} width={p.w} height={p.h} fill="rgba(8,4,0,0.9)" stroke={`rgba(244,157,37,${0.12 + irr * 0.35})`} strokeWidth="0.8" rx="1" />
                    </g>
                ))}
            </svg>

            <div className="grid grid-cols-1 sm:grid-cols-3 border-t border-amber-900/25" style={{ background: '#0a0600' }}>
                <div className="flex flex-col items-center py-4 sm:border-r border-amber-900/20">
                    <span className="text-[10px] uppercase tracking-widest text-amber-600/70 font-bold mb-1">Yield</span>
                    <span className="text-lg font-bold tabular-nums text-amber-500">
                        {metrics.yield.toFixed(2)}
                    </span>
                </div>
                <div className="flex flex-col items-center py-4 border-t sm:border-t-0 sm:border-r border-amber-900/20">
                    <span className="text-[10px] uppercase tracking-widest text-red-500/60 font-bold mb-1">Loss</span>
                    <span className="text-lg font-bold tabular-nums text-red-500">
                        {metrics.loss.toFixed(2)}
                    </span>
                </div>
                <div className="flex flex-col items-center py-4 border-t sm:border-t-0 border-amber-900/20">
                    <span className="text-[10px] uppercase tracking-widest text-green-500/60 font-bold mb-1">Gain (₹/hr)</span>
                    <span className="text-lg font-bold tabular-nums text-green-500">
                        ₹{metrics.gain.toFixed(2)}
                    </span>
                </div>
            </div>
        </div>
    )
}
