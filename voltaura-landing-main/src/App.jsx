// App.jsx — root component wiring all sections together

import { useEffect } from 'react'
import { Routes, Route, useLocation } from 'react-router-dom'
import { useTheme } from './hooks/useTheme'
import { Navbar } from './components/layout/Navbar'
import { Footer } from './components/layout/Footer'
import Home from './pages/Home'
import Careers from './pages/Careers'
import ResidentialSystems from './pages/ResidentialSystems'
import CommercialHubs from './pages/CommercialHubs'
import IndustrialMesh from './pages/IndustrialMesh'
import SmartMonitoring from './pages/SmartMonitoring'

function ScrollToHash() {
    const { pathname, hash } = useLocation()

    useEffect(() => {
        if (!hash) {
            window.scrollTo({ top: 0, behavior: 'smooth' })
            return
        }

        const id = hash.replace('#', '')
        const tryScroll = () => {
            const target = document.getElementById(id)
            if (target) {
                target.scrollIntoView({ behavior: 'smooth', block: 'start' })
                return true
            }
            return false
        }

        // Route transitions may mount target section a tick later.
        if (!tryScroll()) {
            const t1 = setTimeout(tryScroll, 50)
            const t2 = setTimeout(tryScroll, 180)
            return () => {
                clearTimeout(t1)
                clearTimeout(t2)
            }
        }
    }, [pathname, hash])

    return null
}

export default function App() {
    useTheme()

    return (
        <div className="relative min-h-screen overflow-x-clip bg-bg-light dark:bg-bg-dark font-display text-slate-900 dark:text-slate-100 selection:bg-primary/30 flex flex-col">
            <ScrollToHash />
            <Navbar />

            <div className="flex-grow">
                <Routes>
                    <Route path="/" element={<Home />} />
                    <Route path="/careers" element={<Careers />} />
                    <Route path="/residential" element={<ResidentialSystems />} />
                    <Route path="/commercial" element={<CommercialHubs />} />
                    <Route path="/industrial" element={<IndustrialMesh />} />
                    <Route path="/monitoring" element={<SmartMonitoring />} />
                </Routes>
            </div>

            <Footer />
        </div>
    )
}

