import { lazy, Suspense, useEffect, useRef, useState } from 'react'
import { Hero } from '../components/sections/Hero'
import { useSEO } from '../hooks/useSEO'

const About = lazy(() => import('../components/sections/About').then((m) => ({ default: m.About })))
const Products = lazy(() => import('../components/sections/Products').then((m) => ({ default: m.Products })))
const USP = lazy(() => import('../components/sections/USP').then((m) => ({ default: m.USP })))
const Process = lazy(() => import('../components/sections/Process').then((m) => ({ default: m.Process })))
const Benefits = lazy(() => import('../components/sections/Benefits').then((m) => ({ default: m.Benefits })))
const Calculator = lazy(() => import('../components/sections/Calculator').then((m) => ({ default: m.Calculator })))
const Stats = lazy(() => import('../components/sections/Stats').then((m) => ({ default: m.Stats })))
const ServiceNetwork = lazy(() => import('../components/sections/ServiceNetwork').then((m) => ({ default: m.ServiceNetwork })))
const Partners = lazy(() => import('../components/sections/Partners').then((m) => ({ default: m.Partners })))
const Testimonials = lazy(() => import('../components/sections/Testimonials').then((m) => ({ default: m.Testimonials })))
const CTA = lazy(() => import('../components/sections/CTA').then((m) => ({ default: m.CTA })))

function DeferredSection({ children, minHeight = '40vh', rootMargin = '450px 0px' }) {
    const hostRef = useRef(null)
    const [visible, setVisible] = useState(false)

    useEffect(() => {
        const node = hostRef.current
        if (!node || visible) return

        const observer = new IntersectionObserver(
            (entries) => {
                if (entries[0]?.isIntersecting) {
                    setVisible(true)
                    observer.disconnect()
                }
            },
            { rootMargin }
        )

        observer.observe(node)
        return () => observer.disconnect()
    }, [visible, rootMargin])

    return (
        <div ref={hostRef}>
            {visible ? children : <div style={{ minHeight }} aria-hidden="true" />}
        </div>
    )
}

export default function Home() {
    useSEO({
        title: 'Voltaura - Solar Energy Solutions for Homes, Businesses & Industries',
        description: 'India\'s leading solar installation, operation & maintenance company. 3D LiDAR analysis, precision solar solutions, smart monitoring. Get a free roof scan today.',
        keywords: 'solar energy, solar panels, solar installation, LiDAR analysis, solar services, renewable energy, solar systems',
        ogImage: 'https://thevoltaura.com/favicon/voltaura_logo.jpg'
    })
    return (
        <main>
            <Hero />
            <Suspense fallback={<div className="min-h-[30vh]" aria-hidden="true" />}>
                <DeferredSection><About /></DeferredSection>
                <DeferredSection><Products /></DeferredSection>
                <DeferredSection minHeight="100vh"><USP /></DeferredSection>
                <DeferredSection><Process /></DeferredSection>
                <DeferredSection><Benefits /></DeferredSection>
                <DeferredSection><Calculator /></DeferredSection>
                <DeferredSection><Stats /></DeferredSection>
                <DeferredSection><ServiceNetwork /></DeferredSection>
                <DeferredSection><Partners /></DeferredSection>
                <DeferredSection><Testimonials /></DeferredSection>
                <DeferredSection minHeight="30vh"><CTA /></DeferredSection>
            </Suspense>
        </main>
    )
}
