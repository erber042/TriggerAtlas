import type { Locale } from '../i18n/types';
import { UI_STRINGS } from '../i18n/ui';

function escapeHtmlAttr(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

export function isValidStandaloneHtml(html: string): boolean {
  if (html.length <= 1_000_000) return false;
  if (!/^<!doctype\s+html/i.test(html.trimStart())) return false;

  const firstScriptIdx = html.search(/<script\b/i);
  const lastScriptCloseIdx = html.toLowerCase().lastIndexOf('</script>');
  if (firstScriptIdx <= 0 || lastScriptCloseIdx <= firstScriptIdx) {
    return false;
  }

  const firstScriptTagEnd = html.indexOf('>', firstScriptIdx);
  if (firstScriptTagEnd <= firstScriptIdx) return false;

  const headPrefix = html.slice(0, firstScriptIdx);
  const firstScriptOpenTag = html.slice(firstScriptIdx, firstScriptTagEnd + 1);
  const afterLastScript = html.slice(lastScriptCloseIdx + '</script>'.length);

  const hasAppTitle = headPrefix.includes('TriggerAtlas');
  const hasClosingBody = /<\/body>/i.test(afterLastScript);
  const hasExternalScriptTag =
    /\bsrc\s*=/i.test(firstScriptOpenTag) ||
    /<script\b[^>]*\bsrc\s*=/i.test(`${headPrefix}\n${afterLastScript}`);

  return hasAppTitle && hasClosingBody && !hasExternalScriptTag;
}

function resolveCurrentHttpsAppUrl(): string {
  if (typeof window === 'undefined' || window.location.protocol !== 'https:') {
    return '';
  }
  const { origin, pathname } = window.location;
  const cleanPath = pathname.endsWith('/index.html')
    ? pathname.slice(0, -'index.html'.length)
    : pathname.endsWith('/')
      ? pathname
      : `${pathname}/`;
  return `${origin}${cleanPath}`;
}

/**
 * Safely inserts the originating HTTPS URL meta tag strictly within the <head>
 * prefix BEFORE the first <script> tag so inline JS bundles are never touched.
 */
export function injectSourceWebUrlMeta(
  html: string,
  originOverride?: string,
): string {
  const candidate = originOverride ?? resolveCurrentHttpsAppUrl();

  if (!candidate.startsWith('https://')) {
    return html;
  }

  const scriptIdx = html.search(/<script\b/i);
  const headPrefix =
    scriptIdx > 0 ? html.slice(0, scriptIdx) : html.slice(0, 4000);
  const tail = scriptIdx > 0 ? html.slice(scriptIdx) : html.slice(4000);

  const metaName = 'triggeratlas-web-url';
  const metaTag = `<meta name="${metaName}" content="${escapeHtmlAttr(candidate)}" />`;
  const existingPattern = new RegExp(
    `<meta\\s+name="${metaName}"[^>]*>`,
    'i',
  );

  if (existingPattern.test(headPrefix)) {
    return headPrefix.replace(existingPattern, metaTag) + tail;
  }
  if (/<meta\s+charset=[^>]*>/i.test(headPrefix)) {
    return (
      headPrefix.replace(
        /<meta\s+charset=[^>]*>/i,
        (match) => `${match}\n    ${metaTag}`,
      ) + tail
    );
  }
  if (/<head\b[^>]*>/i.test(headPrefix)) {
    return (
      headPrefix.replace(
        /<head\b[^>]*>/i,
        (match) => `${match}\n    ${metaTag}`,
      ) + tail
    );
  }
  return html;
}

/**
 * Downloads a 100% self-contained, offline-ready TriggerAtlas-3D-Offline.html file
 * with both Dan Ulrich CC0 realistic anatomy models (male & female) embedded directly inside.
 */
export async function downloadStandaloneOfflineHtml(
  locale: Locale = 'de',
): Promise<{
  ok: boolean;
  message: string;
}> {
  const msg = UI_STRINGS[locale].offlineExport;
  const filename = 'TriggerAtlas-3D-Offline.html';

  // Use pure 'text/html' MIME type (NO ';charset=utf-8'!) so Android Chrome's
  // MimeTypeMap maps the downloaded file cleanly to .html rather than text/plain,
  // and download from an in-memory Blob URL so Android Chrome never makes a
  // cookieless external download request that triggers auth-proxy cookie blocks.
  const triggerHtmlBlobDownload = (html: string): number => {
    const blob = new Blob([html], { type: 'text/html' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    window.setTimeout(() => URL.revokeObjectURL(url), 60_000);
    return blob.size;
  };

  const proto = window.location.protocol;
  const isHttpOrigin = proto === 'https:' || proto === 'http:';

  // 1. Primary path: fetch the prebuilt standalone HTML within the authenticated
  // page context (credentials: 'include') and download via local in-memory Blob.
  if (isHttpOrigin) {
    try {
      const res = await fetch('/api/download-standalone', {
        credentials: 'include',
        cache: 'no-store',
      });
      if (res.ok) {
        const rawHtml = await res.text();
        if (isValidStandaloneHtml(rawHtml)) {
          const stampedHtml = injectSourceWebUrlMeta(rawHtml);
          const bytes = triggerHtmlBlobDownload(stampedHtml);
          const mb = (bytes / (1024 * 1024)).toFixed(1);
          return {
            ok: true,
            message: msg.downloadedOk(mb),
          };
        }
      }
    } catch {
      // Fall through to static/standalone export paths below
    }
  }

  // 2. Static HTTPS single-file host path (when /api/download-standalone is absent):
  // fetch the pristine HTML from the current URL inside the active session.
  if (isHttpOrigin) {
    try {
      const pageRes = await fetch(window.location.href, {
        credentials: 'include',
        cache: 'no-store',
      });
      if (pageRes.ok) {
        const rawHtml = await pageRes.text();
        if (isValidStandaloneHtml(rawHtml)) {
          const stampedHtml = injectSourceWebUrlMeta(rawHtml);
          const bytes = triggerHtmlBlobDownload(stampedHtml);
          const mb = (bytes / (1024 * 1024)).toFixed(1);
          return {
            ok: true,
            message: msg.downloadedOk(mb),
          };
        }
      }
    } catch {
      // Fall through to local DOM clone fallback below
    }
  }

  // 3. Offline / local standalone fallback: serialize the embedded single-file document
  const scripts = Array.from(document.querySelectorAll('script'));
  const hasExternalDevEntry = scripts.some((s) =>
    (s.getAttribute('src') || '').includes('/src/main.tsx'),
  );
  const inlineScriptChars = scripts.reduce(
    (sum, s) => sum + (s.textContent?.length || 0),
    0,
  );
  const isAlreadyStandalone =
    proto === 'file:' ||
    proto === 'content:' ||
    (!hasExternalDevEntry && inlineScriptChars > 1_000_000);

  if (isAlreadyStandalone) {
    try {
      const clone = document.documentElement.cloneNode(true) as HTMLElement;
      const rootEl = clone.querySelector('#root');
      if (rootEl) rootEl.innerHTML = '';
      const rawHtml = `<!doctype html>\n${clone.outerHTML}`;
      const stampedHtml = injectSourceWebUrlMeta(rawHtml);
      const bytes = triggerHtmlBlobDownload(stampedHtml);
      const mb = (bytes / (1024 * 1024)).toFixed(1);
      return {
        ok: true,
        message: msg.savedOk(mb),
      };
    } catch {
      return {
        ok: false,
        message: msg.saveFailed,
      };
    }
  }

  return {
    ok: false,
    message: msg.preparing,
  };
}
