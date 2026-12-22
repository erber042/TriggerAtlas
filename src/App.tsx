import { useCallback, useMemo, useState } from 'react';
import {
  Bookmark,
  ClipboardList,
  Compass,
  Download,
  Eye,
  EyeOff,
  Globe,
  Loader2,
  RotateCcw,
  Search,
} from 'lucide-react';
import {
  loadLocalBookmarks,
  loadLocalPainLogs,
  loadPreferredGender,
  saveLocalBookmarks,
  saveLocalPainLogs,
  savePreferredGender,
  type BookmarkRecord,
  type PainLogRecord,
} from './utils/localStore';
import { downloadStandaloneOfflineHtml } from './utils/offlineExport';
import {
  PAIN_REGIONS,
  TRIGGER_POINTS,
  getTriggerPointsForRegion,
  type BodyGender,
  type CameraPreset,
} from './data/triggerPoints';
import { LocaleProvider, useLocale } from './i18n/LocaleContext';
import { LOCALE_OPTIONS, type Locale } from './i18n/types';
import { localizeRegion, localizeTriggerPoint } from './i18n/localizeAnatomy';
import { AnatomyViewport } from './components/AnatomyViewport';
import { ViewportDock } from './components/ViewportDock';
import { SidePanel, type ActiveTab } from './components/SidePanel';
import {
  MobileBottomSheet,
  type SheetDetent,
} from './components/MobileBottomSheet';
import { ErrorBoundary } from './components/ErrorBoundary';
import { usePWAInstall } from './hooks/usePWAInstall';
import {
  OfflineIndicator,
  PWAInstallBanner,
  PWAInstallButton,
  PWAInstallGuideModal,
} from './components/PWAInstallPrompt';

