import { 
    Cpu, // Inverter
    Sun, // Sun
    Gauge, // Meter
    Activity, // Bi-Directional Meter
    Server, // ACDB / DCDB
    ToggleRight, // MCB
    Factory, // Grid/Commercial
    Grid3X3, // Solar Panel
    BatteryCharging, // Battery
    Home, // Home Load
    Zap, // Transformer / High Power
    CircuitBoard // Combiner Box
} from 'lucide-react';

// Common Background and SVG wrapper
const DiagramWrapper = ({ children }) => (
    <div className="relative w-full h-[280px] sm:h-[350px] lg:h-full bg-slate-50 overflow-x-auto overflow-y-hidden flex items-center justify-start sm:justify-center font-sans p-3 sm:p-4">
        {/* Background Texture */}
        <div className="absolute inset-0 opacity-[0.02] bg-[url('https://www.transparenttextures.com/patterns/cubes.png')]" />
        {/* Scale Container */}
        <div className="relative w-[560px] sm:w-full max-w-none sm:max-w-[800px] aspect-[16/10] shrink-0">
            {children}
        </div>
    </div>
);

// --- 1. On-Grid Diagram ---
function OnGridDiagram() {
    return (
        <DiagramWrapper>
            {/* SVG Wiring Background */}
            <svg viewBox="0 0 1000 600" className="absolute inset-0 w-full h-full z-0 overflow-visible pointer-events-none">
                <defs>
                    <marker id="arrow" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                        <path d="M 0 0 L 10 5 L 0 10 z" fill="#334155" />
                    </marker>
                    <marker id="arrow-red" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                        <path d="M 0 0 L 10 5 L 0 10 z" fill="#ef4444" />
                    </marker>
                    <marker id="arrow-green" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                        <path d="M 0 0 L 10 5 L 0 10 z" fill="#10b981" />
                    </marker>
                    <marker id="arrow-blue" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                        <path d="M 0 0 L 10 5 L 0 10 z" fill="#3b82f6" />
                    </marker>
                </defs>
                <g stroke="#334155" strokeWidth="2.5" fill="none">
                    {/* Solar irradiation to array */}
                    <path d="M 120 120 L 195 210" strokeDasharray="6,6" stroke="#ef4444" markerEnd="url(#arrow-red)" />

                    {/* DC path: Solar Array -> String Inverter */}
                    <path d="M 260 335 L 260 395 L 380 395" markerEnd="url(#arrow)" />

                    {/* AC path: Inverter -> ACDB -> Net Meter -> Bi-Directional */}
                    <path d="M 440 395 L 440 320 L 500 320" markerEnd="url(#arrow)" />
                    <path d="M 545 320 L 620 320" markerEnd="url(#arrow)" />
                    <path d="M 655 320 L 740 320" markerEnd="url(#arrow)" />

                    {/* Export to utility */}
                    <path d="M 780 305 L 860 250" stroke="#10b981" markerEnd="url(#arrow-green)" />

                    {/* Import from utility (reverse flow) */}
                    <path d="M 860 275 L 780 340" stroke="#3b82f6" markerEnd="url(#arrow-blue)" />

                    {/* Supply to home load */}
                    <path d="M 780 340 L 860 410" markerEnd="url(#arrow)" />
                </g>
            </svg>

            <div className="absolute inset-0 w-full h-full z-10 text-slate-800 text-[8px] sm:text-[10px] md:text-xs font-bold leading-tight">
                <Node top="10%" left="8%" icon={<Sun className="w-full h-full text-orange-500 fill-orange-500" />} label="Solar Source" />
                <BigNode top="28%" left="12%" icon={<Grid3X3 className="w-full h-3/4 text-slate-700" strokeWidth={1} />} title="Solar Array" subtitle="DC Power" />
                <SquareNode top="61%" left="37%" icon={<Cpu className="w-full h-full text-orange-500" />} label="String Inverter" />
                <SmallNode top="47%" left="50%" icon={<Server className="w-2/3 h-2/3 text-slate-600" />} label="ACDB" />
                <MeterNode top="47%" left="62%" icon={<Gauge className="w-full h-full text-slate-700" />} label="Net Meter" />
                <SquareNode top="47%" left="74%" icon={<Activity className="w-full h-full text-emerald-500" />} label="Bi-Directional" />
                <Node top="24%" left="88%" icon={<Factory className="w-full h-full text-slate-500" />} label="Utility Grid" />
                <Node top="67%" left="88%" icon={<Home className="w-full h-full text-blue-500" />} label="Home Load" />
            </div>
        </DiagramWrapper>
    );
}

