/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    darkMode: "class",
    theme: {
        extend: {
            colors: {
                primary: "#f49d25",
                "primary-dark": "#e08a10",
                "bg-light": "#f8f7f5",
                "bg-dark": "#221a10",
            },
            fontFamily: {
                display: ["Space Grotesk", "sans-serif"],
            },
            borderRadius: {
                DEFAULT: "0.25rem",
                lg: "0.5rem",
                xl: "0.75rem",
                "2xl": "1rem",
                "3xl": "1.5rem",
                full: "9999px",
            },
            animation: {
                "spin-slow": "spin 20s linear infinite",
                "float": "float 4s ease-in-out infinite",
                "pulse-glow": "pulseGlow 3s ease-in-out infinite",
                "shimmer": "shimmer 3s infinite",
                "marquee": "marquee 20s linear infinite",
            },
            keyframes: {
                float: {
                    "0%, 100": { transform: "translateY(0px)" },
                    "50%": { transform: "translateY(-10px)" },
                },
                pulseGlow: {
                    "0%, 100%": { textShadow: "0 0 8px rgba(244,157,37,0.4)" },
                    "50%": { textShadow: "0 0 24px rgba(244,157,37,0.9)" },
                },
                shimmer: {
                    "0%": { backgroundPosition: "-200% 0" },
                    "100%": { backgroundPosition: "200% 0" },
                },
                marquee: {
                    "0%": { transform: "translateX(0%)" },
                    "100%": { transform: "translateX(-100%)" },
                },
            },
        },
    },
    plugins: [],
}
