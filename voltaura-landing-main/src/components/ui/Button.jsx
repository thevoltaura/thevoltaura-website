// Button.jsx — reusable button primitives

export function PrimaryButton({ children, className = '', ...props }) {
    return (
        <button
            className={`bg-primary text-bg-dark font-bold rounded-xl px-8 py-4 hover:shadow-2xl hover:shadow-primary/40 active:scale-95 transition-all flex items-center justify-center gap-2 ${className}`}
            {...props}
        >
            {children}
        </button>
    )
}

export function OutlineButton({ children, className = '', ...props }) {
    return (
        <button
            className={`border-2 border-slate-200 dark:border-slate-700 font-bold rounded-xl px-8 py-4 hover:bg-slate-50 dark:hover:bg-slate-900/50 transition-all ${className}`}
            {...props}
        >
            {children}
        </button>
    )
}

export function PillButton({ children, className = '', ...props }) {
    return (
        <button
            className={`bg-primary text-bg-dark font-bold rounded-full px-6 py-2.5 text-sm hover:shadow-lg hover:shadow-primary/30 active:scale-95 transition-all ${className}`}
            {...props}
        >
            {children}
        </button>
    )
}
