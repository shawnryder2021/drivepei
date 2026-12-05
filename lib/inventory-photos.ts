// The source CDN uses cb for its default image and cba/s8/mb for sized variants.
// Keep the vehicle identity and cache token intact when selecting a reviewed angle.
export function photoAtAngle(raw: string, angle: number) {
  try {
    const url = new URL(raw);
    const parts = url.pathname.split('/');
    if (
      url.protocol !== 'https:' ||
      url.hostname !== 'imagescdn.d2cmedia.ca' ||
      !/^(cba|cb|s8|mb)[a-z0-9]+$/i.test(parts[1] || '') ||
      !/^\d+$/.test(parts[2] || '') ||
      !/^\d+$/.test(parts[3] || '') ||
      !/^\d+$/.test(parts[4] || '') ||
      !parts[5] ||
      !Number.isInteger(angle) || angle < 1
    ) return '';
    parts[1] = parts[1].replace(/^(cba|cb|s8|mb)/i, 'cba');
    parts[4] = String(angle);
    url.pathname = parts.join('/');
    url.search = '';
    return url.toString();
  } catch {
    return '';
  }
}
