import { MetadataRoute } from 'next'

export default function sitemap(): MetadataRoute.Sitemap {
    const baseUrl = 'https://speedscopelogistics.com'

    // Core pages
    const routes = [
        '',
        '/track',
        '/about',
        '/contact',
        '/team',
        '/careers',
    ].map((route) => ({
        url: `${baseUrl}${route}`,
        lastModified: new Date(),
        changeFrequency: 'daily' as const,
        priority: route === '' ? 1 : 0.8,
    }))

    // All Service pages
    const services = [
        'air-freight',
        'sea-freight',
        'land-freight',
        'customs-clearance',
        'warehousing',
    ].map((slug) => ({
        url: `${baseUrl}/services/${slug}`,
        lastModified: new Date(),
        changeFrequency: 'weekly' as const,
        priority: 0.9,
    }))

    return [...routes, ...services]
}
