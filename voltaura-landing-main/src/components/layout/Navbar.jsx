// Navbar.jsx — fixed top navigation with dark mode toggle and mobile menu

import { useState, useEffect, useRef } from 'react'
import { ArrowUpRight } from 'lucide-react'
import { PLATFORM_LINKS } from '../../config/platforms'
import { Link } from 'react-router-dom'
import { Icon } from '../ui/Icon'
import { PillButton } from '../ui/Button'
import { OptimizedImage } from '../ui/OptimizedImage'
import brandLogo from '../../../logo/Voltaura-profile-removebg-preview.png'
import brandLogoWebP from '../../../logo/optimized/Voltaura-profile.webp'
import brandWordLogo from '../../../logo/logo-word.png'
import brandWordLogoWebP from '../../../logo/optimized/logo-word.webp'

const SOLUTIONS = [
    { label: 'Residential Systems', href: '/residential', icon: 'roofing' },
    { label: 'Commercial Hubs', href: '/commercial', icon: 'business' },
    { label: 'Industrial Mesh', href: '/industrial', icon: 'factory' },
    { label: 'Smart Monitoring', href: '/monitoring', icon: 'speed' },
]

const SERVICES = [
    { label: 'Solar Installation', href: '/#products', icon: 'construction' },
    { label: 'Solar Maintenance', href: '/#service-network', icon: 'handyman' },
    { label: 'System Monitoring', href: '/monitoring', icon: 'monitoring' },
    { label: 'Subsidy Assistance', href: '/residential', icon: 'request_quote' },
]

const NAV_LINKS = [
    { label: 'Process', href: '/#products' },
    { label: 'Case Studies', href: '/#testimonials' },
    { label: 'Careers', href: '/careers' },
]

function PlatformLinks({ onNavigate }) {
    return PLATFORM_LINKS.map(({ label, href }) => (
        <a
            key={href}
            href={href}
            onClick={onNavigate}
            className="flex items-center gap-1 p-2 min-[1152px]:p-0 text-sm font-semibold hover:text-primary transition-colors"
        >
            {label}
            <ArrowUpRight aria-hidden="true" size={14} className="opacity-70" />
        </a>
    ))
}

