import { useState, useEffect } from 'react'

/**
 * OptimizedImage component with WebP support and fallback
 * Automatically serves WebP if supported, falls back to PNG
 * 
 * Usage:
 * <OptimizedImage
 *   src="/logo/logo-word.png"
 *   webp="/logo/optimized/logo-word.webp"
 *   alt="Logo"
 *   width={180}
 *   height={60}
 *   loading="lazy"
 *   className="h-8"
 * />
 */
export function OptimizedImage({
    src,
    webp,
    alt,
    width,
    height,
    srcSet,
    loading = 'lazy',
    decoding = 'async',
    className,
    ...props
}) {
    const [supportsWebP, setSupportsWebP] = useState(true)

    useEffect(() => {
        // Check WebP support
        const canvas = document.createElement('canvas')
        canvas.width = 1
        canvas.height = 1
        const ctx = canvas.getContext('2d')
        if (!ctx) {
            setSupportsWebP(false)
            return
        }
        
        const imageData = ctx.createImageData(1, 1)
        imageData.data[3] = 1
        ctx.putImageData(imageData, 0, 0)
        
        setSupportsWebP(canvas.toDataURL('image/webp') !== canvas.toDataURL('image/png'))
    }, [])

    // Use WebP if supported and available, otherwise use original
    const imageSrc = supportsWebP && webp ? webp : src

    return (
        <img
            src={imageSrc}
            srcSet={srcSet}
            alt={alt}
            width={width}
            height={height}
            loading={loading}
            decoding={decoding}
            className={className}
            {...props}
        />
    )
}
