import { MetadataRoute } from 'next';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = 'https://brainfitnessstudio.com';
  const routes = ['', '/about', '/courses', '/courses/mid-brain', '/courses/rubiks-cube', '/courses/handwriting', '/faq', '/contact'];
  
  return routes.map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: 'weekly',
    priority: route === '' ? 1 : 0.8,
  }));
}