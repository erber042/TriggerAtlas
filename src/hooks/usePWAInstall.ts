import { useCallback, useEffect, useState } from 'react';

export interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed'; platform: string }>;
}

export type DiagnosticStatus = 'ok' | 'warn' | 'fail';

export interface PWADiagnosticState {
  checked: boolean;
  checking: boolean;
  protocol: { status: DiagnosticStatus; detail: string };
  topWindow: { status: DiagnosticStatus };
  manifest: { status: DiagnosticStatus; detail?: string };
  serviceWorker: { status: DiagnosticStatus; detail?: string };
  nativePrompt: { status: DiagnosticStatus };
}

const SS_BANNER_DISMISSED = 'triggeratlas_pwa_banner_dismissed_v1';

// Capture early beforeinstallprompt events even before React mounts
let earlyDeferredPrompt: BeforeInstallPromptEvent | null = null;
if (typeof window !== 'undefined') {
  window.addEventListener('beforeinstallprompt', (e: Event) => {
    e.preventDefault();
    earlyDeferredPrompt = e as BeforeInstallPromptEvent;
  });
}

function detectStandalone(): boolean {
  if (typeof window === 'undefined') return false;
  return (
    window.matchMedia?.('(display-mode: standalone)').matches ||
    window.matchMedia?.('(display-mode: fullscreen)').matches ||
    (window.navigator as unknown as { standalone?: boolean }).standalone === true
  );
}

function detectIOS(): boolean {
  if (typeof window === 'undefined') return false;
  const ua = window.navigator.userAgent.toLowerCase();
  const isClassicIOS = /iphone|ipad|ipod/.test(ua);
  const isIPadOSDesktop =
    navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1;
  return isClassicIOS || isIPadOSDesktop;
}

function detectAndroid(): boolean {
  if (typeof window === 'undefined') return false;
  return /android/i.test(window.navigator.userAgent);
}

function detectInIframe(): boolean {
  if (typeof window === 'undefined') return false;
  try {
    return window.self !== window.top;
  } catch {
    return true;
  }
}

function detectLocalFile(): boolean {
  if (typeof window === 'undefined') return false;
  const proto = window.location.protocol;
  return (
    proto === 'file:' ||
    proto === 'content:' ||
    proto === 'blob:' ||
    proto === 'data:'
  );
}

function readSourceWebUrl(): string | null {
  if (typeof document === 'undefined') return null;
  const meta = document.querySelector<HTMLMetaElement>(
    'meta[name="triggeratlas-web-url"]',
  );
  const content = meta?.content?.trim();
  if (content && content.startsWith('https://')) {
    return content;
  }
  return null;
}

