import 'server-only';
import type { InventoryHistory } from './inventory-observations';

export async function getInventoryHistory(): Promise<InventoryHistory> {
  const empty = { startedAt: '', latestAt: '', vehicles: {} };
  if (process.env.NODE_ENV !== 'production' && !process.env.NETLIFY) return empty;
  const base = (process.env.URL || process.env.NEXT_PUBLIC_SITE_URL || 'https://drivepei.ca').replace(/\/$/, '');
  try {
    const response = await fetch(`${base}/.netlify/functions/inventory-history`, { next: { revalidate: 900 }, signal: AbortSignal.timeout(12000) });
    if (!response.ok) throw new Error(`History HTTP ${response.status}`);
    return await response.json();
  } catch (error) {
    console.error('Inventory observations unavailable', error);
    return empty;
  }
}
