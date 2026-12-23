// Footer.jsx — dark footer with links and social icons

import { Link } from 'react-router-dom'
import { Icon } from '../ui/Icon'
import { OptimizedImage } from '../ui/OptimizedImage'
import brandLogoWhite from '../../../logo/optimized/Voltaura-profile-white.png'
import brandLogoWhiteWebP from '../../../logo/optimized/Voltaura-profile-white.webp'
import brandWordLogo from '../../../logo/optimized/logo-word-white-optimized.png'
import brandWordLogoWebP from '../../../logo/optimized/logo-word-white-optimized.webp'

const FOOTER_LINKS = {
    Products: [{ label: 'Residential Systems', href: '/residential' }, { label: 'Commercial Hubs', href: '/commercial' }, { label: 'Industrial Mesh', href: '/industrial' }, { label: 'Smart Monitoring', href: '/monitoring' }],
    Company: [{ label: 'Our Story', href: '/#about' }, { label: 'Careers', href: '/careers' }, { label: 'Sustainability', href: '/#benefits' }, { label: 'Press Kit', href: '/' }],
    Legal: [{ label: 'Privacy Policy', href: '/' }, { label: 'Terms of Service', href: '/' }, { label: 'Warranty Terms', href: '/' }],
    Support: [{ label: 'Service Network', href: '/#service-network' }, { label: 'Downloads', href: '/' }, { label: 'Contact Us', href: '/#contact' }],
}

const SOCIAL = [
    { icon: 'share', label: 'Share' },
    { icon: 'mail', label: 'Email' },
    { icon: 'public', label: 'Website' },
]

export function Footer() {
    return (
        <footer className="bg-bg-dark text-slate-400 py-12 sm:py-16">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-10 sm:gap-12">
                {/* Brand column */}
                <div className="sm:col-span-2 lg:col-span-2">
                    <div className="flex items-center mb-6">
                        <Link to="/" className="inline-flex items-center gap-2 h-14">
                            <OptimizedImage
                                src={brandLogoWhite}
                                webp={brandLogoWhiteWebP}
                                alt="Voltaura Symbol"
                                width="96"
                                height="96"
                                className="h-12 w-auto object-contain"
                            />
                            <OptimizedImage
                                src={brandWordLogo}
                                webp={brandWordLogoWebP}
                                alt="Voltaura"
                                width="520"
                                height="120"
                                className="h-9 w-auto object-contain"
                            />
                        </Link>
                    </div>
                    <div className="space-y-3 text-xs leading-relaxed mb-8 max-w-sm break-words">
                        <div>
                            <p className="text-white font-semibold mb-1">Corporate Address</p>
                            <p>No-334/13 Rajiv Gandhi Nagar, Allampalayam Post, Pallipalayam, Erode, India - 638 008</p>
                        </div>
                        <div>
                            <p className="text-white font-semibold mb-1">Incubated Office Address</p>
                            <p>Karpagam College of Engineering, Myleripalayam Villlage, Othakalmandapam Post, Coimbatore, India - 641 032</p>
                        </div>
                        <p>
                            <span className="text-white font-semibold">Contact: </span>
                            <a href="mailto:contact@thevoltaura.com" className="hover:text-primary transition-colors">contact@thevoltaura.com</a>
                        </p>
                    </div>
                    <div className="flex gap-3 sm:gap-4 flex-wrap">
                        {SOCIAL.map(s => (
                            <a
                                key={s.label}
                                href="#"
                                aria-label={s.label}
                                className="size-10 rounded-full bg-slate-800 flex items-center justify-center hover:bg-primary hover:text-bg-dark transition-all"
                            >
                                <Icon name={s.icon} size={18} />
                            </a>
                        ))}
                    </div>
                </div>

                {/* Link columns */}
                {Object.entries(FOOTER_LINKS).map(([heading, links]) => (
                    <div key={heading}>
                        <h5 className="text-white font-bold mb-4 sm:mb-6">{heading}</h5>
                        <ul className="space-y-4 text-sm">
                            {links.map(link => (
                                <li key={link.label}>
                                    <Link to={link.href} className="hover:text-primary transition-colors">{link.label}</Link>
                                </li>
                            ))}
                        </ul>
                    </div>
                ))}
            </div>

            {/* Bottom bar */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 pt-10 sm:pt-12 mt-10 sm:mt-12 border-t border-slate-800 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-center md:text-left">
                <p>© 2024 Voltaura Technologies Inc. All rights reserved. Powering the Future.</p>
                <div className="flex items-center gap-2 text-primary">
                    <OptimizedImage
                        src={brandLogoWhite}
                        webp={brandLogoWhiteWebP}
                        alt="Voltaura"
                        width="20"
                        height="20"
                        className="h-5 w-auto object-contain"
                    />
                    <span>Clean Energy Delivered</span>
                </div>
            </div>
        </footer>
    )
}
