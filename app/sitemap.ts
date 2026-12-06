import type { MetadataRoute } from 'next';
import { getVehicleGallery, getVehicles, slugFor } from '@/lib/inventory';
import { guides } from '@/lib/guides';
import { buyerResources } from '@/lib/buyer-resources';
export const revalidate = 900;
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const base = (process.env.NEXT_PUBLIC_SITE_URL || 'https://drivepei.ca').replace(/\/$/, '');
  const paths = [
    '/',
    '/used',
    '/new-arrivals-pei',
    '/used-car-price-reductions-pei',
    '/ownership-cost-calculator-pei',
    '/trade-in-preparation-pei',
    '/finance',
    '/car-finder',
    '/trade',
    '/contact',
    '/alerts',
    '/why-drivepei',
    '/used-suvs-pei',
    '/used-awd-pei',
    '/used-cars-charlottetown',
    '/used-cars-summerside-pei',
    '/used-trucks-pei',
    '/used-volkswagen-taos-pei',
    '/used-volkswagen-jetta-pei',
    '/used-volkswagen-tiguan-pei',
    '/used-volkswagen-atlas-pei',
    '/used-honda-pei',
    '/used-volkswagen-pei',
    '/used-kia-pei',
    '/used-nissan-pei',
    '/used-cars-under-25000-pei',
    '/guides',
    '/resources',
  ];
  const guideHubUpdated = new Date(`${guides.map((guide) => guide.updated).sort().at(-1)}T12:00:00Z`);
  const vehicles = await getVehicles();
  const vehicleEntries = await Promise.all(vehicles.map(async (vehicle) => ({
    url: `${base}/vehicles/${slugFor(vehicle)}`,
    images: await getVehicleGallery(vehicle),
    ...(vehicle.updatedAt && !Number.isNaN(Date.parse(vehicle.updatedAt)) ? { lastModified: new Date(vehicle.updatedAt) } : {}),
    changeFrequency: 'daily' as const,
    priority: 0.6,
  })));
  return [
    ...paths.map((path) => ({
      url: base + path,
      ...(path === '/guides' ? { lastModified: guideHubUpdated } : {}),
      changeFrequency: path === '/guides' ? 'monthly' as const : 'weekly' as const,
      priority: path === '/' ? 1 : path === '/used' ? 0.9 : 0.7,
    })),
    ...guides.map((guide) => ({
      url: `${base}/guides/${guide.slug}`,
      lastModified: new Date(`${guide.updated}T12:00:00Z`),
      changeFrequency: 'monthly' as const,
      priority: 0.6,
    })),
    ...buyerResources.map(resource => ({ url: `${base}/resources/${resource.slug}`, lastModified: new Date(`${resource.updated}T12:00:00Z`), changeFrequency: 'monthly' as const, priority: 0.6 })),
    ...vehicleEntries,
  ];
}
