import { useEffect } from 'react'

/**
 * Hook to manage SEO meta tags for each page
 * Usage: useSEO({ title, description, keywords, ogImage })
 */
export function useSEO({ title, description, keywords, ogImage }) {
    useEffect(() => {
        // Update document title
        if (title) {
            document.title = title
            document.querySelector('meta[property="og:title"]')?.setAttribute('content', title)
        }

        // Update meta description
        if (description) {
            const metaDesc = document.querySelector('meta[name="description"]')
            if (metaDesc) metaDesc.setAttribute('content', description)
            document.querySelector('meta[property="og:description"]')?.setAttribute('content', description)
        }

        // Update keywords
        if (keywords) {
            const metaKeywords = document.querySelector('meta[name="keywords"]')
            if (metaKeywords) metaKeywords.setAttribute('content', keywords)
        }

        // Update OG image
        if (ogImage) {
            document.querySelector('meta[property="og:image"]')?.setAttribute('content', ogImage)
            document.querySelector('meta[name="twitter:image"]')?.setAttribute('content', ogImage)
        }

        // Scroll to top on route change
        window.scrollTo({ top: 0, behavior: 'auto' })
    }, [title, description, keywords, ogImage])
}
