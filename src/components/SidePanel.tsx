import { useMemo, useState } from 'react';
import {
  ArrowLeft,
  Bookmark,
  BookmarkCheck,
  Search,
  Trash2,
  Plus,
  X,
} from 'lucide-react';
import { PAIN_REGIONS, TRIGGER_POINTS } from '../data/triggerPoints';
import { useLocale } from '../i18n/LocaleContext';
import {
  localizeRegion,
  localizeTriggerPoint,
  type LocalizedTriggerPoint,
} from '../i18n/localizeAnatomy';
import type { BookmarkRecord, PainLogRecord } from '../utils/localStore';
import { MassageTimer } from './MassageTimer';

export type ActiveTab = 'atlas' | 'search' | 'bookmarks' | 'journal';

interface SidePanelProps {
  activeTab: ActiveTab;
  selectedRegionId: string | null;
  selectedPointId: string | null;
  selectedSide: 'left' | 'right';
  bookmarks: BookmarkRecord[];
  painLogs: PainLogRecord[];
  externalLogTrigger: number;
  embedded?: boolean;
  onChangeTab: (tab: ActiveTab) => void;
  onSelectRegion: (regionId: string | null) => void;
  onSelectPoint: (pointId: string | null, side?: 'left' | 'right') => void;
  onToggleBookmark: (pointId: string, note?: string) => void;
  onUpdateBookmarkNote: (pointId: string, note: string) => void;
  onAddPainLog: (entry: Omit<PainLogRecord, 'id' | 'createdAtMs'>) => void;
  onDeletePainLog: (logId: string) => void;
}

