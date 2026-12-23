import { useEffect, useRef, useState } from 'react'
import { Icon } from '../ui/Icon'

const FRAME_COUNT = 90;
const USP_CARDS = [
    {
        icon: 'domain',
        title: 'Any Scale, Any Size',
        desc: 'From compact residential rooftops to massive industrial mega-arrays, we engineer solutions irrespective of site scale or complexity.',
    },
    {
        icon: 'request_quote',
        title: '₹78,000 Assured Subsidy',
        desc: 'For residential clients, our team completely handles the paperwork to guarantee your maximum government subsidy claim.',
    },
    {
        icon: 'support_agent',
        title: 'AI-Enhanced O&M',
        desc: 'Subscribe to our maintenance service for dedicated on-ground expert teams handling cleaning, electrical, and physical repairs globally.',
    },
    {
        icon: 'view_in_ar',
        title: 'Precision 3D Mapping',
        desc: 'Comprehensive analysis of your property architecture to simulate true sunlight exposure before we ever touch your roof.',
    },
    {
        icon: 'monitoring',
        title: 'Live Telemetry Dashboard',
        desc: 'Real-time intelligent energy optimization through our advanced smart monitoring app, giving you total control.',
    },
    {
        icon: 'verified',
        title: 'Premium Build Quality',
        desc: 'Manufactured with high-grade tier-1 components for maximum durability and consistent multi-decade performance.',
    },
]

