import maleGlbInline from '../assets/models/male-anatomy.glb?inline';
import femaleGlbInline from '../assets/models/female-anatomy.glb?inline';
import type { BodyGender } from '../data/triggerPoints';

const EMBEDDED_MODEL_SOURCES: Record<BodyGender, string> = {
  male: maleGlbInline,
  female: femaleGlbInline,
};

/**
 * Converts a base64 data URI directly into an ArrayBuffer without relying on fetch(),
 * guaranteeing 100% offline compatibility even when opened from local file:// URLs
 * on desktop and mobile browsers.
 */
function dataUriToArrayBuffer(dataUri: string): ArrayBuffer {
  const commaIdx = dataUri.indexOf(',');
  const base64 = commaIdx >= 0 ? dataUri.slice(commaIdx + 1) : dataUri;
  const binaryStr = atob(base64);
  const len = binaryStr.length;
  const bytes = new Uint8Array(len);
  for (let i = 0; i < len; i++) {
    bytes[i] = binaryStr.charCodeAt(i);
  }
  return bytes.buffer;
}

/**
 * Loads the embedded GLB binary for the requested gender directly into an ArrayBuffer.
 * In production single-file offline HTML builds, the asset is inlined as a base64 data URI
 * and decoded purely in memory (zero network requests). In Vite dev mode, it falls back to
 * fetching the local dev server asset URL.
 */
export async function loadEmbeddedAnatomyBuffer(
  gender: BodyGender,
): Promise<ArrayBuffer> {
  const src = EMBEDDED_MODEL_SOURCES[gender];
  if (src.startsWith('data:')) {
    return dataUriToArrayBuffer(src);
  }
  const response = await fetch(src);
  if (!response.ok) {
    throw new Error(`Lokales 3D-Modell konnte nicht geladen werden (${response.status})`);
  }
  return response.arrayBuffer();
}