export function SidePanel({
  activeTab,
  selectedRegionId,
  selectedPointId,
  selectedSide,
  bookmarks,
  painLogs,
  externalLogTrigger,
  embedded = false,
  onChangeTab,
  onSelectRegion,
  onSelectPoint,
  onToggleBookmark,
  onUpdateBookmarkNote,
  onAddPainLog,
  onDeletePainLog,
}: SidePanelProps) {
  const { locale, dateLocale, ui } = useLocale();
  const [pointSubTab, setPointSubTab] = useState<'massage' | 'stretch'>('massage');
  const [searchQuery, setSearchQuery] = useState('');
  const [logModalPointId, setLogModalPointId] = useState<string | null>(null);
  const [lastHandledLogTrigger, setLastHandledLogTrigger] = useState(0);
  const [painBefore, setPainBefore] = useState(6);
  const [painAfter, setPainAfter] = useState(3);
  const [logDurationSec, setLogDurationSec] = useState(45);
  const [logSide, setLogSide] = useState<'left' | 'right' | 'bilateral'>('left');
  const [logNotes, setLogNotes] = useState('');

  const localizedRegions = useMemo(
    () => PAIN_REGIONS.map((r) => localizeRegion(r, locale)),
    [locale],
  );

  const localizedPoints = useMemo(
    () => TRIGGER_POINTS.map((tp) => localizeTriggerPoint(tp, locale)),
    [locale],
  );

  const localizedPointMap = useMemo(
    () => new Map(localizedPoints.map((tp) => [tp.id, tp])),
    [localizedPoints],
  );

  const selectedRegion = useMemo(
    () => localizedRegions.find((r) => r.id === selectedRegionId) ?? null,
    [localizedRegions, selectedRegionId],
  );

  const selectedPoint = useMemo(
    () => (selectedPointId ? localizedPointMap.get(selectedPointId) ?? null : null),
    [localizedPointMap, selectedPointId],
  );

  const logModalPoint = useMemo(
    () => (logModalPointId ? localizedPointMap.get(logModalPointId) ?? null : null),
    [localizedPointMap, logModalPointId],
  );

  const { primaryRegionPoints, secondaryRegionPoints } = useMemo(() => {
    if (!selectedRegion) {
      return { primaryRegionPoints: [], secondaryRegionPoints: [] };
    }
    const primarySet = new Set(selectedRegion.primaryTriggerPointIds);
    const seen = new Set<string>();
    const primary: LocalizedTriggerPoint[] = [];
    const secondary: LocalizedTriggerPoint[] = [];

    for (const id of selectedRegion.primaryTriggerPointIds) {
      if (seen.has(id)) continue;
      seen.add(id);
      const found = localizedPointMap.get(id);
      if (found) primary.push(found);
    }

    for (const id of selectedRegion.triggerPointIds) {
      if (seen.has(id) || primarySet.has(id)) continue;
      seen.add(id);
      const found = localizedPointMap.get(id);
      if (found) secondary.push(found);
    }

    return {
      primaryRegionPoints: primary,
      secondaryRegionPoints: secondary,
    };
  }, [selectedRegion, localizedPointMap]);

  const bookmarkedIds = useMemo(
    () => new Set(bookmarks.map((b) => b.pointId)),
    [bookmarks],
  );

  const openLogFormForPoint = (
    tp: LocalizedTriggerPoint,
    duration = tp.recommendedDurationSec,
  ) => {
    setLogModalPointId(tp.id);
    setLogDurationSec(duration);
    setLogSide(selectedSide);
    setPainBefore(6);
    setPainAfter(3);
    setLogNotes('');
  };

  if (externalLogTrigger !== lastHandledLogTrigger) {
    setLastHandledLogTrigger(externalLogTrigger);
    const defaultPoint = selectedPoint ?? localizedPoints[0];
    if (defaultPoint) {
      openLogFormForPoint(defaultPoint, defaultPoint.recommendedDurationSec);
    }
  }

  const searchResults = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) {
      return { regions: localizedRegions, points: localizedPoints.slice(0, 10) };
    }
    const regions = localizedRegions.filter(
      (r) =>
        r.localizedTitle.toLowerCase().includes(q) ||
        r.localizedMedicalRegion.toLowerCase().includes(q) ||
        r.localizedSummary.toLowerCase().includes(q) ||
        r.title.toLowerCase().includes(q) ||
        r.medicalRegion.toLowerCase().includes(q),
    );
    const points = localizedPoints.filter(
      (p) =>
        p.localizedMuscleName.toLowerCase().includes(q) ||
        p.muscleGerman.toLowerCase().includes(q) ||
        p.muscleLatin.toLowerCase().includes(q) ||
        p.code.toLowerCase().includes(q) ||
        p.localizedReferredPainDescription.toLowerCase().includes(q) ||
        p.localizedPalpationCue.toLowerCase().includes(q) ||
        p.localizedSymptoms.some((s) => s.toLowerCase().includes(q)),
    );
    return { regions, points };
  }, [searchQuery, localizedRegions, localizedPoints]);

  const handleSaveLog = (e: React.FormEvent) => {
    e.preventDefault();
    if (!logModalPoint) return;
    onAddPainLog({
      regionId: selectedRegion?.id || logModalPoint.regionIds[0] || 'allgemein',
      pointId: logModalPoint.id,
      muscleName: `${logModalPoint.localizedMuscleName} (${logModalPoint.muscleLatin})`,
      painBefore,
      painAfter,
      durationSeconds: logDurationSec,
      side: logSide,
      notes: logNotes.trim(),
    });
    setLogModalPointId(null);
    onChangeTab('journal');
  };

  const panelBody = (
    <>
      <div className={embedded ? 'space-y-1' : 'studio-scroll flex-1 overflow-y-auto p-5'}>
        {/* TAB 1: ATLAS / DIAGNOSIS */}
        {activeTab === 'atlas' && (
          <div className="space-y-6">
            {selectedPoint ? (
              <div className="space-y-5">
                <div className="flex items-center justify-between gap-2">
                  <button
                    type="button"
                    onClick={() => onSelectPoint(null)}
                    className="inline-flex min-h-[40px] items-center gap-1.5 text-xs font-medium text-[#A9C2DB] transition-colors hover:text-[#38E8FF]"
                  >
                    <ArrowLeft className="h-3.5 w-3.5 shrink-0" />
                    <span className="truncate">
                      {selectedRegion
                        ? ui.panel.backToRegion(selectedRegion.localizedTitle)
                        : ui.panel.backToOverview}
                    </span>
                  </button>
                  <button
                    type="button"
                    onClick={() => onToggleBookmark(selectedPoint.id)}
                    className={`inline-flex min-h-[36px] items-center gap-1.5 rounded-lg border px-2.5 py-1.5 text-xs font-medium transition-all whitespace-nowrap shrink-0 ${
                      bookmarkedIds.has(selectedPoint.id)
                        ? 'border-[#FF7A1A]/70 bg-[#FF7A1A]/18 text-[#FFC48A] shadow-[0_0_12px_rgba(255,122,26,0.24)]'
                        : 'border-[#38E8FF]/25 bg-[#0D1B30] text-[#D5E6F7] hover:border-[#FF7A1A]/55 hover:text-[#F0F7FF]'
                    }`}
                  >
                    {bookmarkedIds.has(selectedPoint.id) ? (
                      <>
                        <BookmarkCheck className="h-3.5 w-3.5" />
                        {ui.panel.saved}
                      </>
                    ) : (
                      <>
                        <Bookmark className="h-3.5 w-3.5" />
                        {ui.panel.save}
                      </>
                    )}
                  </button>
                </div>

                {/* Title & Clean Medical Metadata */}
                <div>
                  <div className="flex items-center gap-2 text-xs text-[#FF943D]">
                    <span className="font-mono font-semibold">
                      {selectedPoint.code}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{selectedPoint.muscleLatin}</span>
                  </div>
                  <h2 className="mt-1 text-xl font-bold tracking-tight text-[#F0F7FF] [text-wrap:balance]">
                    {selectedPoint.localizedMuscleName}
                  </h2>
                  <div className="mt-2 flex flex-wrap items-center gap-2 text-xs text-[#A9C2DB]">
                    <span>{selectedPoint.localizedTool}</span>
                    <span aria-hidden="true">·</span>
                    <span>
                      {ui.panel.pressureLabel}: {selectedPoint.localizedPressureLevel}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span className="font-mono tabular-nums text-[#D5E6F7]">
                      {ui.panel.recommendedLabel}: {selectedPoint.recommendedDurationSec}s
                    </span>
                  </div>
                </div>

                {/* Palpation Guide — Finding the Point on Your Own Body */}
                <div className="ark-card ark-brackets ark-led-top rounded-xl border-[#38E8FF]/40 p-4">
                  <h3 className="text-xs font-semibold text-[#38E8FF]">
                    {ui.panel.palpationHeading}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#F0F7FF]">
                    {selectedPoint.localizedPalpationCue}
                  </p>
                  <p className="mt-2 text-xs leading-relaxed text-[#A9C2DB]">
                    {ui.panel.anatomyLocationLabel}: {selectedPoint.localizedAnatomyLocation}
                  </p>
                </div>

                {/* Segmented Sub-Tab: Massage vs. Stretch */}
                <div className="flex items-center gap-1 rounded-lg border border-[#38E8FF]/20 bg-[#050A14] p-1">
                  <button
                    type="button"
                    onClick={() => setPointSubTab('massage')}
                    className={`min-h-[36px] flex-1 rounded-md px-3 py-1.5 text-xs font-medium transition-all whitespace-nowrap ${
                      pointSubTab === 'massage'
                        ? 'border border-[#FF7A1A]/70 bg-[#251813] text-[#FFF4EA] shadow-[0_0_12px_rgba(255,122,26,0.24)]'
                        : 'border border-transparent text-[#A9C2DB] hover:text-[#F0F7FF]'
                    }`}
                  >
                    {ui.panel.tabMassage}
                  </button>
                  <button
                    type="button"
                    onClick={() => setPointSubTab('stretch')}
                    className={`min-h-[36px] flex-1 rounded-md px-3 py-1.5 text-xs font-medium transition-all whitespace-nowrap ${
                      pointSubTab === 'stretch'
                        ? 'border border-[#FF7A1A]/70 bg-[#251813] text-[#FFF4EA] shadow-[0_0_12px_rgba(255,122,26,0.24)]'
                        : 'border border-transparent text-[#A9C2DB] hover:text-[#F0F7FF]'
                    }`}
                  >
                    {ui.panel.tabStretch}
                  </button>
                </div>

                {pointSubTab === 'massage' ? (
                  <div className="space-y-5">
                    <MassageTimer
                      recommendedSec={selectedPoint.recommendedDurationSec}
                      bilateral={selectedPoint.bilateral}
                      onLogTreatment={(sec) =>
                        openLogFormForPoint(selectedPoint, sec)
                      }
                    />

                    <div className="border-t border-[#38E8FF]/20 pt-4 text-sm">
                      <h3 className="text-xs font-semibold text-[#FF6B85]">
                        {ui.panel.referredPainHeading}
                      </h3>
                      <p className="mt-1 leading-relaxed text-[#E2EFFC]">
                        {selectedPoint.localizedReferredPainDescription}
                      </p>
                    </div>

                    <div className="space-y-3 border-t border-[#38E8FF]/20 pt-4">
                      <h3 className="text-sm font-semibold text-[#F0F7FF]">
                        {ui.panel.massageStepsHeading}
                      </h3>
                      <ol className="space-y-2.5 text-sm leading-relaxed text-[#D8E9FA]">
                        {selectedPoint.localizedMassageSteps.map((step, i) => (
                          <li key={i} className="flex gap-3">
                            <span className="pt-0.5 font-mono text-xs font-semibold tabular-nums text-[#38E8FF]">
                              0{i + 1}.
                            </span>
                            <span>{step}</span>
                          </li>
                        ))}
                      </ol>
                    </div>
                  </div>
                ) : (
                  <div className="space-y-5">
                    <div className="ark-card ark-brackets ark-led-top rounded-xl p-4">
                      <div className="flex items-center justify-between gap-2 text-xs text-[#A9C2DB]">
                        <span>{selectedPoint.localizedStretch.targetMuscle}</span>
                        <span className="font-mono tabular-nums text-[#34D399]">
                          {ui.panel.holdDurationLabel}: {selectedPoint.localizedStretch.durationSec}s
                        </span>
                      </div>
                      <h3 className="mt-1.5 text-base font-bold text-[#F0F7FF]">
                        {selectedPoint.localizedStretch.title}
                      </h3>
                    </div>

                    <div className="space-y-3">
                      <h4 className="text-sm font-semibold text-[#F0F7FF]">
                        {ui.panel.stretchExecutionHeading}
                      </h4>
                      <ol className="space-y-2.5 text-sm leading-relaxed text-[#D8E9FA]">
                        {selectedPoint.localizedStretch.steps.map((step, i) => (
                          <li key={i} className="flex gap-3">
                            <span className="pt-0.5 font-mono text-xs font-semibold tabular-nums text-[#34D399]">
                              0{i + 1}.
                            </span>
                            <span>{step}</span>
                          </li>
                        ))}
                      </ol>
                    </div>

                    <div className="border-t border-[#38E8FF]/20 pt-4 text-sm">
                      <h4 className="text-xs font-semibold text-[#38E8FF]">
                        {ui.panel.breathingTipHeading}
                      </h4>
                      <p className="mt-1 leading-relaxed text-[#E2EFFC]">
                        {selectedPoint.localizedStretch.breathingTip}
                      </p>
                    </div>
                  </div>
                )}
              </div>
            ) : selectedRegion ? (
              <div className="space-y-5">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-medium text-[#FF6B85]">
                    {selectedRegion.localizedMedicalRegion}
                  </span>
                  <button
                    type="button"
                    onClick={() => onSelectRegion(null)}
                    className="inline-flex min-h-[36px] items-center gap-1 text-xs text-[#A9C2DB] transition-colors hover:text-[#38E8FF] whitespace-nowrap shrink-0"
                  >
                    <X className="h-3.5 w-3.5" />
                    {ui.panel.clearSelection}
                  </button>
                </div>

                <div>
                  <h2 className="text-xl font-bold tracking-tight text-[#F0F7FF] [text-wrap:balance]">
                    {selectedRegion.localizedTitle}
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-[#D8E9FA]">
                    {selectedRegion.localizedSummary}
                  </p>
                </div>

                <div className="space-y-5 border-t border-[#38E8FF]/20 pt-4">
                  {/* Section 1: Most Likely Primary Points (Travell & Simons) */}
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="text-sm font-semibold text-[#FACC15]">
                        {ui.panel.primaryPointsHeading}
                      </h3>
                      <span className="font-mono text-xs font-semibold tabular-nums text-[#FACC15]">
                        {primaryRegionPoints.length}
                      </span>
                    </div>
                    <p className="mt-1 text-xs text-[#A9C2DB]">
                      {ui.panel.primaryPointsHint}
                    </p>

                    <div className="mt-3 space-y-2.5">
                      {primaryRegionPoints.map((tp) => {
                        const saved = bookmarkedIds.has(tp.id);
                        return (
                          <div
                            key={tp.id}
                            className="ark-card group rounded-xl border-[#FACC15]/45 bg-[#101D33] p-3.5 transition-all hover:border-[#FACC15]/80 hover:bg-[#152642] hover:shadow-[0_0_20px_rgba(250,204,21,0.16)]"
                          >
                            <div className="flex items-start justify-between gap-2">
                              <button
                                type="button"
                                onClick={() => onSelectPoint(tp.id, 'left')}
                                className="flex-1 text-left"
                              >
                                <div className="flex items-center gap-2 text-xs text-[#FACC15]">
                                  <span className="font-mono font-semibold">
                                    {tp.code}
                                  </span>
                                  <span aria-hidden="true">·</span>
                                  <span className="truncate">{tp.muscleLatin}</span>
                                </div>
                                <div className="mt-1 text-sm font-semibold text-[#F0F7FF] group-hover:text-[#FEF08A]">
                                  {tp.localizedMuscleName}
                                </div>
                                <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-[#D0E2F4]">
                                  {tp.localizedPalpationCue}
                                </p>
                                <div className="mt-2 flex items-center gap-2 text-xs text-[#A9C2DB]">
                                  <span>{tp.localizedTool}</span>
                                  <span aria-hidden="true">·</span>
                                  <span className="font-mono tabular-nums">
                                    {tp.recommendedDurationSec}s
                                  </span>
                                </div>
                              </button>
                              <button
                                type="button"
                                onClick={() => onToggleBookmark(tp.id)}
                                className={`rounded-md p-1.5 transition-colors ${
                                  saved
                                    ? 'text-[#FF943D] hover:text-[#FFC48A]'
                                    : 'text-[#89A8C7] hover:text-[#F0F7FF]'
                                }`}
                                aria-label={
                                  saved
                                    ? ui.panel.removeBookmarkAria
                                    : ui.panel.addBookmarkAria
                                }
                              >
                                {saved ? (
                                  <BookmarkCheck className="h-4 w-4" />
                                ) : (
                                  <Bookmark className="h-4 w-4" />
                                )}
                              </button>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  {/* Section 2: Additional Possible Trigger Points */}
                  {secondaryRegionPoints.length > 0 && (
                    <div className="border-t border-[#38E8FF]/15 pt-4">
                      <div className="flex items-center justify-between gap-2">
                        <h3 className="text-xs font-semibold text-[#A9C2DB]">
                          {ui.panel.secondaryPointsHeading}
                        </h3>
                        <span className="font-mono text-xs tabular-nums text-[#89A8C7]">
                          {secondaryRegionPoints.length}
                        </span>
                      </div>

                      <div className="mt-3 space-y-2">
                        {secondaryRegionPoints.map((tp) => {
                          const saved = bookmarkedIds.has(tp.id);
                          return (
                            <div
                              key={tp.id}
                              className="ark-card group rounded-xl p-3 transition-all hover:border-[#38E8FF]/55 hover:bg-[#112540] hover:shadow-[0_0_16px_rgba(56,232,255,0.14)]"
                            >
                              <div className="flex items-start justify-between gap-2">
                                <button
                                  type="button"
                                  onClick={() => onSelectPoint(tp.id, 'left')}
                                  className="flex-1 text-left"
                                >
                                  <div className="flex items-center gap-2 text-xs text-[#38E8FF]/85">
                                    <span className="font-mono font-semibold">
                                      {tp.code}
                                    </span>
                                    <span aria-hidden="true">·</span>
                                    <span className="truncate">{tp.muscleLatin}</span>
                                  </div>
                                  <div className="mt-0.5 text-sm font-semibold text-[#E5F2FF] group-hover:text-[#8DF2FF]">
                                    {tp.localizedMuscleName}
                                  </div>
                                  <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-[#A9C2DB]">
                                    {tp.localizedPalpationCue}
                                  </p>
                                  <div className="mt-1.5 flex items-center gap-2 text-xs text-[#89A8C7]">
                                    <span>{tp.localizedTool}</span>
                                    <span aria-hidden="true">·</span>
                                    <span className="font-mono tabular-nums">
                                      {tp.recommendedDurationSec}s
                                    </span>
                                  </div>
                                </button>
                                <button
                                  type="button"
                                  onClick={() => onToggleBookmark(tp.id)}
                                  className={`rounded-md p-1.5 transition-colors ${
                                    saved
                                      ? 'text-[#FF943D] hover:text-[#FFC48A]'
                                      : 'text-[#89A8C7] hover:text-[#F0F7FF]'
                                  }`}
                                  aria-label={
                                    saved
                                      ? ui.panel.removeBookmarkAria
                                      : ui.panel.addBookmarkAria
                                  }
                                >
                                  {saved ? (
                                    <BookmarkCheck className="h-4 w-4" />
                                  ) : (
                                    <Bookmark className="h-4 w-4" />
                                  )}
                                </button>
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  )}
                </div>

                <div className="border-t border-[#38E8FF]/20 pt-4">
                  <h4 className="text-xs font-semibold text-[#A9C2DB]">
                    {ui.panel.typicalCausesHeading}
                  </h4>
                  <ul className="mt-2 space-y-1.5 text-xs leading-relaxed text-[#D8E9FA]">
                    {selectedRegion.localizedTypicalCauses.map((cause, idx) => (
                      <li key={idx}>— {cause}</li>
                    ))}
                  </ul>
                </div>
              </div>
            ) : (
              <div className="space-y-6">
                <div>
                  <h2 className="text-xl font-bold tracking-tight text-[#F0F7FF] [text-wrap:balance]">
                    {ui.panel.welcomeHeading}
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-[#D8E9FA]">
                    {ui.panel.welcomeDesc}
                  </p>
                </div>

                <div className="border-t border-[#38E8FF]/20 pt-4">
                  <h3 className="text-xs font-semibold text-[#38E8FF]">
                    {ui.panel.allRegionsHeading}
                  </h3>
                  <div className="mt-3 space-y-2">
                    {localizedRegions.map((region) => (
                      <button
                        key={region.id}
                        type="button"
                        onClick={() => onSelectRegion(region.id)}
                        className="ark-card flex min-h-[54px] w-full items-center justify-between gap-3 rounded-xl px-3.5 py-3 text-left transition-all hover:border-[#38E8FF]/60 hover:bg-[#112540] hover:shadow-[0_0_18px_rgba(56,232,255,0.16)]"
                      >
                        <div className="min-w-0">
                          <div className="truncate text-sm font-semibold text-[#F0F7FF]">
                            {region.localizedTitle}
                          </div>
                          <div className="mt-0.5 truncate text-xs text-[#A9C2DB]">
                            {region.localizedMedicalRegion}
                          </div>
                        </div>
                        <span className="shrink-0 font-mono text-xs font-medium tabular-nums text-[#38E8FF]">
                          {ui.panel.pointsShort(region.triggerPointIds.length)}
                        </span>
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>
        )}

        {/* TAB 2: SEARCH */}
        {activeTab === 'search' && (
          <div className="space-y-5">
            <div>
              <h2 className="text-lg font-bold text-[#F0F7FF]">
                {ui.panel.searchHeading}
              </h2>
              <p className="mt-1 text-xs text-[#A9C2DB]">
                {ui.panel.searchDesc}
              </p>
              <div className="relative mt-3">
                <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-[#38E8FF]" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder={ui.panel.searchPlaceholder}
                  className="w-full rounded-lg border border-[#38E8FF]/30 bg-[#050A14] py-2.5 pr-3 pl-9 text-sm text-[#F0F7FF] placeholder:text-[#7E9CB8] focus:border-[#38E8FF] focus:shadow-[0_0_14px_rgba(56,232,255,0.22)] focus:outline-none"
                />
              </div>
            </div>

            {searchResults.regions.length > 0 && (
              <div className="space-y-2">
                <h3 className="text-xs font-semibold text-[#FF6B85]">
                  {ui.panel.searchRegionsCount(searchResults.regions.length)}
                </h3>
                {searchResults.regions.map((reg) => (
                  <button
                    key={reg.id}
                    type="button"
                    onClick={() => {
                      onSelectRegion(reg.id);
                      onChangeTab('atlas');
                    }}
                    className="ark-card block w-full rounded-lg px-3 py-2.5 text-left transition-all hover:border-[#38E8FF]/60 hover:bg-[#112540]"
                  >
                    <div className="text-sm font-medium text-[#F0F7FF]">
                      {reg.localizedTitle}
                    </div>
                    <div className="mt-0.5 text-xs text-[#A9C2DB]">
                      {reg.localizedMedicalRegion}
                    </div>
                  </button>
                ))}
              </div>
            )}

            {searchResults.points.length > 0 && (
              <div className="space-y-2">
                <h3 className="text-xs font-semibold text-[#38E8FF]">
                  {ui.panel.searchPointsCount(searchResults.points.length)}
                </h3>
                {searchResults.points.map((tp) => (
                  <button
                    key={tp.id}
                    type="button"
                    onClick={() => {
                      const regId = tp.regionIds[0] ?? null;
                      if (regId) onSelectRegion(regId);
                      onSelectPoint(tp.id, 'left');
                      onChangeTab('atlas');
                    }}
                    className="ark-card block w-full rounded-lg px-3 py-2.5 text-left transition-all hover:border-[#38E8FF]/60 hover:bg-[#112540]"
                  >
                    <div className="flex items-center gap-2 text-xs text-[#38E8FF]">
                      <span className="font-mono font-semibold">{tp.code}</span>
                      <span aria-hidden="true">·</span>
                      <span>{tp.muscleLatin}</span>
                    </div>
                    <div className="mt-0.5 text-sm font-medium text-[#F0F7FF]">
                      {tp.localizedMuscleName}
                    </div>
                  </button>
                ))}
              </div>
            )}

            {searchResults.regions.length === 0 &&
              searchResults.points.length === 0 && (
                <p className="py-8 text-center text-sm text-[#A9C2DB]">
                  {ui.panel.searchEmpty}
                </p>
              )}
          </div>
        )}

        {/* TAB 3: BOOKMARKS */}
        {activeTab === 'bookmarks' && (
          <div className="space-y-5">
            <div>
              <h2 className="text-lg font-bold text-[#F0F7FF]">
                {ui.panel.bookmarksHeading}
              </h2>
              <p className="mt-1 text-xs text-[#A9C2DB]">
                {ui.panel.bookmarksDesc}
              </p>
            </div>

            {bookmarks.length === 0 ? (
              <div className="ark-card ark-brackets rounded-xl p-6 text-center">
                <p className="text-sm font-medium text-[#F0F7FF]">
                  {ui.panel.bookmarksEmptyTitle}
                </p>
                <p className="mt-1 text-xs text-[#A9C2DB]">
                  {ui.panel.bookmarksEmptyDesc}
                </p>
              </div>
            ) : (
              <div className="space-y-3">
                {bookmarks.map((bm) => {
                  const tp = localizedPointMap.get(bm.pointId);
                  if (!tp) return null;
                  return (
                    <BookmarkItemCard
                      key={bm.pointId}
                      point={tp}
                      initialNote={bm.note}
                      removeAriaLabel={ui.panel.removeBookmarkAria}
                      notePlaceholder={ui.panel.bookmarkNotePlaceholder}
                      onOpen={() => {
                        if (tp.regionIds[0]) onSelectRegion(tp.regionIds[0]);
                        onSelectPoint(tp.id, 'left');
                        onChangeTab('atlas');
                      }}
                      onSaveNote={(note) => onUpdateBookmarkNote(tp.id, note)}
                      onRemove={() => onToggleBookmark(tp.id)}
                    />
                  );
                })}
              </div>
            )}
          </div>
        )}

        {/* TAB 4: PAIN JOURNAL */}
        {activeTab === 'journal' && (
          <div className="space-y-5">
            <div className="flex items-center justify-between gap-2">
              <div>
                <h2 className="text-lg font-bold text-[#F0F7FF]">
                  {ui.panel.journalHeading}
                </h2>
                <p className="mt-1 text-xs text-[#A9C2DB]">
                  {ui.panel.journalDesc}
                </p>
              </div>
              <button
                type="button"
                onClick={() => {
                  const target = selectedPoint ?? localizedPoints[0];
                  if (target) {
                    openLogFormForPoint(target, target.recommendedDurationSec);
                  }
                }}
                className="ark-glow-cyan inline-flex min-h-[36px] items-center gap-1.5 rounded-lg bg-[#38E8FF] px-3 py-1.5 text-xs font-semibold text-[#04101D] transition-colors hover:bg-[#6DF0FF] whitespace-nowrap shrink-0"
              >
                <Plus className="h-3.5 w-3.5" />
                {ui.panel.addEntryBtn}
              </button>
            </div>

            {painLogs.length === 0 ? (
              <div className="ark-card ark-brackets rounded-xl p-6 text-center">
                <p className="text-sm font-medium text-[#F0F7FF]">
                  {ui.panel.journalEmptyTitle}
                </p>
                <p className="mt-1 text-xs text-[#A9C2DB]">
                  {ui.panel.journalEmptyDesc}
                </p>
              </div>
            ) : (
              <div className="space-y-2.5">
                {painLogs.map((entry) => {
                  const dateLabel = new Date(
                    entry.createdAtMs,
                  ).toLocaleDateString(dateLocale, {
                    day: '2-digit',
                    month: '2-digit',
                    year: 'numeric',
                  });
                  const delta = entry.painBefore - entry.painAfter;
                  const linkedPoint = localizedPointMap.get(entry.pointId);
                  const displayMuscle = linkedPoint
                    ? `${linkedPoint.localizedMuscleName} (${linkedPoint.muscleLatin})`
                    : entry.muscleName;

                  return (
                    <div key={entry.id} className="ark-card rounded-xl p-3.5">
                      <div className="flex items-start justify-between gap-2">
                        <div className="min-w-0">
                          <div className="flex items-center gap-2 text-xs text-[#A9C2DB]">
                            <span className="font-mono tabular-nums">
                              {dateLabel}
                            </span>
                            <span aria-hidden="true">·</span>
                            <span>
                              {entry.side === 'left'
                                ? ui.panel.sideLeft
                                : entry.side === 'right'
                                  ? ui.panel.sideRight
                                  : ui.panel.sideBilateral}
                            </span>
                            <span aria-hidden="true">·</span>
                            <span className="font-mono tabular-nums">
                              {entry.durationSeconds}s
                            </span>
                          </div>
                          <div className="mt-1 truncate text-sm font-semibold text-[#F0F7FF]">
                            {displayMuscle}
                          </div>
                        </div>
                        <button
                          type="button"
                          onClick={() => onDeletePainLog(entry.id)}
                          className="rounded-md p-1 text-[#89A8C7] transition-colors hover:text-[#FF6B85]"
                          aria-label={ui.panel.deleteEntryAria}
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </div>

                      <div className="mt-2.5 flex items-center gap-3 font-mono text-xs tabular-nums">
                        <span className="text-[#D8E9FA]">
                          {ui.panel.painRange(entry.painBefore, entry.painAfter)}
                        </span>
                        {delta > 0 && (
                          <span className="font-semibold text-[#34D399]">
                            {ui.panel.reliefDelta(delta)}
                          </span>
                        )}
                      </div>

                      {entry.notes && (
                        <p className="mt-2 text-xs leading-relaxed text-[#A9C2DB]">
                          {entry.notes}
                        </p>
                      )}
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        )}
      </div>

      {/* Modal for New Pain Log Entry */}
      {logModalPoint && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#02060D]/80 p-4">
          <form
            onSubmit={handleSaveLog}
            className="ark-panel ark-brackets ark-led-top w-full max-w-md rounded-2xl p-5"
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <h3 className="text-base font-bold text-[#F0F7FF]">
                  {ui.panel.logModalTitle}
                </h3>
                <p className="mt-0.5 text-xs text-[#38E8FF]">
                  {logModalPoint.localizedMuscleName} · {logModalPoint.muscleLatin}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setLogModalPointId(null)}
                className="rounded-md p-1 text-[#A9C2DB] hover:text-[#F0F7FF]"
                aria-label={ui.panel.closeAria}
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-4 space-y-4">
              <div>
                <label className="flex items-center justify-between text-xs text-[#D8E9FA]">
                  <span>{ui.panel.painBeforeLabel}</span>
                  <span className="font-mono font-semibold tabular-nums text-[#FF6B85]">
                    {painBefore} / 10
                  </span>
                </label>
                <input
                  type="range"
                  min={1}
                  max={10}
                  value={painBefore}
                  onChange={(e) => setPainBefore(Number(e.target.value))}
                  className="mt-1.5 w-full accent-[#FF4D6D]"
                />
              </div>

              <div>
                <label className="flex items-center justify-between text-xs text-[#D8E9FA]">
                  <span>{ui.panel.painAfterLabel}</span>
                  <span className="font-mono font-semibold tabular-nums text-[#34D399]">
                    {painAfter} / 10
                  </span>
                </label>
                <input
                  type="range"
                  min={1}
                  max={10}
                  value={painAfter}
                  onChange={(e) => setPainAfter(Number(e.target.value))}
                  className="mt-1.5 w-full accent-[#34D399]"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs text-[#D8E9FA]">
                    {ui.panel.sideLabel}
                  </label>
                  <select
                    value={logSide}
                    onChange={(e) =>
                      setLogSide(
                        e.target.value as 'left' | 'right' | 'bilateral',
                      )
                    }
                    className="mt-1 w-full rounded-lg border border-[#38E8FF]/30 bg-[#050A14] px-2.5 py-2 text-xs text-[#F0F7FF] focus:border-[#38E8FF] focus:outline-none"
                  >
                    <option value="left">{ui.panel.sideLeft}</option>
                    <option value="right">{ui.panel.sideRight}</option>
                    <option value="bilateral">{ui.panel.sideBilateral}</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs text-[#D8E9FA]">
                    {ui.panel.durationSecLabel}
                  </label>
                  <input
                    type="number"
                    min={0}
                    max={3600}
                    value={logDurationSec}
                    onChange={(e) => setLogDurationSec(Number(e.target.value))}
                    className="mt-1 w-full rounded-lg border border-[#38E8FF]/30 bg-[#050A14] px-2.5 py-2 font-mono text-xs tabular-nums text-[#F0F7FF] focus:border-[#38E8FF] focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs text-[#D8E9FA]">
                  {ui.panel.notesOptionalLabel}
                </label>
                <textarea
                  rows={2}
                  maxLength={500}
                  value={logNotes}
                  onChange={(e) => setLogNotes(e.target.value)}
                  placeholder={ui.panel.notesPlaceholder}
                  className="mt-1 w-full rounded-lg border border-[#38E8FF]/30 bg-[#050A14] p-2.5 text-xs text-[#F0F7FF] placeholder:text-[#7E9CB8] focus:border-[#38E8FF] focus:outline-none"
                />
              </div>
            </div>

            <div className="mt-5 flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setLogModalPointId(null)}
                className="rounded-lg border border-[#38E8FF]/25 bg-[#0D1E36] px-4 py-2 text-xs font-medium text-[#D5E6F7] hover:border-[#38E8FF]/55 hover:text-[#F0F7FF]"
              >
                {ui.panel.cancelBtn}
              </button>
              <button
                type="submit"
                className="ark-glow-cyan rounded-lg bg-[#38E8FF] px-4 py-2 text-xs font-semibold text-[#04101D] transition-colors hover:bg-[#6DF0FF]"
              >
                {ui.panel.saveEntryBtn}
              </button>
            </div>
          </form>
        </div>
      )}
    </>
  );

  if (embedded) {
    return panelBody;
  }

  return (
    <aside className="hidden h-full w-[440px] shrink-0 flex-col border-l border-[#38E8FF]/25 bg-[#071120] shadow-[-12px_0_32px_rgba(0,212,255,0.08)] lg:flex">
      {panelBody}
    </aside>
  );
}

function BookmarkItemCard({
  point,
  initialNote,
  removeAriaLabel,
  notePlaceholder,
  onOpen,
  onSaveNote,
  onRemove,
}: {
  point: LocalizedTriggerPoint;
  initialNote: string;
  removeAriaLabel: string;
  notePlaceholder: string;
  onOpen: () => void;
  onSaveNote: (note: string) => void;
  onRemove: () => void;
}) {
  const [note, setNote] = useState(initialNote);

  return (
    <div className="ark-card rounded-xl p-3.5">
      <div className="flex items-start justify-between gap-2">
        <button type="button" onClick={onOpen} className="flex-1 text-left">
          <div className="flex items-center gap-2 text-xs text-[#38E8FF]">
            <span className="font-mono font-semibold">{point.code}</span>
            <span aria-hidden="true">·</span>
            <span>{point.muscleLatin}</span>
          </div>
          <div className="mt-0.5 text-sm font-semibold text-[#F0F7FF] hover:text-[#8DF2FF]">
            {point.localizedMuscleName}
          </div>
        </button>
        <button
          type="button"
          onClick={onRemove}
          className="rounded-md p-1 text-[#89A8C7] transition-colors hover:text-[#FF6B85]"
          aria-label={removeAriaLabel}
        >
          <Trash2 className="h-3.5 w-3.5" />
        </button>
      </div>
      <input
        type="text"
        maxLength={300}
        value={note}
        onChange={(e) => setNote(e.target.value)}
        onBlur={() => {
          if (note !== initialNote) onSaveNote(note);
        }}
        placeholder={notePlaceholder}
        className="mt-2.5 w-full rounded-md border border-[#38E8FF]/25 bg-[#050A14] px-2.5 py-1.5 text-xs text-[#F0F7FF] placeholder:text-[#7E9CB8] focus:border-[#38E8FF] focus:outline-none"
      />
    </div>
  );
}
