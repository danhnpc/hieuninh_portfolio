/** Media helpers. Originals are served from the V1 media folder (Vite publicDir); small WebP derivatives are bundled. */
// BASE_URL is '/vite/' (see vite.config.ts), so media resolves under the same mount point.
export const mediaUrl = (rel: string) => import.meta.env.BASE_URL + rel.split('/').map(encodeURIComponent).join('/');

const THUMBS = import.meta.glob('../assets/thumbs/*.webp', { eager: true, query: '?url', import: 'default' }) as Record<string, string>;

/** Derivative lookup, e.g. thumb('card-afk-forever'), thumb('afk-t-01'). Throws loudly in dev if a key is missing. */
export function thumb(key: string): string {
  const url = THUMBS[`../assets/thumbs/${key}.webp`];
  if (!url) throw new Error(`Missing derivative: ${key}`);
  return url;
}

export const pad = (n: number, len = 2) => String(n).padStart(len, '0');
