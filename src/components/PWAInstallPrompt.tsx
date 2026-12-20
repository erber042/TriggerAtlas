import { useCallback, useEffect, useState } from 'react';
import {
  AlertTriangle,
  Check,
  CheckCircle2,
  Copy,
  Download,
  RefreshCw,
  Share,
  Smartphone,
  WifiOff,
  X,
  XCircle,
} from 'lucide-react';
import { useLocale } from '../i18n/LocaleContext';
import { useOnlineStatus } from '../hooks/useOnlineStatus';
import type {
  DiagnosticStatus,
  PWADiagnosticState,
} from '../hooks/usePWAInstall';

export interface PWAInstallUiProps {
  isInstallable: boolean;
  isInstalled: boolean;
  isIOS: boolean;
  isAndroid: boolean;
  isInIframe: boolean;
  isLocalFile: boolean;
  sourceWebUrl: string | null;
  onTriggerInstall: () => void;
}

/**
 * Compact Header Install Button (Desktop labeled + Mobile icon-only).
 * Automatically hides ONLY when already running in standalone installed mode.
 * Stays accessible on local offline HTML files so tapping it explains how to install via HTTPS.
 */
export function PWAInstallButton({
  isInstallable,
  isInstalled,
  compact = false,
  onTriggerInstall,
}: Pick<
  PWAInstallUiProps,
  'isInstallable' | 'isInstalled' | 'onTriggerInstall'
> & {
  compact?: boolean;
}) {
  const { ui } = useLocale();

  if (isInstalled) {
    return null;
  }

  if (compact) {
    return (
      <button
        type="button"
        onClick={onTriggerInstall}
        aria-label={ui.pwa.installAria}
        title={ui.pwa.installBtn}
        className={`inline-flex min-h-[34px] min-w-[34px] items-center justify-center rounded-lg border px-1.5 transition-colors active:scale-95 ${
          isInstallable
            ? 'ark-glow-orange border-[#FF7A1A]/75 bg-[#FF7A1A]/22 text-[#FFD0A3]'
            : 'border-[#FF7A1A]/50 bg-[#FF7A1A]/12 text-[#FFB06A] active:bg-[#FF7A1A]/25'
        }`}
      >
        <Smartphone className="h-4 w-4" />
      </button>
    );
  }

  return (
    <button
      type="button"
      onClick={onTriggerInstall}
      aria-label={ui.pwa.installAria}
      className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-semibold transition-all whitespace-nowrap shrink-0 ${
        isInstallable
          ? 'ark-glow-orange border-[#FF7A1A]/80 bg-[#FF7A1A] text-[#050A14] hover:bg-[#FF943D]'
          : 'border-[#FF7A1A]/55 bg-[#251813] text-[#FFD0A3] hover:border-[#FF7A1A] hover:text-white'
      }`}
    >
      <Smartphone className="h-3.5 w-3.5" />
      {ui.pwa.installBtn}
    </button>
  );
}

/**
 * Immediate Welcome Install Banner displayed when opening the app over HTTPS.
 * Automatically suppressed when already installed, dismissed, or opened as a local file.
 */
export function PWAInstallBanner({
  isInstallable,
  isInstalled,
  isLocalFile,
  dismissed,
  hideOnMobile = false,
  onTriggerInstall,
  onDismiss,
}: Pick<
  PWAInstallUiProps,
  'isInstallable' | 'isInstalled' | 'isLocalFile' | 'onTriggerInstall'
> & {
  dismissed: boolean;
  hideOnMobile?: boolean;
  onDismiss: () => void;
}) {
  const { ui } = useLocale();

  if (isInstalled || isLocalFile || dismissed) {
    return null;
  }

  return (
    <div
      role="region"
      aria-label={ui.pwa.bannerTitle}
      className={`ark-panel ark-brackets ark-led-top-orange fixed inset-x-3 bottom-[148px] z-30 rounded-2xl border-[#FF7A1A]/55 p-3 shadow-[0_12px_36px_rgba(0,0,0,0.75),0_0_24px_rgba(255,122,26,0.18)] lg:inset-x-auto lg:bottom-5 lg:left-5 lg:w-[356px] ${
        hideOnMobile ? 'hidden lg:block' : 'block'
      }`}
    >
      <div className="flex items-start gap-3">
        <img
          src="./pwa-192x192.png"
          alt="TriggerAtlas 3D"
          width={44}
          height={44}
          className="h-11 w-11 shrink-0 rounded-xl border border-[#38E8FF]/35 bg-[#050A14] object-cover shadow-[0_0_12px_rgba(56,232,255,0.22)]"
        />

        <div className="min-w-0 flex-1">
          <div className="flex items-start justify-between gap-2">
            <h3 className="font-display text-xs font-bold tracking-wide text-[#F0F7FF] uppercase">
              {ui.pwa.bannerTitle}
            </h3>
            <button
              type="button"
              onClick={onDismiss}
              aria-label={ui.pwa.dismissAria}
              className="-mt-1 -mr-1 rounded-md p-1 text-[#89A8C7] transition-colors hover:text-[#F0F7FF]"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          <p className="mt-0.5 text-[11px] leading-snug text-[#C2D8EE]">
            {isInstallable
              ? ui.pwa.bannerSubtitleNative
              : ui.pwa.bannerSubtitleGuide}
          </p>

          <div className="mt-2.5 flex items-center gap-2">
            <button
              type="button"
              onClick={onTriggerInstall}
              className="ark-glow-orange inline-flex min-h-[34px] items-center gap-1.5 rounded-lg bg-[#FF7A1A] px-3 py-1.5 text-xs font-semibold text-[#050A14] transition-colors hover:bg-[#FF943D] whitespace-nowrap"
            >
              <Download className="h-3.5 w-3.5" />
              {isInstallable ? ui.pwa.installNowBtn : ui.pwa.howToBtn}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

function StatusIcon({ status }: { status: DiagnosticStatus }) {
  if (status === 'ok') {
    return <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-[#34D399]" />;
  }
  if (status === 'warn') {
    return <AlertTriangle className="h-3.5 w-3.5 shrink-0 text-[#FFB06A]" />;
  }
  return <XCircle className="h-3.5 w-3.5 shrink-0 text-[#FF6B85]" />;
}

/**
 * Platform-Specific Home Screen Shortcut Guide & Live 5-Point PWA Diagnostic Modal.
 */
export function PWAInstallGuideModal({
  open,
  isInstallable,
  isIOS,
  isAndroid,
  isInIframe,
  isLocalFile,
  sourceWebUrl,
  onTriggerNativeInstall,
  onRunDiagnostics,
  onClose,
}: {
  open: boolean;
  isInstallable: boolean;
  isIOS: boolean;
  isAndroid: boolean;
  isInIframe: boolean;
  isLocalFile: boolean;
  sourceWebUrl: string | null;
  onTriggerNativeInstall: () => void;
  onRunDiagnostics: () => Promise<PWADiagnosticState>;
  onClose: () => void;
}) {
  const { ui } = useLocale();
  const [diag, setDiag] = useState<PWADiagnosticState | null>(null);
  const [checking, setChecking] = useState(false);
  const [copiedUrl, setCopiedUrl] = useState(false);

  const executeCheck = useCallback(async () => {
    setChecking(true);
    try {
      const result = await onRunDiagnostics();
      setDiag(result);
    } finally {
      setChecking(false);
    }
  }, [onRunDiagnostics]);

  useEffect(() => {
    if (!open) return;
    void executeCheck();
  }, [open, executeCheck]);

  const handleCopyWebUrl = async () => {
    if (!sourceWebUrl) return;
    try {
      await navigator.clipboard.writeText(sourceWebUrl);
      setCopiedUrl(true);
      window.setTimeout(() => setCopiedUrl(false), 2500);
    } catch {
      // Fallback for restricted Android WebView clipboard permissions
      const input = document.createElement('input');
      input.value = sourceWebUrl;
      document.body.appendChild(input);
      input.select();
      document.execCommand('copy');
      document.body.removeChild(input);
      setCopiedUrl(true);
      window.setTimeout(() => setCopiedUrl(false), 2500);
    }
  };

  if (!open) return null;

  const title = isLocalFile
    ? ui.pwa.localFileTitle
    : isIOS
      ? ui.pwa.guideTitleIOS
      : isAndroid
        ? ui.pwa.guideTitleAndroid
        : ui.pwa.guideTitleDesktop;

  const steps = isIOS
    ? ui.pwa.guideStepsIOS
    : isAndroid
      ? ui.pwa.guideStepsAndroid
      : ui.pwa.guideStepsDesktop;

  const diagnosticRows = diag
    ? [
        {
          key: 'protocol',
          status: diag.protocol.status,
          label: ui.pwa.diagProtocolLabel,
          value:
            diag.protocol.status === 'ok'
              ? `${ui.pwa.diagProtocolOk} (${diag.protocol.detail})`
              : isLocalFile
                ? `${ui.pwa.diagProtocolLocal} (${diag.protocol.detail})`
                : ui.pwa.diagProtocolInsecure,
        },
        {
          key: 'window',
          status: diag.topWindow.status,
          label: ui.pwa.diagWindowLabel,
          value:
            diag.topWindow.status === 'ok'
              ? ui.pwa.diagWindowOk
              : ui.pwa.diagWindowIframe,
        },
        {
          key: 'manifest',
          status: diag.manifest.status,
          label: ui.pwa.diagManifestLabel,
          value:
            diag.manifest.status === 'ok'
              ? `${ui.pwa.diagManifestOk}${diag.manifest.detail ? ` (${diag.manifest.detail})` : ''}`
              : `${ui.pwa.diagManifestFail}${diag.manifest.detail ? ` (${diag.manifest.detail})` : ''}`,
        },
        {
          key: 'sw',
          status: diag.serviceWorker.status,
          label: ui.pwa.diagSwLabel,
          value:
            diag.serviceWorker.status === 'ok'
              ? ui.pwa.diagSwOk
              : diag.serviceWorker.status === 'warn'
                ? ui.pwa.diagSwPending
                : ui.pwa.diagSwFail,
        },
        {
          key: 'prompt',
          status: diag.nativePrompt.status,
          label: ui.pwa.diagPromptLabel,
          value:
            diag.nativePrompt.status === 'ok'
              ? ui.pwa.diagPromptReady
              : diag.nativePrompt.status === 'warn'
                ? ui.pwa.diagPromptManual
                : ui.pwa.diagPromptBlocked,
        },
      ]
    : [];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={title}
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#02060D]/82 p-4"
    >
      <div className="ark-panel ark-brackets ark-led-top-orange max-h-[90vh] w-full max-w-md overflow-y-auto rounded-2xl border-[#FF7A1A]/50 p-5 shadow-[0_18px_48px_rgba(0,0,0,0.85)]">
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-3">
            {isLocalFile ? (
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#FF7A1A]/50 bg-[#251813] text-[#FF943D]">
                <Smartphone className="h-5 w-5" />
              </div>
            ) : (
              <img
                src="./pwa-192x192.png"
                alt="TriggerAtlas 3D"
                width={40}
                height={40}
                className="h-10 w-10 shrink-0 rounded-xl border border-[#38E8FF]/35 bg-[#050A14]"
              />
            )}
            <div>
              <h3 className="font-display text-sm font-bold text-[#F0F7FF]">
                {title}
              </h3>
              <p className="mt-0.5 text-[11px] text-[#38E8FF]">
                TriggerAtlas 3D
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={ui.panel.closeAria}
            className="rounded-md p-1 text-[#A9C2DB] hover:text-[#F0F7FF]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Local Offline-HTML Explanation */}
        {isLocalFile ? (
          <div className="mt-4 space-y-3">
            <div className="rounded-xl border border-[#FF4D6D]/45 bg-[#1C0E18]/90 p-3.5 text-xs leading-relaxed text-[#FFD7E0]">
              <p className="font-medium text-white">{ui.pwa.localFileDesc}</p>
              <p className="mt-2 text-[#E5C2CC]">{ui.pwa.localFileHint}</p>
            </div>

            {sourceWebUrl && (
              <div className="rounded-xl border border-[#38E8FF]/30 bg-[#050A14]/90 p-3">
                <p className="truncate font-mono text-[11px] text-[#8DF2FF]">
                  {sourceWebUrl}
                </p>
                <div className="mt-2 flex items-center gap-2">
                  <button
                    type="button"
                    onClick={handleCopyWebUrl}
                    className="inline-flex min-h-[34px] items-center gap-1.5 rounded-lg border border-[#38E8FF]/45 bg-[#0D1E36] px-3 py-1.5 text-xs font-semibold text-[#E8F8FF] transition-colors hover:border-[#38E8FF]"
                  >
                    {copiedUrl ? (
                      <Check className="h-3.5 w-3.5 text-[#34D399]" />
                    ) : (
                      <Copy className="h-3.5 w-3.5 text-[#38E8FF]" />
                    )}
                    {copiedUrl
                      ? ui.pwa.copiedWebUrlBtn
                      : ui.pwa.copyWebUrlBtn}
                  </button>
                </div>
              </div>
            )}
          </div>
        ) : (
          <>
            {isInstallable && (
              <button
                type="button"
                onClick={onTriggerNativeInstall}
                className="ark-glow-orange mt-4 flex w-full items-center justify-center gap-2 rounded-xl bg-[#FF7A1A] py-2.5 text-xs font-bold text-[#050A14] transition-colors hover:bg-[#FF943D]"
              >
                <Download className="h-4 w-4" />
                {ui.pwa.installNowBtn}
              </button>
            )}

            <ol className="mt-4 space-y-2 text-xs leading-relaxed text-[#E2EFFC]">
              {steps.map((step, index) => (
                <li
                  key={index}
                  className="flex items-start gap-2.5 rounded-lg border border-[#38E8FF]/18 bg-[#050A14]/80 px-3 py-2"
                >
                  <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-md bg-[#FF7A1A]/20 font-mono text-[11px] font-bold text-[#FF943D]">
                    {index + 1}
                  </span>
                  <span>{step}</span>
                </li>
              ))}
            </ol>

            {isIOS && (
              <div className="mt-3 flex items-center gap-2 rounded-lg border border-[#38E8FF]/25 bg-[#0D1E36]/75 px-3 py-2 text-[11px] text-[#8DF2FF]">
                <Share className="h-3.5 w-3.5 shrink-0" />
                <span>Safari → □↑ → Home-Bildschirm</span>
              </div>
            )}

            {isInIframe && (
              <p className="mt-3 rounded-lg border border-[#FF7A1A]/35 bg-[#251813]/85 px-3 py-2 text-[11px] leading-snug text-[#FFD0A3]">
                {ui.pwa.guideIframeHint}
              </p>
            )}
          </>
        )}

        {/* Live 5-Point Chrome PWA Diagnostic Check */}
        <div className="mt-4 rounded-xl border border-[#38E8FF]/22 bg-[#050A14]/90 p-3">
          <div className="flex items-center justify-between gap-2">
            <span className="font-mono text-[11px] font-semibold tracking-wide text-[#38E8FF] uppercase">
              {ui.pwa.diagHeading}
            </span>
            <button
              type="button"
              onClick={() => void executeCheck()}
              disabled={checking}
              aria-label={ui.pwa.diagRefreshAria}
              className="rounded-md p-1 text-[#89A8C7] transition-colors hover:text-[#38E8FF] disabled:opacity-50"
            >
              <RefreshCw
                className={`h-3.5 w-3.5 ${checking ? 'animate-spin' : ''}`}
              />
            </button>
          </div>

          {checking && !diag ? (
            <p className="mt-2 text-[11px] text-[#A9C2DB]">
              {ui.pwa.diagChecking}
            </p>
          ) : (
            <ul className="mt-2 space-y-1.5 text-[11px]">
              {diagnosticRows.map((row) => (
                <li
                  key={row.key}
                  className="flex items-center justify-between gap-2"
                >
                  <span className="inline-flex min-w-0 items-center gap-1.5 text-[#D5E6F7]">
                    <StatusIcon status={row.status} />
                    <span className="truncate">{row.label}</span>
                  </span>
                  <span
                    className={`shrink-0 font-mono text-[10px] ${
                      row.status === 'ok'
                        ? 'text-[#34D399]'
                        : row.status === 'warn'
                          ? 'text-[#FFB06A]'
                          : 'text-[#FF6B85]'
                    }`}
                  >
                    {row.value}
                  </span>
                </li>
              ))}
            </ul>
          )}
        </div>

        <button
          type="button"
          onClick={onClose}
          className="ark-glow-cyan mt-4 w-full rounded-lg bg-[#38E8FF] py-2.5 text-xs font-semibold text-[#04101D] transition-colors hover:bg-[#6DF0FF]"
        >
          {ui.pwa.gotItBtn}
        </button>
      </div>
    </div>
  );
}

/**
 * Non-intrusive Offline Status Pill displayed only when network connectivity is lost.
 */
export function OfflineIndicator() {
  const isOnline = useOnlineStatus();
  const { ui } = useLocale();

  if (isOnline) return null;

  return (
    <div
      role="status"
      className="ark-panel fixed top-[58px] left-1/2 z-50 inline-flex -translate-x-1/2 items-center gap-2 rounded-xl border-[#FF7A1A]/55 bg-[#1C120E]/95 px-3.5 py-1.5 text-[11px] font-medium text-[#FFD0A3] shadow-[0_6px_22px_rgba(0,0,0,0.65)] whitespace-nowrap lg:top-16"
    >
      <WifiOff className="h-3.5 w-3.5 shrink-0 text-[#FF943D]" />
      <span>{ui.pwa.offlineBanner}</span>
    </div>
  );
}
