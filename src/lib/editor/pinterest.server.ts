import { isPinItShortLink, pinterestImageCandidates, pinterestPinId } from "./pinterest";

/** Pinterest serves its pages to browsers; a plain server fetch gets a wall. */
const BROWSER_UA =
  "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0 Safari/537.36";

export interface PinterestFallback {
  /** Ordered addresses to try; the first one that downloads wins. */
  urls: string[];
  kind: "image" | "video";
  caption: string;
  filename: string;
}

interface OEmbedData {
  title?: string;
  description?: string;
  thumbnail_url?: string;
}

/** Follows a pin.it short link to the pinterest.com/pin/<id> address behind it. */
export async function resolvePinterestPinUrl(url: string): Promise<string> {
  if (!isPinItShortLink(url)) return url;
  const res = await fetch(url, {
    headers: { "User-Agent": BROWSER_UA },
    redirect: "follow",
    signal: AbortSignal.timeout(20_000),
  });
  const finalUrl = res.url || url;
  // The redirect lands on /pin/<id>/sent/... which still carries the id.
  return pinterestPinId(finalUrl) ? finalUrl : url;
}

/**
 * Public oEmbed metadata for one pin. Used when the download provider cannot
 * fetch the pin itself (image pins and carousels).
 */
export async function fetchPinterestFallback(url: string): Promise<PinterestFallback> {
  const resolved = await resolvePinterestPinUrl(url);
  const pinId = pinterestPinId(resolved) ?? pinterestPinId(url);
  if (!pinId) throw new Error("Esse link do Pinterest não aponta para um pin");

  const canonical = `https://www.pinterest.com/pin/${pinId}/`;
  const res = await fetch(`https://www.pinterest.com/oembed.json?url=${encodeURIComponent(canonical)}`, {
    headers: { "User-Agent": BROWSER_UA, Accept: "application/json" },
    signal: AbortSignal.timeout(20_000),
  });
  if (!res.ok) throw new Error(`Pinterest não respondeu (${res.status})`);
  const data = (await res.json().catch(() => null)) as OEmbedData | null;
  const thumbnail = data?.thumbnail_url?.trim();
  if (!thumbnail) throw new Error("O Pinterest não devolveu a mídia deste pin");

  return {
    urls: pinterestImageCandidates(thumbnail),
    kind: "image",
    caption: (data?.description ?? data?.title ?? "").trim(),
    filename: `pinterest_${pinId}`,
  };
}