export function USP() {
    const containerRef = useRef(null)
    const canvasRef = useRef(null)
    const imagesRef = useRef([])
    const [progress, setProgress] = useState(0)
    const [framesLoaded, setFramesLoaded] = useState(0)
    const isInViewRef = useRef(false)
    const lastFrameRef = useRef(-1)

    useEffect(() => {
        let animationFrameId
        let targetProgress = 0
        let currentProgress = 0
        
        const canvas = canvasRef.current
        const ctx = canvas?.getContext('2d', { alpha: false }) // Optimize for opaque background
        
        const setupCanvas = () => {
            if (!canvas) return
            const dp = window.devicePixelRatio || 1
            canvas.width = window.innerWidth * dp
            canvas.height = window.innerHeight * dp
        }
        setupCanvas()

        // 1. Off-thread ImageBitmap Preloading
        const loadFrames = async () => {
            // Check if already loaded
            if (imagesRef.current.length === FRAME_COUNT) return

            const bitmaps = new Array(FRAME_COUNT)
            let loadedCount = 0

            const loadOne = async (i) => {
                try {
                    const img = new Image()
                    const num = i.toString().padStart(3, '0')
                    img.src = `${import.meta.env.BASE_URL}solar-frames/ezgif-frame-${num}.webp`
                    await img.decode()
                    const bitmap = await createImageBitmap(img)
                    bitmaps[i - 1] = bitmap
                    loadedCount++
                    if (loadedCount % 10 === 0 || loadedCount === FRAME_COUNT) {
                        setFramesLoaded(loadedCount)
                    }
                } catch (e) {
                    // silently handled
                }
            }

            // Load in chunks to prevent network/memory bottleneck
            const CHUNK_SIZE = 8
            for (let i = 1; i <= FRAME_COUNT; i += CHUNK_SIZE) {
                const chunk = []
                for (let j = i; j < i + CHUNK_SIZE && j <= FRAME_COUNT; j++) {
                    chunk.push(loadOne(j))
                }
                await Promise.all(chunk)
            }
            imagesRef.current = bitmaps
        }
        loadFrames()

        // 2. Optimized Render Logic
        const drawFrame = (progressValue) => {
            if (!canvas || !imagesRef.current.length || !ctx) return
            
            const frameIndex = Math.min(FRAME_COUNT - 1, Math.max(0, Math.floor(progressValue * FRAME_COUNT)))
            
            // Only redraw if frame index changed to save GPU
            if (frameIndex === lastFrameRef.current) return
            lastFrameRef.current = frameIndex

            const img = imagesRef.current[frameIndex]
            if (!img) return

            const canvasRatio = canvas.width / canvas.height
            const imgRatio = img.width / img.height
            let drawW = canvas.width, drawH = canvas.height, drawX = 0, drawY = 0

            if (imgRatio > canvasRatio) {
                drawW = canvas.height * imgRatio
                drawX = (canvas.width - drawW) / 2
            } else {
                drawH = canvas.width / imgRatio
                drawY = (canvas.height - drawH) * 0.55
            }

            // drawImage with ImageBitmap is significantly faster
            ctx.drawImage(img, drawX, drawY, drawW, drawH)
        }

        const renderLoop = () => {
            if (!isInViewRef.current) {
                animationFrameId = requestAnimationFrame(renderLoop) // Keep requesting to check isInView
                return
            }

            // Slightly more snappy lerp for ultra-responsive feel
            const delta = (targetProgress - currentProgress)
            currentProgress += delta * 0.3
            
            if (Math.abs(delta) > 0.0001 || currentProgress === 0) {
                setProgress(currentProgress)
                drawFrame(currentProgress)
            }
            
            animationFrameId = requestAnimationFrame(renderLoop)
        }

        // 3. Observers & Listeners
        const scrollObserver = new IntersectionObserver(
            ([entry]) => {
                isInViewRef.current = entry.isIntersecting
            },
            { threshold: 0.01 }
        )
        if (containerRef.current) scrollObserver.observe(containerRef.current)

        const handleScroll = () => {
            if (!containerRef.current) return
            const { top, height } = containerRef.current.getBoundingClientRect()
            const viewportHeight = window.innerHeight
            const p = -top / (height - viewportHeight)
            targetProgress = Math.max(0, Math.min(1, p))
        }

        window.addEventListener('scroll', handleScroll, { passive: true })
        window.addEventListener('resize', setupCanvas)
        
        // Start the continuous smooth loop
        animationFrameId = requestAnimationFrame(renderLoop)

        return () => {
            window.removeEventListener('scroll', handleScroll)
            window.removeEventListener('resize', setupCanvas)
            cancelAnimationFrame(animationFrameId)
            scrollObserver.disconnect()
        }
    }, []) // Re-trigger loop when viewport changes

    const getCardStyle = (index) => {
        // Pairs: 0&1, 2&3, 4&5
        const pair = Math.floor(index / 2)
        const start = 0.05 + pair * 0.31               // Offset timing for each pair
        const inEnd = start + 0.05                     // Fast entrance
        const outStart = inEnd + 0.16                  // Hold state while scrolling
        const end = outStart + 0.05                    // Fast exit
        
        // Pinned Corner Positions
        let basePos = {}
        let initX = 0
        let initY = 0

        if (index === 0 || index === 4) { // Top Left
            basePos = { top: 0, left: 0 };
            initX = -200; initY = 0;
        } else if (index === 1 || index === 5) { // Bottom Right
            basePos = { bottom: 0, right: 0 };
            initX = 200; initY = 0;
        } else if (index === 2) { // Top Right
            basePos = { top: 0, right: 0 };
            initX = 200; initY = 0;
        } else if (index === 3) { // Bottom Left
            basePos = { bottom: 0, left: 0 };
            initX = -200; initY = 0;
        }

        let opacity = 0
        let x = initX
        let y = initY
        
        if (progress > start && progress < end) {
            if (progress < inEnd) {
                // Animating IN
                const ratio = (progress - start) / (inEnd - start)
                const easeOut = 1 - Math.pow(1 - ratio, 4)
                opacity = ratio
                x = initX * (1 - easeOut)
                y = initY * (1 - easeOut)
            } else if (progress >= inEnd && progress <= outStart) {
                // HOLD
                opacity = 1
                x = 0
                y = 0
            } else {
                // Animating OUT
                const ratio = Math.max(0, (end - progress) / (end - outStart))
                const easeIn = 1 - Math.pow(ratio, 2)
                opacity = ratio
                x = initX * -0.5 * easeIn 
                y = initY * -0.5 * easeIn
            }
        }

        if (opacity < 0.01) {
            return { opacity: 0, pointerEvents: 'none', transform: 'scale(0.9) translate3d(0,0,0)', position: 'absolute' }
        }

        return {
            ...basePos,
            opacity,
            transform: `translate3d(${x}px, ${y}px, 0)`,
            position: 'absolute',
            transition: 'none',
            pointerEvents: opacity > 0.5 ? 'auto' : 'none',
            zIndex: opacity > 0.01 ? 50 : 0
        }
    }

    const textOpacity = Math.max(0, 1 - progress * 10); // Fades extremely fast

    return (
        <section id="usp" ref={containerRef} className="relative bg-black w-full" style={{ height: '300vh' }}>
            {/* Sticky Container */}
            <div className="sticky top-0 w-full h-screen overflow-hidden bg-black flex flex-col items-center">
                
                {/* Canvas Base layer */}
                <canvas 
                    ref={canvasRef} 
                    className="absolute inset-0 w-full h-full object-cover" 
                    style={{ width: '100vw', height: '100vh', opacity: 0.6 }} // Lower opacity for background contrast
                />

                {/* Dark Vignette Overlay for Text Readability */}
                <div className="absolute inset-0 pointer-events-none bg-gradient-to-t from-black/80 via-transparent to-black/40 mix-blend-multiply" />

                {/* Fading Pinned Title */}
                <div 
                    className="relative z-10 pt-24 px-6 text-center w-full max-w-4xl mx-auto"
                    style={{ opacity: textOpacity, transform: `translateY(${progress * -50}px)` }}
                >
                    <h2 className="text-4xl md:text-6xl font-bold text-white mb-6 tracking-tight drop-shadow-2xl">
                        Our Unique <span className="font-serif italic text-primary">Selling Proposition</span>
                    </h2>
                </div>

                {/* Floating Cards UI layer */}
                <div className="absolute inset-0 z-20 pointer-events-none py-32 px-6 md:px-24">
                    <div className="max-w-7xl mx-auto h-full relative">
                        {USP_CARDS.map((card, idx) => (
                            <div 
                                key={card.title} 
                                style={getCardStyle(idx)} 
                                className="w-full md:w-[360px] bg-black/70 backdrop-blur-3xl border border-white/10 p-8 rounded-3xl shadow-2xl"
                            >
                                <div className="size-14 rounded-2xl bg-white/10 flex items-center justify-center text-primary mb-6 ring-1 ring-white/20">
                                    <Icon name={card.icon} size={28} />
                                </div>
                                <h3 className="text-2xl font-bold text-white mb-3 tracking-tight">{card.title}</h3>
                                <p className="text-slate-300/80 text-sm leading-relaxed">{card.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Scroller Hint */}
                <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center text-white/50 animate-pulse pointer-events-none" style={{ opacity: textOpacity }}>
                    <Icon name="keyboard_double_arrow_down" size={24} />
                </div>

            </div>
        </section>
    )
}