function AppContent() {
  const { locale, ui, setLocale } = useLocale();
  const pwa = usePWAInstall();
  const [showInstallGuide, setShowInstallGuide] = useState(false);
  const [gender, setGender] = useState<BodyGender>(() => loadPreferredGender());
  const [showAllPoints, setShowAllPoints] = useState(false);
  const [selectedRegionId, setSelectedRegionId] = useState<string | null>(null);
  const [selectedPointId, setSelectedPointId] = useState<string | null>(null);
  const [selectedSide, setSelectedSide] = useState<'left' | 'right'>('left');
  const [activeTab, setActiveTab] = useState<ActiveTab>('atlas');
  const [mobileSheetDetent, setMobileSheetDetent] =
    useState<SheetDetent>('peek');
  const [cameraPresetRequest, setCameraPresetRequest] = useState<{
    preset: CameraPreset;
    nonce: number;
  } | null>(null);
  const [logTrigger] = useState(0);
  const [exportingHtml, setExportingHtml] = useState(false);
  const [exportFeedback, setExportFeedback] = useState<{
    ok: boolean;
    text: string;
  } | null>(null);

  const [bookmarks, setBookmarks] = useState<BookmarkRecord[]>(() =>
    loadLocalBookmarks(),
  );
  const [painLogs, setPainLogs] = useState<PainLogRecord[]>(() =>
    loadLocalPainLogs(),
  );

  const handleChangeGender = useCallback((nextGender: BodyGender) => {
    setGender(nextGender);
    savePreferredGender(nextGender);
  }, []);

  const handleSelectRegion = useCallback((regionId: string | null) => {
    setSelectedRegionId(regionId);
    setSelectedPointId(null);
    setActiveTab('atlas');
    setMobileSheetDetent(regionId ? 'half' : 'peek');
  }, []);

  const handleSelectPoint = useCallback(
    (pointId: string | null, side: 'left' | 'right' = 'left') => {
      setSelectedPointId(pointId);
      setSelectedSide(side);
      if (pointId) {
        setActiveTab('atlas');
        setMobileSheetDetent('half');
      }
    },
    [],
  );

  const handleChangeMobileTab = useCallback(
    (tab: ActiveTab) => {
      if (tab === 'atlas') {
        if (activeTab === 'atlas') {
          setMobileSheetDetent((prev) => (prev === 'peek' ? 'half' : 'peek'));
        } else {
          setActiveTab('atlas');
          setMobileSheetDetent(
            selectedPointId || selectedRegionId ? 'half' : 'peek',
          );
        }
        return;
      }
      setActiveTab(tab);
      setMobileSheetDetent('full');
    },
    [activeTab, selectedPointId, selectedRegionId],
  );

  const handleToggleBookmark = useCallback(
    (pointId: string, note = '') => {
      const exists = bookmarks.some((b) => b.pointId === pointId);
      const next = exists
        ? bookmarks.filter((b) => b.pointId !== pointId)
        : [{ pointId, note, createdAtMs: Date.now() }, ...bookmarks];
      setBookmarks(next);
      saveLocalBookmarks(next);
    },
    [bookmarks],
  );

  const handleUpdateBookmarkNote = useCallback(
    (pointId: string, note: string) => {
      const next = bookmarks.map((b) =>
        b.pointId === pointId ? { ...b, note } : b,
      );
      setBookmarks(next);
      saveLocalBookmarks(next);
    },
    [bookmarks],
  );

  const handleAddPainLog = useCallback(
    (entry: Omit<PainLogRecord, 'id' | 'createdAtMs'>) => {
      const now = Date.now();
      const record: PainLogRecord = {
        ...entry,
        id: `log_${now}_${Math.random().toString(36).slice(2, 7)}`,
        createdAtMs: now,
      };
      setPainLogs((prev) => {
        const next = [record, ...prev];
        saveLocalPainLogs(next);
        return next;
      });
    },
    [],
  );

  const handleDeletePainLog = useCallback((logId: string) => {
    setPainLogs((prev) => {
      const next = prev.filter((item) => item.id !== logId);
      saveLocalPainLogs(next);
      return next;
    });
  }, []);

  const handleSelectCameraPreset = useCallback((preset: CameraPreset) => {
    setCameraPresetRequest((prev) => ({
      preset,
      nonce: (prev?.nonce ?? 0) + 1,
    }));
    if (preset === 'reset') {
      setSelectedRegionId(null);
      setSelectedPointId(null);
      setMobileSheetDetent('peek');
    }
  }, []);

  const handleTriggerPwaInstall = useCallback(async () => {
    if (pwa.isInstallable) {
      const accepted = await pwa.install();
      if (accepted) {
        pwa.dismissBanner();
      }
      return;
    }
    setShowInstallGuide(true);
  }, [pwa]);

  const handleDownloadOfflineHtml = useCallback(async () => {
    if (exportingHtml) return;
    setExportingHtml(true);
    setExportFeedback(null);
    const result = await downloadStandaloneOfflineHtml(locale);
    setExportingHtml(false);
    setExportFeedback({ ok: result.ok, text: result.message });
    window.setTimeout(() => {
      setExportFeedback(null);
    }, 4500);
  }, [exportingHtml, locale]);

  const mobileSheetSummary = useMemo(() => {
    if (activeTab === 'search') {
      return {
        title: ui.sheet.searchTitle,
        subtitle: ui.sheet.searchSubtitle,
        accent: 'cyan' as const,
      };
    }
    if (activeTab === 'bookmarks') {
      return {
        title: ui.sheet.bookmarksTitle,
        subtitle: ui.sheet.bookmarksSubtitle(bookmarks.length),
        accent: 'cyan' as const,
      };
    }
    if (activeTab === 'journal') {
      return {
        title: ui.sheet.journalTitle,
        subtitle: ui.sheet.journalSubtitle(painLogs.length),
        accent: 'cyan' as const,
      };
    }
    if (selectedPointId) {
      const rawTp = TRIGGER_POINTS.find((p) => p.id === selectedPointId);
      if (rawTp) {
        const tp = localizeTriggerPoint(rawTp, locale);
        return {
          title: tp.localizedMuscleName,
          subtitle: `${tp.code} · ${tp.muscleLatin}`,
          accent: 'amber' as const,
        };
      }
    }
    if (selectedRegionId) {
      const rawReg = PAIN_REGIONS.find((r) => r.id === selectedRegionId);
      if (rawReg) {
        const reg = localizeRegion(rawReg, locale);
        const count = getTriggerPointsForRegion(reg.id).length;
        return {
          title: reg.localizedTitle,
          subtitle: ui.sheet.regionSubtitle(reg.localizedMedicalRegion, count),
          accent: 'rose' as const,
        };
      }
    }
    return {
      title: ui.sheet.defaultTitle,
      subtitle: ui.sheet.defaultSubtitle,
      accent: 'slate' as const,
    };
  }, [
    activeTab,
    bookmarks.length,
    painLogs.length,
    selectedPointId,
    selectedRegionId,
    locale,
    ui,
  ]);

  const sharedSidePanelProps = {
    activeTab,
    selectedRegionId,
    selectedPointId,
    selectedSide,
    bookmarks,
    painLogs,
    externalLogTrigger: logTrigger,
    onChangeTab: setActiveTab,
    onSelectRegion: handleSelectRegion,
    onSelectPoint: handleSelectPoint,
    onToggleBookmark: handleToggleBookmark,
    onUpdateBookmarkNote: handleUpdateBookmarkNote,
    onAddPainLog: handleAddPainLog,
    onDeletePainLog: handleDeletePainLog,
  };

  return (
    <div className="fixed inset-0 flex h-full w-full flex-col overflow-hidden bg-[#050A14] text-[#F0F7FF]">
      {/* Desktop Three-Zone Top Bar Contract (>= 1024px) */}
      <header className="ark-led-top hidden h-14 shrink-0 items-center justify-between gap-6 border-b border-[#38E8FF]/25 bg-[#071120] px-5 shadow-[0_4px_24px_rgba(0,212,255,0.08)] lg:flex">
        <a
          href="#atlas"
          onClick={(e) => {
            e.preventDefault();
            setActiveTab('atlas');
          }}
          className="font-display text-base font-bold tracking-wider text-[#F0F7FF] uppercase whitespace-nowrap shrink-0"
        >
          TriggerAtlas <span className="text-[#38E8FF]">3D</span>
        </a>

        <nav className="flex items-center gap-6 text-sm font-medium">
          {(
            [
              { id: 'atlas', label: ui.nav.atlas },
              { id: 'search', label: ui.nav.search },
              { id: 'bookmarks', label: ui.nav.bookmarks },
              { id: 'journal', label: ui.nav.journal },
            ] as const
          ).map((item) => {
            const active = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveTab(item.id)}
                className={`border-b-2 py-1 transition-all whitespace-nowrap shrink-0 ${
                  active
                    ? 'border-[#FF7A1A] text-[#F0F7FF] shadow-[0_8px_16px_-6px_rgba(255,122,26,0.9)]'
                    : 'border-transparent text-[#9BB7D4] hover:text-[#F0F7FF]'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        <div className="flex items-center gap-2 shrink-0">
          <div className="relative inline-flex items-center">
            <Globe className="pointer-events-none absolute left-2.5 h-3.5 w-3.5 text-[#38E8FF]" />
            <select
              value={locale}
              onChange={(e) => setLocale(e.target.value as Locale)}
              aria-label={ui.languageAriaLabel}
              className="min-h-[32px] cursor-pointer appearance-none rounded-lg border border-[#38E8FF]/30 bg-[#050A14] py-1 pr-6 pl-7 text-xs font-medium text-[#E5F2FF] transition-colors hover:border-[#38E8FF]/60 focus:border-[#38E8FF] focus:outline-none"
            >
              {LOCALE_OPTIONS.map((opt) => (
                <option key={opt.code} value={opt.code} className="bg-[#071120] text-[#F0F7FF]">
                  {opt.shortLabel} · {opt.nativeLabel}
                </option>
              ))}
            </select>
            <span
              aria-hidden="true"
              className="pointer-events-none absolute right-2 text-[10px] text-[#38E8FF]"
            >
              ▾
            </span>
          </div>

          <PWAInstallButton
            isInstallable={pwa.isInstallable}
            isInstalled={pwa.isInstalled}
            onTriggerInstall={handleTriggerPwaInstall}
          />

          <button
            type="button"
            disabled={exportingHtml}
            onClick={handleDownloadOfflineHtml}
            className="ark-glow-cyan inline-flex items-center gap-2 rounded-lg bg-[#38E8FF] px-3.5 py-1.5 text-xs font-semibold text-[#04101D] transition-colors hover:bg-[#6DF0FF] disabled:opacity-60 whitespace-nowrap shrink-0"
          >
            {exportingHtml ? (
              <Loader2 className="h-3.5 w-3.5 animate-spin" />
            ) : (
              <Download className="h-3.5 w-3.5" />
            )}
            {ui.header.offlineHtml}
          </button>
        </div>
      </header>

      {/* Mobile Compact App Header (< 1024px, 52px tall -> keeps total sticky <= 15%) */}
      <header className="ark-led-top flex h-[52px] shrink-0 items-center justify-between gap-1 border-b border-[#38E8FF]/30 bg-[#071120] px-2.5 shadow-[0_4px_20px_rgba(0,212,255,0.1)] lg:hidden">
        <a
          href="#atlas"
          onClick={(e) => {
            e.preventDefault();
            setActiveTab('atlas');
            setMobileSheetDetent('peek');
          }}
          className="font-display text-[13.5px] font-bold tracking-wider text-[#F0F7FF] uppercase whitespace-nowrap shrink-0"
        >
          TriggerAtlas <span className="text-[#38E8FF]">3D</span>
        </a>

        <div className="flex items-center gap-1 shrink-0">
          <div className="relative inline-flex items-center">
            <select
              value={locale}
              onChange={(e) => setLocale(e.target.value as Locale)}
              aria-label={ui.languageAriaLabel}
              className="min-h-[34px] cursor-pointer appearance-none rounded-lg border border-[#38E8FF]/30 bg-[#050A14] py-1 pr-4 pl-1.5 font-mono text-[11px] font-semibold text-[#7DF3FF] focus:border-[#38E8FF] focus:outline-none"
            >
              {LOCALE_OPTIONS.map((opt) => (
                <option key={opt.code} value={opt.code} className="bg-[#071120] text-[#F0F7FF]">
                  {opt.shortLabel}
                </option>
              ))}
            </select>
            <span
              aria-hidden="true"
              className="pointer-events-none absolute right-1 text-[9px] text-[#38E8FF]"
            >
              ▾
            </span>
          </div>

          <div className="flex items-center rounded-lg border border-[#38E8FF]/25 bg-[#050A14] p-0.5">
            <button
              type="button"
              onClick={() => handleChangeGender('male')}
              className={`min-h-[32px] rounded-md px-1.5 text-[11px] font-medium transition-all whitespace-nowrap ${
                gender === 'male'
                  ? 'ark-glow-cyan bg-[#38E8FF] font-semibold text-[#04101D]'
                  : 'text-[#A9C2DB]'
              }`}
            >
              {ui.header.maleShort}
            </button>
            <button
              type="button"
              onClick={() => handleChangeGender('female')}
              className={`min-h-[32px] rounded-md px-1.5 text-[11px] font-medium transition-all whitespace-nowrap ${
                gender === 'female'
                  ? 'ark-glow-cyan bg-[#38E8FF] font-semibold text-[#04101D]'
                  : 'text-[#A9C2DB]'
              }`}
            >
              {ui.header.femaleShort}
            </button>
          </div>

          <PWAInstallButton
            compact
            isInstallable={pwa.isInstallable}
            isInstalled={pwa.isInstalled}
            onTriggerInstall={handleTriggerPwaInstall}
          />

          <button
            type="button"
            disabled={exportingHtml}
            onClick={handleDownloadOfflineHtml}
            aria-label={ui.header.offlineHtmlTitle}
            title={ui.header.offlineHtmlTitle}
            className="inline-flex min-h-[34px] min-w-[34px] items-center justify-center rounded-lg border border-[#38E8FF]/45 bg-[#38E8FF]/15 px-1.5 text-[#7DF3FF] shadow-[0_0_12px_rgba(56,232,255,0.2)] transition-colors active:bg-[#38E8FF]/30 disabled:opacity-60"
          >
            {exportingHtml ? (
              <Loader2 className="h-4 w-4 animate-spin" />
            ) : (
              <Download className="h-4 w-4" />
            )}
          </button>
        </div>
      </header>

      {/* Main Workspace */}
      <main className="relative flex min-h-0 flex-1 flex-col pb-16 lg:flex-row lg:pb-0">
        {/* 3D Viewport Area (100% Unobstructed Fullscreen on Mobile & Studio Left on Desktop) */}
        <div className="relative flex min-h-0 w-full flex-1 flex-col">
          <AnatomyViewport
            gender={gender}
            showAllPoints={showAllPoints}
            selectedRegionId={selectedRegionId}
            selectedPointId={selectedPointId}
            cameraPresetRequest={cameraPresetRequest}
            onSelectRegion={handleSelectRegion}
            onSelectPoint={handleSelectPoint}
          />

          {/* Compact Static Legend (Desktop) */}
          <div className="ark-panel ark-brackets pointer-events-none absolute top-4 right-4 z-10 hidden items-center gap-4 rounded-lg px-3.5 py-1.5 text-xs text-[#D5E6F7] lg:flex">
            <span className="inline-flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-sm bg-[#FF4D6D] shadow-[0_0_8px_rgba(255,77,109,0.75)]" />
              {ui.viewport.legendPainZone}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-sm bg-[#FACC15] shadow-[0_0_8px_rgba(250,204,21,0.8)]" />
              {ui.viewport.legendPrimaryPoint}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-sm bg-[#38E8FF] shadow-[0_0_8px_rgba(56,232,255,0.75)]" />
              {ui.viewport.legendTriggerPoint}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-sm bg-[#FF7A1A] shadow-[0_0_8px_rgba(255,122,26,0.85)]" />
              {ui.viewport.legendActive}
            </span>
          </div>

          {/* Mobile Quick Controls (Top of 3D Viewport — Always Visible in Peek & Half, Zero Collision with Bottom Sheet) */}
          {mobileSheetDetent !== 'full' && (
            <div className="pointer-events-none absolute inset-x-3 top-3 z-20 flex justify-center lg:hidden">
              <div className="ark-panel ark-brackets ark-led-top pointer-events-auto flex max-w-full items-center gap-1.5 overflow-x-auto rounded-2xl p-1.5">
                <button
                  type="button"
                  aria-pressed={showAllPoints}
                  title={ui.viewport.allPointsTitle}
                  onClick={() => setShowAllPoints((v) => !v)}
                  className={`inline-flex min-h-[40px] items-center gap-1.5 rounded-xl border px-3 text-xs font-medium transition-all whitespace-nowrap shrink-0 ${
                    showAllPoints
                      ? 'ark-glow-orange border-[#FF7A1A]/75 bg-[#251813] font-semibold text-[#FFF4EA]'
                      : 'border-[#38E8FF]/25 bg-[#050A14] text-[#C2D8EE] active:bg-[#38E8FF]/15'
                  }`}
                >
                  {showAllPoints ? (
                    <Eye className="h-3.5 w-3.5 text-[#FF943D]" />
                  ) : (
                    <EyeOff className="h-3.5 w-3.5 text-[#38E8FF]" />
                  )}
                  {ui.viewport.allPoints}
                </button>

                <div className="mx-0.5 h-5 w-px shrink-0 bg-[#38E8FF]/25" />

                <button
                  type="button"
                  onClick={() => handleSelectCameraPreset('front')}
                  className="min-h-[40px] rounded-xl border border-[#38E8FF]/25 bg-[#0D1E36] px-2.5 text-xs font-medium text-[#D5E6F7] whitespace-nowrap shrink-0 active:bg-[#143055]"
                >
                  {ui.viewport.front}
                </button>
                <button
                  type="button"
                  onClick={() => handleSelectCameraPreset('back')}
                  className="min-h-[40px] rounded-xl border border-[#38E8FF]/25 bg-[#0D1E36] px-2.5 text-xs font-medium text-[#D5E6F7] whitespace-nowrap shrink-0 active:bg-[#143055]"
                >
                  {ui.viewport.back}
                </button>
                <button
                  type="button"
                  onClick={() => handleSelectCameraPreset('reset')}
                  aria-label={ui.viewport.resetViewAria}
                  className="inline-flex min-h-[40px] min-w-[40px] items-center justify-center rounded-xl border border-[#38E8FF]/25 bg-[#0D1E36] text-[#38E8FF] shrink-0 active:bg-[#143055]"
                >
                  <RotateCcw className="h-4 w-4" />
                </button>
              </div>
            </div>
          )}

          {/* Desktop Collapsible Bottom Studio Dock */}
          <ViewportDock
            gender={gender}
            showAllPoints={showAllPoints}
            onChangeGender={handleChangeGender}
            onToggleShowAllPoints={() => setShowAllPoints((v) => !v)}
            onSelectCameraPreset={handleSelectCameraPreset}
          />
        </div>

        {/* Desktop Side Diagnostic & Therapy Panel */}
        <SidePanel {...sharedSidePanelProps} />
      </main>

      {/* Mobile Draggable 3-Detent Bottom Sheet */}
      <MobileBottomSheet
        detent={mobileSheetDetent}
        onChangeDetent={setMobileSheetDetent}
        summaryTitle={mobileSheetSummary.title}
        summarySubtitle={mobileSheetSummary.subtitle}
        accentColor={mobileSheetSummary.accent}
      >
        <SidePanel {...sharedSidePanelProps} embedded />
      </MobileBottomSheet>

      {/* Mobile Fixed Bottom Tab Bar */}
      <nav
        aria-label={ui.nav.mainNavAria}
        className="ark-led-top pb-safe fixed inset-x-0 bottom-0 z-40 grid h-16 grid-cols-4 items-center border-t border-[#38E8FF]/30 bg-[#071120] shadow-[0_-6px_22px_rgba(0,212,255,0.12)] lg:hidden"
      >
        {(
          [
            { id: 'atlas', label: ui.nav.atlasShort, Icon: Compass },
            { id: 'search', label: ui.nav.searchShort, Icon: Search },
            {
              id: 'bookmarks',
              label:
                bookmarks.length > 0
                  ? ui.nav.bookmarksShortCount(bookmarks.length)
                  : ui.nav.bookmarksShort,
              Icon: Bookmark,
            },
            { id: 'journal', label: ui.nav.journalShort, Icon: ClipboardList },
          ] as const
        ).map(({ id, label, Icon }) => {
          const active = activeTab === id;
          return (
            <button
              key={id}
              type="button"
              onClick={() => handleChangeMobileTab(id)}
              className={`flex min-h-[48px] flex-col items-center justify-center gap-1 transition-colors ${
                active
                  ? 'text-[#FF943D]'
                  : 'text-[#89A8C7] active:text-[#F0F7FF]'
              }`}
            >
              <Icon
                className={`h-5 w-5 ${
                  active ? 'drop-shadow-[0_0_8px_rgba(255,122,26,0.75)]' : ''
                }`}
              />
              <span className="text-[11px] font-medium tracking-tight whitespace-nowrap">
                {label}
              </span>
            </button>
          );
        })}
      </nav>

      {/* Immediate Web-App Install Banner (hidden once installed, dismissed, or on local HTML files) */}
      <PWAInstallBanner
        isInstallable={pwa.isInstallable}
        isInstalled={pwa.isInstalled}
        isLocalFile={pwa.isLocalFile}
        dismissed={pwa.bannerDismissed}
        hideOnMobile={mobileSheetDetent !== 'peek'}
        onTriggerInstall={handleTriggerPwaInstall}
        onDismiss={pwa.dismissBanner}
      />

      {/* Platform-Specific Home Screen Shortcut Guide & Live PWA Check Modal */}
      <PWAInstallGuideModal
        open={showInstallGuide}
        isInstallable={pwa.isInstallable}
        isIOS={pwa.isIOS}
        isAndroid={pwa.isAndroid}
        isInIframe={pwa.isInIframe}
        isLocalFile={pwa.isLocalFile}
        sourceWebUrl={pwa.sourceWebUrl}
        onTriggerNativeInstall={handleTriggerPwaInstall}
        onRunDiagnostics={pwa.runDiagnostics}
        onClose={() => setShowInstallGuide(false)}
      />

      {/* Non-Intrusive Offline Status Indicator */}
      <OfflineIndicator />

      {/* Offline HTML Export Status Toast */}
      {exportFeedback && (
        <div
          role="status"
          className={`ark-panel ark-brackets fixed top-16 left-1/2 z-50 -translate-x-1/2 rounded-xl px-4 py-2.5 text-xs font-medium whitespace-nowrap ${
            exportFeedback.ok
              ? 'border-[#38E8FF]/50 text-[#C9F8FF]'
              : 'border-[#FF4D6D]/50 text-[#FFC2CE]'
          }`}
        >
          {exportFeedback.text}
        </div>
      )}
    </div>
  );
}

export default function App() {
  return (
    <ErrorBoundary>
      <LocaleProvider>
        <AppContent />
      </LocaleProvider>
    </ErrorBoundary>
  );
}
