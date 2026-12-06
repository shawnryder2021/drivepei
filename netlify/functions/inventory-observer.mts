import { getStore } from '@netlify/blobs';
import type { Config } from '@netlify/functions';
import { FEED_URL } from '../../lib/inventory-feed-source';
import { observationFromCsv } from '../../lib/inventory-observations';

export default async () => {
  const response = await fetch(FEED_URL, { signal: AbortSignal.timeout(12000), cache: 'no-store' });
  if (!response.ok) throw new Error(`Feed HTTP ${response.status}`);
  const today = new Intl.DateTimeFormat('en-CA', { timeZone: 'America/Halifax' }).format(new Date());
  const observation = observationFromCsv(await response.text(), today);
  const store = getStore({ name: 'inventory-observations-v1', consistency: 'strong' });
  const result = await store.setJSON(`snapshots/${observation.at}.json`, observation, { onlyIfNew: true });
  console.log(JSON.stringify({ snapshot: observation.at, pricedVehicles: observation.vehicles.length, recorded: result.modified }));
};

// Every hour at :30 UTC (also :30 Atlantic, across DST), after the source's
// roughly 9 a.m. refresh. Same-timestamp observations are immutable/idempotent.
export const config: Config = { schedule: '30 * * * *' };