export function Navbar() {
    const [scrolled, setScrolled] = useState(false)
    const [menuOpen, setMenuOpen] = useState(false)
    const [solutionsOpen, setSolutionsOpen] = useState(false)
    const [servicesOpen, setServicesOpen] = useState(false)
    const solutionsRef = useRef(null)
    const servicesRef = useRef(null)

    useEffect(() => {
        const handleScroll = () => setScrolled(window.scrollY > 40)
        window.addEventListener('scroll', handleScroll)
        return () => window.removeEventListener('scroll', handleScroll)
    }, [])

    useEffect(() => {
        function handleClickOutside(e) {
            if (solutionsRef.current && !solutionsRef.current.contains(e.target)) {
                setSolutionsOpen(false)
            }
            if (servicesRef.current && !servicesRef.current.contains(e.target)) {
                setServicesOpen(false)
            }
        }
        document.addEventListener('mousedown', handleClickOutside)
        return () => document.removeEventListener('mousedown', handleClickOutside)
    }, [])

    return (
        <header
            className={`sticky top-0 w-full z-50 bg-bg-light/80 dark:bg-bg-dark/80 backdrop-blur-md border-b border-primary/10 transition-all duration-300 ${scrolled ? 'shadow-lg shadow-primary/5' : ''
                }`}
        >
            <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 sm:h-20 flex items-center justify-between gap-3">
                {/* Logo */}
                <Link to="/" className="flex min-w-0 items-center gap-2 h-12 group">
                    <OptimizedImage
                        src={brandLogo}
                        webp={brandLogoWebP}
                        alt="Voltaura Symbol"
                        width="96"
                        height="96"
                        className="h-9 sm:h-10 md:h-11 w-auto object-contain shrink-0"
                    />
                    <OptimizedImage
                        src={brandWordLogo}
                        webp={brandWordLogoWebP}
                        alt="Voltaura"
                        width="520"
                        height="120"
                        className="h-6 sm:h-8 md:h-9 w-auto max-w-[130px] sm:max-w-[180px] object-contain"
                    />
                </Link>

                {/* Desktop Nav */}
                <nav className="hidden min-[1152px]:flex items-center whitespace-nowrap gap-5 xl:gap-10">
                    {/* Solutions dropdown */}
                    <div className="relative" ref={solutionsRef}>
                        <button
                            onClick={() => setSolutionsOpen(o => !o)}
                            className="flex items-center gap-1 text-sm font-semibold hover:text-primary transition-colors"
                        >
                            Solutions
                            <Icon name={solutionsOpen ? 'expand_less' : 'expand_more'} size={18} />
                        </button>
                        {solutionsOpen && (
                            <div className="absolute top-full left-1/2 -translate-x-1/2 mt-3 w-56 bg-bg-light dark:bg-bg-dark border border-slate-200 dark:border-slate-800 rounded-2xl shadow-xl overflow-hidden">
                                {SOLUTIONS.map(s => (
                                    <Link
                                        key={s.href}
                                        to={s.href}
                                        onClick={() => setSolutionsOpen(false)}
                                        className="flex items-center gap-3 px-5 py-3.5 text-sm font-semibold hover:bg-primary/10 hover:text-primary transition-colors"
                                    >
                                        <Icon name={s.icon} size={18} className="text-primary" />
                                        {s.label}
                                    </Link>
                                ))}
                            </div>
                        )}
                    </div>

                    {/* Services dropdown */}
                    <div className="relative" ref={servicesRef}>
                        <button
                            onClick={() => setServicesOpen(o => !o)}
                            className="flex items-center gap-1 text-sm font-semibold hover:text-primary transition-colors"
                        >
                            Services
                            <Icon name={servicesOpen ? 'expand_less' : 'expand_more'} size={18} />
                        </button>
                        {servicesOpen && (
                            <div className="absolute top-full left-1/2 -translate-x-1/2 mt-3 w-56 bg-bg-light dark:bg-bg-dark border border-slate-200 dark:border-slate-800 rounded-2xl shadow-xl overflow-hidden">
                                {SERVICES.map(s => (
                                    <Link
                                        key={s.href}
                                        to={s.href}
                                        onClick={() => setServicesOpen(false)}
                                        className="flex items-center gap-3 px-5 py-3.5 text-sm font-semibold hover:bg-primary/10 hover:text-primary transition-colors"
                                    >
                                        <Icon name={s.icon} size={18} className="text-primary" />
                                        {s.label}
                                    </Link>
                                ))}
                            </div>
                        )}
                    </div>

                    {NAV_LINKS.map(link => (
                        <Link
                            key={link.href}
                            to={link.href}
                            className="text-sm font-semibold hover:text-primary transition-colors"
                        >
                            {link.label}
                        </Link>
                    ))}
                    <PlatformLinks />
                </nav>

                {/* Actions */}
                <div className="flex items-center gap-2 sm:gap-3 shrink-0">
                    <Link to="/#calculator" className="hidden sm:flex">
                        <PillButton>Analyze Your Roof</PillButton>
                    </Link>

                    {/* Mobile hamburger */}
                    <button
                        onClick={() => setMenuOpen(o => !o)}
                        aria-label="Toggle menu"
                        className="min-[1152px]:hidden size-10 rounded-full border-2 border-primary/20 flex items-center justify-center"
                    >
                        <Icon name={menuOpen ? 'close' : 'menu'} size={20} />
                    </button>
                </div>
            </div>

            {/* Mobile menu */}
            {menuOpen && (
                <div className="min-[1152px]:hidden bg-bg-light/95 dark:bg-bg-dark/95 backdrop-blur border-t border-primary/10 px-4 sm:px-6 py-5 space-y-1 max-h-[calc(100dvh-4rem-1px)] sm:max-h-[calc(100dvh-5rem-1px)] overflow-y-auto">
                    <p className="text-xs font-bold text-primary uppercase tracking-widest px-2 pb-2">Solutions</p>
                    {SOLUTIONS.map(s => (
                        <Link
                            key={s.href}
                            to={s.href}
                            onClick={() => setMenuOpen(false)}
                            className="flex items-center gap-3 text-sm font-semibold hover:text-primary transition-colors py-2 px-2"
                        >
                            <Icon name={s.icon} size={18} className="text-primary" />
                            {s.label}
                        </Link>
                    ))}

                    <div className="border-t border-slate-200 dark:border-slate-700 my-3" />
                    <p className="text-xs font-bold text-primary uppercase tracking-widest px-2 pb-2">Services</p>
                    {SERVICES.map(s => (
                        <Link
                            key={s.href}
                            to={s.href}
                            onClick={() => setMenuOpen(false)}
                            className="flex items-center gap-3 text-sm font-semibold hover:text-primary transition-colors py-2 px-2"
                        >
                            <Icon name={s.icon} size={18} className="text-primary" />
                            {s.label}
                        </Link>
                    ))}

                    <div className="border-t border-slate-200 dark:border-slate-700 my-3" />
                    {NAV_LINKS.map(link => (
                        <Link
                            key={link.href}
                            to={link.href}
                            onClick={() => setMenuOpen(false)}
                            className="block text-sm font-semibold hover:text-primary transition-colors py-2 px-2"
                        >
                            {link.label}
                        </Link>
                    ))}
                    <PlatformLinks onNavigate={() => setMenuOpen(false)} />
                    <div className="pt-2">
                        <Link to="/#calculator" onClick={() => setMenuOpen(false)} className="block">
                            <PillButton className="w-full justify-center">Analyze Your Roof</PillButton>
                        </Link>
                    </div>
                </div>
            )}
        </header>
    )
}