export function usePWAInstall() {
  const [deferredPrompt, setDeferredPrompt] =
    useState<BeforeInstallPromptEvent | null>(() => earlyDeferredPrompt);
  const [isInstalled, setIsInstalled] = useState<boolean>(() =>
    detectStandalone(),
  );
  const [isIOS] = useState<boolean>(() => detectIOS());
  const [isAndroid] = useState<boolean>(() => detectAndroid());
  const [isInIframe] = useState<boolean>(() => detectInIframe());
  const [isLocalFile] = useState<boolean>(() => detectLocalFile());
  const [sourceWebUrl] = useState<string | null>(() => readSourceWebUrl());
  const [bannerDismissed, setBannerDismissed] = useState<boolean>(() => {
    try {
      return sessionStorage.getItem(SS_BANNER_DISMISSED) === '1';
    } catch {
      return false;
    }
  });

  useEffect(() => {
    setIsInstalled(detectStandalone());

    const mqStandalone = window.matchMedia?.('(display-mode: standalone)');
    const handleDisplayModeChange = (e: MediaQueryListEvent) => {
      if (e.matches) {
        setIsInstalled(true);
        setDeferredPrompt(null);
      }
    };
    mqStandalone?.addEventListener?.('change', handleDisplayModeChange);

    const handleBeforeInstallPrompt = (e: Event) => {
      e.preventDefault();
      const promptEvent = e as BeforeInstallPromptEvent;
      earlyDeferredPrompt = promptEvent;
      setDeferredPrompt(promptEvent);
    };

    const handleAppInstalled = () => {
      earlyDeferredPrompt = null;
      setIsInstalled(true);
      setDeferredPrompt(null);
    };

    window.addEventListener('beforeinstallprompt', handleBeforeInstallPrompt);
    window.addEventListener('appinstalled', handleAppInstalled);

    return () => {
      mqStandalone?.removeEventListener?.('change', handleDisplayModeChange);
      window.removeEventListener(
        'beforeinstallprompt',
        handleBeforeInstallPrompt,
      );
      window.removeEventListener('appinstalled', handleAppInstalled);
    };
  }, []);

  const dismissBanner = useCallback(() => {
    setBannerDismissed(true);
    try {
      sessionStorage.setItem(SS_BANNER_DISMISSED, '1');
    } catch {
      // Ignore storage access restrictions
    }
  }, []);

  const install = useCallback(async () => {
    if (!deferredPrompt) return false;
    await deferredPrompt.prompt();
    const { outcome } = await deferredPrompt.userChoice;
    if (outcome === 'accepted') {
      earlyDeferredPrompt = null;
      setIsInstalled(true);
      setDeferredPrompt(null);
      return true;
    }
    return false;
  }, [deferredPrompt]);

  const runDiagnostics = useCallback(async (): Promise<PWADiagnosticState> => {
    const proto =
      typeof window !== 'undefined' ? window.location.protocol : 'unknown:';
    const host =
      typeof window !== 'undefined' ? window.location.hostname : '';
    const isSecureHttp =
      proto === 'https:' ||
      (proto === 'http:' && (host === 'localhost' || host === '127.0.0.1'));

    const protocolCheck: PWADiagnosticState['protocol'] = isLocalFile
      ? { status: 'fail', detail: proto }
      : isSecureHttp
        ? { status: 'ok', detail: proto.replace(':', '').toUpperCase() }
        : { status: 'fail', detail: proto };

    const topWindowCheck: PWADiagnosticState['topWindow'] = {
      status: isInIframe ? 'fail' : 'ok',
    };

    let manifestCheck: PWADiagnosticState['manifest'] = {
      status: 'fail',
    };
    let swCheck: PWADiagnosticState['serviceWorker'] = {
      status: 'fail',
    };

    if (!isLocalFile && isSecureHttp) {
      // 1. Live manifest fetch check (with credentials)
      const manifestLink = document.querySelector<HTMLLinkElement>(
        'link[rel="manifest"]',
      );
      const manifestHref = manifestLink?.getAttribute('href');
      if (!manifestHref) {
        manifestCheck = { status: 'fail', detail: 'no <link rel="manifest">' };
      } else {
        try {
          const res = await fetch(manifestHref, {
            credentials: 'include',
            cache: 'no-store',
          });
          if (!res.ok) {
            manifestCheck = { status: 'fail', detail: `HTTP ${res.status}` };
          } else {
            const ct = res.headers.get('content-type') || '';
            const json = (await res.json()) as {
              name?: string;
              icons?: { sizes?: string }[];
            };
            const iconCount = Array.isArray(json.icons) ? json.icons.length : 0;
            if (json.name && iconCount >= 2) {
              manifestCheck = {
                status: 'ok',
                detail: `${iconCount} Icons`,
              };
            } else {
              manifestCheck = {
                status: 'warn',
                detail: ct || 'incomplete manifest',
              };
            }
          }
        } catch {
          manifestCheck = { status: 'fail', detail: 'JSON/CORS' };
        }
      }

      // 2. Service Worker registration check
      if ('serviceWorker' in navigator) {
        try {
          const reg = await navigator.serviceWorker.getRegistration();
          if (reg?.active) {
            swCheck = { status: 'ok', detail: 'active' };
          } else if (reg?.installing || reg?.waiting) {
            swCheck = { status: 'warn', detail: 'initializing' };
          } else {
            swCheck = { status: 'warn', detail: 'not registered' };
          }
        } catch {
          swCheck = { status: 'fail', detail: 'blocked' };
        }
      } else {
        swCheck = { status: 'fail', detail: 'unsupported' };
      }
    } else if (isLocalFile) {
      manifestCheck = { status: 'fail', detail: proto };
      swCheck = { status: 'fail', detail: proto };
    }

    const nativePromptCheck: PWADiagnosticState['nativePrompt'] =
      deferredPrompt
        ? { status: 'ok' }
        : isLocalFile || isInIframe
          ? { status: 'fail' }
          : { status: 'warn' };

    return {
      checked: true,
      checking: false,
      protocol: protocolCheck,
      topWindow: topWindowCheck,
      manifest: manifestCheck,
      serviceWorker: swCheck,
      nativePrompt: nativePromptCheck,
    };
  }, [deferredPrompt, isInIframe, isLocalFile]);

  return {
    isInstallable: Boolean(deferredPrompt),
    isInstalled,
    isIOS,
    isAndroid,
    isInIframe,
    isLocalFile,
    sourceWebUrl,
    bannerDismissed,
    dismissBanner,
    install,
    runDiagnostics,
  };
}
