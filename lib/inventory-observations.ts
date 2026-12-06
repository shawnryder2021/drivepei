import { parse } from 'csv-parse/sync';

export type InventoryObservation = { at: string; vehicles: { vin: string; price: number }[] };
export type InventoryHistory = { startedAt: string; latestAt: string; vehicles: Record<string, { firstSeen: string; baseline: boolean; price: number; reduction?: { from: number; to: number; at: string } }> };

export function observationFromCsv(csv: string, today: string): InventoryObservation {
  const rows = parse(csv, { columns: true, skip_empty_lines: true, bom: true }) as Record<string, string>[];
  if (!rows.length) throw new Error('Empty observation; no history saved');
  const dates = rows.map(row => (row['Pulled At'] || row['Last Synced'] || '').trim().replace(/,\s*/, 'T').replace(' ', 'T').replace(/T(\d):/, 'T0$1:'));
  const at = dates[0];
  if (!at.startsWith(today) || !/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}(?::\d{2})?$/.test(at) || dates.some(date => date !== at)) throw new Error('Feed must be complete, consistently dated and current');
  const vehicles = rows.filter(row => /^(in stock|active)$/i.test(row.Status?.trim() || '')).map(row => ({ vin: row.VIN?.trim().toUpperCase(), price: Number((row.Price || '').replace(/[^\d.]/g, '')) }));
  if (vehicles.some(v => !/^[A-HJ-NPR-Z0-9]{17}$/.test(v.vin)) || new Set(vehicles.map(v => v.vin)).size !== vehicles.length) throw new Error('Invalid or duplicate VIN; no history saved');
  const priced = vehicles.filter(v => Number.isFinite(v.price) && v.price > 0);
  if (!priced.length) throw new Error('No priced stock; no history saved');
  return { at, vehicles: priced };
}

export function summarizeObservations(observations: InventoryObservation[]): InventoryHistory {
  const ordered = [...observations].sort((a, b) => a.at.localeCompare(b.at));
  const result: InventoryHistory = { startedAt: ordered[0]?.at || '', latestAt: ordered.at(-1)?.at || '', vehicles: {} };
  ordered.forEach((snapshot, index) => snapshot.vehicles.forEach(({ vin, price }) => {
    const previous = result.vehicles[vin];
    if (!previous) result.vehicles[vin] = { firstSeen: snapshot.at, baseline: index === 0, price };
    else if (price !== previous.price) {
      previous.reduction = price < previous.price ? { from: previous.price, to: price, at: snapshot.at } : undefined;
      previous.price = price;
    }
  }));
  return result;
}

export function recentObservation(at: string, today: string, days: number) {
  const age = (Date.parse(today.slice(0, 10)) - Date.parse(at.slice(0, 10))) / 86400000;
  return age >= 0 && age < days;
}

export function vehicleChange(history: InventoryHistory, vin: string, price: number, today: string) {
  const item = history.vehicles[vin];
  if (!item || !recentObservation(history.latestAt, today, 2)) return {};
  return {
    arrival: !item.baseline && recentObservation(item.firstSeen, today, 14) ? item.firstSeen : undefined,
    reduction: item.reduction?.to === price && recentObservation(item.reduction.at, today, 30) ? item.reduction : undefined,
  };
}
