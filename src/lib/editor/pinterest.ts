/** Pure Pinterest link helpers: no network, safe for browser and server. */

/** Numeric pin id from a pinterest.com/pin/<id> link on any country site. */
export function pinterestPinId(url: string): string | null {
  const match = url.match(/pinterest\.[a-z.]+\/pin\/(\d{6,})/i);
  return match ? match[1] : null;
}

/** pin.it short links carry no id and must be followed before use. */
export function isPinItShortLink(url: string): boolean {
  return /^https?:\/\/pin\.it\/[A-Za-z0-9]+/i.test(url.trim());
}

/**
 * Pinterest previews share one path across sizes, so the hash found in a
 * thumbnail address also points at the full-size original.
 */
export function pinterestImageCandidates(thumbnailUrl: string): string[] {
  const trimmed = thumbnailUrl.trim();
  const match = trimmed.match(/i\.pinimg\.com\/[^/]+\/(.+)$/i);
  if (!match) return [trimmed];
  const path = match[1];
  return unique([
    `https://i.pinimg.com/originals/${path}`,
    `https://i.pinimg.com/1200x/${path}`,
    `https://i.pinimg.com/736x/${path}`,
    `https://i.pinimg.com/564x/${path}`,
    trimmed,
  ]);
}

function unique(values: string[]): string[] {
  return Array.from(new Set(values.filter(Boolean)));
}
