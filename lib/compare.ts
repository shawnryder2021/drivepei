export const COMPARE_KEY = 'drivepei.compare.v1';
export const COMPARE_EVENT = 'drivepei:compare-change';
export const MAX_COMPARE = 3;

export function parseSharedVins(value: string): string[] {
  return [...new Set(value.slice(0, 500).toUpperCase().split(',').map(vin => vin.trim()).filter(vin => /^[A-HJ-NPR-Z0-9]{17}$/.test(vin)))].slice(0, MAX_COMPARE);
}

export function sharedComparePath(vins: string[]) {
  const valid = parseSharedVins(vins.join(','));
  return valid.length ? `/compare?vins=${valid.join(',')}` : '/compare';
}

export function readCompared(): string[] {
  try {
    const value = JSON.parse(localStorage.getItem(COMPARE_KEY) || '[]');
    return Array.isArray(value)
      ? value.filter((vin): vin is string => typeof vin === 'string' && /^[A-HJ-NPR-Z0-9]{17}$/.test(vin)).slice(0, MAX_COMPARE)
      : [];
  } catch {
    return [];
  }
}

export function writeCompared(vins: string[]) {
  try { localStorage.setItem(COMPARE_KEY, JSON.stringify(parseSharedVins(vins.join(',')))); } catch { return false; }
  window.dispatchEvent(new Event(COMPARE_EVENT));
  return true;
}
