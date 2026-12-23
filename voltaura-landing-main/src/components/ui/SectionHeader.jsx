// SectionHeader.jsx — consistent section heading block

import { Badge } from './Badge'

export function SectionHeader({ badge, title, subtitle, center = true, className = '' }) {
    return (
        <div className={`mb-16 ${center ? 'text-center' : ''} ${className}`}>
            {badge && <Badge className="mb-6">{badge}</Badge>}
            <h2 className="text-4xl lg:text-5xl font-bold mb-4 leading-tight">{title}</h2>
            {subtitle && (
                <p className={`text-slate-500 dark:text-slate-400 text-lg leading-relaxed ${center ? 'max-w-2xl mx-auto' : 'max-w-xl'}`}>
                    {subtitle}
                </p>
            )}
        </div>
    )
}
