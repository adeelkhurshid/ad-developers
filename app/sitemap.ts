import { MetadataRoute } from 'next';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = 'https://ad-properties.vercel.app'; // Production URL

  // Main pages
  const routes = ['', '/properties', '/properties/signature-duplex', '/properties/sky-penthouse', '/properties/presidential-villa'].map(
    (route) => ({
      url: `${baseUrl}${route}`,
      lastModified: new Date().toISOString().split('T')[0],
      changeFrequency: 'weekly' as const,
      priority: route === '' ? 1.0 : 0.8,
    })
  );

  return [...routes];
}