// --- 2. Off-Grid Diagram ---
function OffGridDiagram() {
    return (
        <DiagramWrapper>
            <svg viewBox="0 0 1000 600" className="absolute inset-0 w-full h-full z-0 overflow-visible pointer-events-none">
                <defs>
                    <marker id="arrow" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                        <path d="M 0 0 L 10 5 L 0 10 z" fill="#334155" />
                    </marker>
                    <marker id="arrow-green" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                        <path d="M 0 0 L 10 5 L 0 10 z" fill="#22c55e" />
                    </marker>
                </defs>
                <g stroke="#334155" strokeWidth="2.5" fill="none" markerEnd="url(#arrow)">
                    {/* Panel to Hybrid Inverter */}
                    <path d="M 250 300 L 410 300" />
                    {/* Hybrid Inverter to Battery (Bi-directional) */}
                    <path d="M 460 350 L 460 450" markerEnd="url(#arrow-green)" />
                    <path d="M 440 450 L 440 350" markerEnd="url(#arrow-green)" />
                    {/* Hybrid Inverter to Home */}
                    <path d="M 490 300 L 750 300" />
                    {/* Generator to Hybrid Inverter (Backup) */}
                    <path d="M 460 150 L 460 250" strokeDasharray="4 4" />
                </g>
            </svg>
            <div className="absolute inset-0 w-full h-full z-10 text-slate-800 text-[8px] sm:text-[10px] md:text-xs font-bold leading-tight">
                <BigNode top="35%" left="15%" icon={<Grid3X3 className="w-full h-3/4 text-slate-700" strokeWidth={1}/>} title="Solar Array" subtitle="DC Generation" />
                <Node top="15%" left="43%" icon={<Zap className="w-full h-full text-slate-500"/>} label="Backup Gen (Opt)" />
                <SquareNode top="43%" left="41.5%" icon={<Cpu className="w-full h-full text-orange-500"/>} label="Hybrid Inverter" />
                <BigNode top="75%" left="40.5%" icon={<BatteryCharging className="w-full h-2/3 text-emerald-500"/>} title="Battery Bank" subtitle="Energy Storage" />
                <Node top="45%" left="75%" icon={<Home className="w-full h-full text-blue-600"/>} label="Home Load" />
            </div>
        </DiagramWrapper>
    );
}

// --- 3. Commercial Diagram ---
function CommercialDiagram() {
    return (
        <DiagramWrapper>
            <svg viewBox="0 0 1000 600" className="absolute inset-0 w-full h-full z-0 overflow-visible pointer-events-none">
                <defs>
                    <marker id="arrow" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                        <path d="M 0 0 L 10 5 L 0 10 z" fill="#334155" />
                    </marker>
                </defs>
                <g stroke="#334155" strokeWidth="2.5" fill="none" markerEnd="url(#arrow)">
                    {/* Arrays to Combiner Box */}
                    <path d="M 230 150 L 330 300" />
                    <path d="M 230 300 L 290 300" />
                    <path d="M 230 450 L 330 300" />
                    {/* Combiner Box to Central Inverter */}
                    <path d="M 330 300 L 410 300" strokeWidth="3" />
                    {/* Inverter to Transformer */}
                    <path d="M 490 300 L 590 300" strokeWidth="4" />
                    {/* Transformer to Meter */}
                    <path d="M 670 300 L 760 300" strokeWidth="4" />
                    {/* Meter to Utility/Factory */}
                    <path d="M 800 280 L 890 200" strokeWidth="5" />
                    <path d="M 800 320 L 890 400" strokeWidth="5" />
                </g>
            </svg>
            <div className="absolute inset-0 w-full h-full z-10 text-slate-800 text-[8px] sm:text-[10px] md:text-xs font-bold leading-tight">
                <Node top="20%" left="15%" icon={<Grid3X3 className="w-full h-full text-slate-700"/>} label="Array 1" />
                <Node top="45%" left="15%" icon={<Grid3X3 className="w-full h-full text-slate-700"/>} label="Array 2" />
                <Node top="70%" left="15%" icon={<Grid3X3 className="w-full h-full text-slate-700"/>} label="Array 3" />
                
                <SmallNode top="45%" left="29%" icon={<CircuitBoard className="w-2/3 h-2/3 text-slate-600"/>} label="Combiner Box" />
                <SquareNode top="43%" left="41.5%" icon={<Cpu className="w-full h-full text-orange-600"/>} label="Central Inverter" />
                
                <SquareNode top="43%" left="60%" icon={<Zap className="w-full h-full text-red-500"/>} label="Transformer" />
                <MeterNode top="44%" left="76%" icon={<Gauge className="w-full h-full text-slate-800"/>} label="Net Meter" />
                
                <Node top="25%" left="89%" icon={<Factory className="w-full h-full text-slate-700"/>} label="Utility Grid" />
                <Node top="65%" left="89%" icon={<Factory className="w-full h-full text-blue-700"/>} label="Industrial Load" />
            </div>
        </DiagramWrapper>
    );
}

