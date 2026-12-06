import { getStore } from '@netlify/blobs';
import { summarizeObservations, type InventoryObservation } from '../../lib/inventory-observations';

export default async () => {
  const store = getStore({ name: 'inventory-observations-v1', consistency: 'strong' });
  const { blobs } = await store.list({ prefix: 'snapshots/' });
  const cutoff = new Date(Date.now() - 90 * 86400000).toISOString().slice(0, 10);
  const keys = blobs.filter(blob => blob.key.slice(10, 20) >= cutoff).map(blob => blob.key);
  const observations = await Promise.all(keys.map(key => store.get(key, { type: 'json' }) as Promise<InventoryObservation | null>));
  // Public inventory metadata only: no shoppers, lead data or arbitrary blob keys.
  return Response.json(summarizeObservations(observations.filter((item): item is InventoryObservation => Boolean(item))), { headers: { 'Cache-Control': 'public, max-age=60', 'Netlify-CDN-Cache-Control': 'public, max-age=300', 'X-Robots-Tag': 'noindex' } });
};
