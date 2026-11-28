function toLinearChannel(channel: number): number {
  const srgb = channel / 255;
  return srgb <= 0.04045 ? srgb / 12.92 : ((srgb + 0.055) / 1.055) ** 2.4;
}

export function getContrastForeground(hexColor?: string | null): string {
  if (!hexColor) return '#ffffff';
  const match = /^#([0-9a-f]{3}|[0-9a-f]{6})$/i.exec(hexColor.trim());
  if (!match) return '#ffffff';
  const raw = match[1];
  const full = raw.length === 3
    ? raw.split('').map(ch => ch + ch).join('')
    : raw;
  const r = Number.parseInt(full.slice(0, 2), 16);
  const g = Number.parseInt(full.slice(2, 4), 16);
  const b = Number.parseInt(full.slice(4, 6), 16);
  const luminance = 0.2126 * toLinearChannel(r) + 0.7152 * toLinearChannel(g) + 0.0722 * toLinearChannel(b);
  return luminance <= 0.29 ? '#ffffff' : '#323b4a';
}