// --- Reusable Node Components ---
function Node({ top, left, icon, label }) {
    return (
        <div className="absolute w-[6%] aspect-square flex items-center justify-center" style={{ top, left }}>
            {icon}
            <span className="absolute top-full mt-1 left-1/2 -translate-x-1/2 w-max max-w-[72px] sm:max-w-none whitespace-normal sm:whitespace-nowrap text-center px-2 py-0.5 rounded bg-slate-50/95 border border-slate-200 text-[9px] sm:text-[10px] font-semibold text-slate-700 shadow-sm z-20">
                {label}
            </span>
        </div>
    );
}

function SmallNode({ top, left, icon, label }) {
    return (
        <div className="absolute w-[5%] aspect-square bg-slate-100 border-2 border-slate-400 shadow-md p-1 flex items-center justify-center rounded" style={{ top, left }}>
            {icon}
            <span className="absolute top-full mt-1 left-1/2 -translate-x-1/2 w-max max-w-[80px] sm:max-w-none whitespace-normal sm:whitespace-nowrap text-center px-2 py-0.5 rounded bg-slate-50/95 border border-slate-200 text-[9px] sm:text-[10px] font-semibold text-slate-700 shadow-sm z-20">
                {label}
            </span>
        </div>
    );
}

function SquareNode({ top, left, icon, label }) {
    return (
        <div className="absolute w-[8%] aspect-square bg-white border-2 border-orange-300 shadow-lg rounded-lg p-2 flex flex-col items-center justify-center gap-1" style={{ top, left }}>
            {icon}
            <div className="absolute top-full mt-1 left-1/2 -translate-x-1/2 w-max max-w-[88px] sm:max-w-none whitespace-normal sm:whitespace-nowrap text-center px-2 py-0.5 rounded bg-slate-50/95 border border-slate-200 text-[9px] sm:text-[10px] font-semibold text-slate-700 shadow-sm z-20">
                {label}
            </div>
        </div>
    );
}

function MeterNode({ top, left, icon, label }) {
    return (
        <div className="absolute w-[5%] aspect-[3/4] bg-white shadow-md p-1 border-2 border-slate-400 flex items-center justify-center rounded-sm" style={{ top, left }}>
            {icon}
            <span className="absolute top-full mt-1 left-1/2 -translate-x-1/2 w-max max-w-[88px] sm:max-w-none whitespace-normal sm:whitespace-nowrap text-center px-2 py-0.5 rounded bg-slate-50/95 border border-slate-200 text-[9px] sm:text-[10px] font-semibold text-slate-700 shadow-sm z-20">
                {label}
            </span>
        </div>
    );
}

function BigNode({ top, left, icon, title, subtitle }) {
    return (
        <div className="absolute w-[12%] h-[20%] bg-slate-800/5 backdrop-blur-sm border-2 border-slate-400 shadow-xl p-2 shrink-0 flex items-center justify-center rounded-md flex-col" style={{ top, left }}>
            {icon}
            <div className="absolute top-full mt-1 left-1/2 -translate-x-1/2 w-max max-w-[96px] sm:max-w-none whitespace-normal sm:whitespace-nowrap text-center px-2 py-1 rounded bg-slate-50/95 border border-slate-200 shadow-sm flex flex-col items-center z-20">
                <span className="text-[9px] sm:text-[10px] font-bold text-slate-700">{title}</span>
                <span className="text-[8px] sm:text-[9px] text-slate-500">{subtitle}</span>
            </div>
        </div>
    );
}

// Main Component Switcher
export function EnergyDiagram({ systemType }) {
    switch (systemType) {
        case 'On-Grid': return <OnGridDiagram />;
        case 'Off-Grid': return <OffGridDiagram />;
        case 'Commercial': return <CommercialDiagram />;
        default: return <OnGridDiagram />;
    }
}
