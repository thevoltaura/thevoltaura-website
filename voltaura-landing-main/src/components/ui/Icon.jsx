// Icon.jsx — thin wrapper around Material Symbols Outlined

export function Icon({ name, size = 20, filled = false, className = '' }) {
    const fillSetting = filled ? "'FILL' 1" : "'FILL' 0"
    return (
        <span
            className={`material-symbols-outlined ${className}`}
            style={{ fontSize: size, fontVariationSettings: fillSetting }}
        >
            {name}
        </span>
    )
}
