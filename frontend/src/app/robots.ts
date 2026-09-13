import { MetadataRoute } from 'next';

export default function robots(): MetadataRoute.Robots {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://setshare.in';

  return {
    rules: {
      userAgent: '*',
      allow: ['/', '/search', '/login'],
      disallow: ['/dashboard', '/bookings/', '/profile', '/settings', '/notifications'],
    },
    sitemap: `${baseUrl}/sitemap.xml`,
  };
}
