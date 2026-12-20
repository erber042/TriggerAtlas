import { useEffect, useRef, useState } from 'react';
import {
  Play,
  Pause,
  RotateCcw,
  Volume2,
  VolumeX,
  ClipboardCheck,
} from 'lucide-react';
import {
  playTimerCompleteCue,
  playTimerHalfwayCue,
  playTimerStartCue,
} from '../utils/audioTimer';
import { useLocale } from '../i18n/LocaleContext';

interface MassageTimerProps {
  recommendedSec: number;
  bilateral: boolean;
  onLogTreatment: (elapsedSec: number) => void;
}

const PRESETS = [30, 45, 60, 90];

export function MassageTimer({
  recommendedSec,
  bilateral,
  onLogTreatment,
}: MassageTimerProps) {
  const { ui } = useLocale();
  const [durationSec, setDurationSec] = useState(recommendedSec);
  const [remainingSec, setRemainingSec] = useState(recommendedSec);
  const [running, setRunning] = useState(false);
  const [completed, setCompleted] = useState(false);
  const [muted, setMuted] = useState(false);
  const halfwayFiredRef = useRef(false);

  // Sync when user selects a different trigger point
  useEffect(() => {
    setRunning(false);
    setCompleted(false);
    setDurationSec(recommendedSec);
    setRemainingSec(recommendedSec);
    halfwayFiredRef.current = false;
  }, [recommendedSec]);

  useEffect(() => {
    if (!running) return;
    const id = window.setInterval(() => {
      setRemainingSec((prev) => {
        if (prev <= 1) {
          setRunning(false);
          setCompleted(true);
          playTimerCompleteCue(muted);
          return 0;
        }
        const next = prev - 1;
        const half = Math.floor(durationSec / 2);
        if (
          bilateral &&
          !halfwayFiredRef.current &&
          next === half &&
          durationSec >= 20
        ) {
          halfwayFiredRef.current = true;
          playTimerHalfwayCue(muted);
        }
        return next;
      });
    }, 1000);
    return () => window.clearInterval(id);
  }, [running, durationSec, bilateral, muted]);

  const handleToggleRun = () => {
    if (remainingSec === 0) {
      setRemainingSec(durationSec);
      setCompleted(false);
      halfwayFiredRef.current = false;
      setRunning(true);
      playTimerStartCue(muted);
      return;
    }
    if (!running) {
      playTimerStartCue(muted);
    }
    setRunning((r) => !r);
  };

  const handleReset = () => {
    setRunning(false);
    setCompleted(false);
    setRemainingSec(durationSec);
    halfwayFiredRef.current = false;
  };

  const handleSelectDuration = (sec: number) => {
    setRunning(false);
    setCompleted(false);
    setDurationSec(sec);
    setRemainingSec(sec);
    halfwayFiredRef.current = false;
  };

  const progress =
    durationSec > 0 ? (durationSec - remainingSec) / durationSec : 0;
  const radius = 34;
  const circumference = 2 * Math.PI * radius;
  const strokeOffset = circumference * (1 - progress);

  const mins = Math.floor(remainingSec / 60);
  const secs = remainingSec % 60;
  const timeText = `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;

  const elapsedSec = Math.max(10, durationSec - remainingSec);

  return (
    <div className="ark-card ark-brackets-orange ark-led-top-orange rounded-xl border-[#FF7A1A]/40 p-4 shadow-[0_0_24px_rgba(255,122,26,0.16),inset_0_1px_0_rgba(255,148,61,0.22)]">
      <div className="flex items-center justify-between gap-2">
        <div>
          <h4 className="text-sm font-semibold text-[#F0F7FF]">
            {ui.timer.title}
          </h4>
          <p className="text-xs text-[#A9C2DB]">
            {bilateral ? ui.timer.bilateralHint : ui.timer.unilateralHint}
          </p>
        </div>
        <button
          type="button"
          onClick={() => setMuted((m) => !m)}
          className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#38E8FF]/25 bg-[#081324] text-[#A9C2DB] transition-all hover:border-[#38E8FF]/60 hover:text-[#38E8FF] focus-visible:outline-2 focus-visible:outline-[#38E8FF]"
          aria-label={muted ? ui.timer.unmuteAria : ui.timer.muteAria}
          title={muted ? ui.timer.unmuteTitle : ui.timer.muteTitle}
        >
          {muted ? (
            <VolumeX className="h-4 w-4" />
          ) : (
            <Volume2 className="h-4 w-4" />
          )}
        </button>
      </div>

      <div className="mt-4 flex items-center gap-4">
        {/* Progress Ring */}
        <div className="relative flex h-20 w-20 shrink-0 items-center justify-center">
          <svg
            className="h-20 w-20 -rotate-90 drop-shadow-[0_0_10px_rgba(255,122,26,0.55)]"
            viewBox="0 0 80 80"
          >
            <circle
              cx="40"
              cy="40"
              r={radius}
              fill="none"
              stroke="rgba(56,232,255,0.14)"
              strokeWidth="5"
            />
            <circle
              cx="40"
              cy="40"
              r={radius}
              fill="none"
              stroke={completed ? '#34D399' : '#FF7A1A'}
              strokeWidth="5"
              strokeLinecap="round"
              strokeDasharray={circumference}
              strokeDashoffset={strokeOffset}
              className="transition-[stroke-dashoffset] duration-300 ease-out"
            />
          </svg>
          <span className="absolute font-mono text-base font-semibold tabular-nums text-[#F0F7FF]">
            {timeText}
          </span>
        </div>

        {/* Presets & Play Controls */}
        <div className="flex flex-1 flex-col gap-2.5">
          <div className="flex flex-wrap gap-1.5">
            {PRESETS.map((sec) => {
              const active = durationSec === sec;
              return (
                <button
                  key={sec}
                  type="button"
                  onClick={() => handleSelectDuration(sec)}
                  className={`rounded-md px-2.5 py-1 font-mono text-xs tabular-nums transition-all whitespace-nowrap shrink-0 ${
                    active
                      ? 'border border-[#FF7A1A]/75 bg-[#FF7A1A]/20 text-[#FFC48A] shadow-[0_0_12px_rgba(255,122,26,0.28)]'
                      : 'border border-[#38E8FF]/20 bg-[#081324] text-[#A9C2DB] hover:border-[#38E8FF]/45 hover:text-[#F0F7FF]'
                  }`}
                >
                  {sec}s
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleToggleRun}
              className="ark-glow-orange inline-flex min-h-[38px] flex-1 items-center justify-center gap-1.5 rounded-lg bg-[#FF7A1A] px-3 py-2 text-xs font-semibold text-[#070E18] transition-colors hover:bg-[#FF943D] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#FFC48A]"
            >
              {running ? (
                <>
                  <Pause className="h-3.5 w-3.5" />
                  {ui.timer.pause}
                </>
              ) : (
                <>
                  <Play className="h-3.5 w-3.5" />
                  {remainingSec === 0 ? ui.timer.restart : ui.timer.start}
                </>
              )}
            </button>
            <button
              type="button"
              onClick={handleReset}
              className="inline-flex min-h-[38px] min-w-[38px] items-center justify-center rounded-lg border border-[#38E8FF]/25 bg-[#081324] p-2 text-[#A9C2DB] transition-all hover:border-[#38E8FF]/60 hover:text-[#38E8FF] focus-visible:outline-2 focus-visible:outline-[#38E8FF]"
              aria-label={ui.timer.resetAria}
              title={ui.timer.resetTitle}
            >
              <RotateCcw className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>

      {completed && (
        <div className="mt-3 flex items-center justify-between gap-2 border-t border-[#38E8FF]/20 pt-3 text-xs">
          <span className="font-medium text-[#34D399]">
            {ui.timer.completedMsg}
          </span>
          <button
            type="button"
            onClick={() => onLogTreatment(durationSec)}
            className="inline-flex items-center gap-1 rounded-md border border-[#34D399]/40 bg-[#34D399]/15 px-2.5 py-1.5 font-medium text-[#6EE7B7] transition-colors hover:bg-[#34D399]/25 whitespace-nowrap shrink-0"
          >
            <ClipboardCheck className="h-3.5 w-3.5" />
            {ui.timer.toJournalBtn}
          </button>
        </div>
      )}

      {!completed && (
        <div className="mt-3 flex justify-end border-t border-[#38E8FF]/15 pt-2.5">
          <button
            type="button"
            onClick={() => onLogTreatment(elapsedSec)}
            className="inline-flex items-center gap-1.5 text-xs font-medium text-[#38E8FF] transition-colors hover:text-[#8DF2FF]"
          >
            <ClipboardCheck className="h-3.5 w-3.5" />
            {ui.timer.logTreatmentLink}
          </button>
        </div>
      )}
    </div>
  );
}
