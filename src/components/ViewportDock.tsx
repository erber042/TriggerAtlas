import { useState } from 'react';
import { ChevronDown, ChevronUp, RotateCcw } from 'lucide-react';
import type {
  BodyGender,
  BodySurfaceMode,
  CameraPreset,
} from '../data/triggerPoints';
import { useLocale } from '../i18n/LocaleContext';

interface ViewportDockProps {
  gender: BodyGender;
  surfaceMode: BodySurfaceMode;
  onChangeGender: (gender: BodyGender) => void;
  onChangeSurfaceMode: (mode: BodySurfaceMode) => void;
  onSelectCameraPreset: (preset: CameraPreset) => void;
}

export function ViewportDock({
  gender,
  surfaceMode,
  onChangeGender,
  onChangeSurfaceMode,
  onSelectCameraPreset,
}: ViewportDockProps) {
  const { ui } = useLocale();
  const [collapsed, setCollapsed] = useState(false);

  return (
    <div className="pointer-events-none absolute inset-x-0 bottom-4 z-10 hidden flex-col items-center px-3 lg:flex">
      {/* Collapse / Expand Toggle */}
      <button
        type="button"
        onClick={() => setCollapsed((c) => !c)}
        className="pointer-events-auto mb-1.5 inline-flex items-center gap-1.5 rounded-t-lg border border-b-0 border-[#38E8FF]/30 bg-[#081324] px-3.5 py-1 text-xs font-medium text-[#A9C2DB] shadow-[0_-4px_14px_rgba(0,212,255,0.12)] transition-colors hover:border-[#38E8FF]/55 hover:text-[#F0F7FF]"
      >
        {collapsed ? (
          <>
            <ChevronUp className="h-3.5 w-3.5 text-[#38E8FF]" />
            {ui.viewport.showControls}
          </>
        ) : (
          <>
            <ChevronDown className="h-3.5 w-3.5 text-[#38E8FF]" />
            {ui.viewport.hideControls}
          </>
        )}
      </button>

      {!collapsed && (
        <div className="ark-panel ark-brackets ark-led-top pointer-events-auto flex max-w-[94vw] flex-wrap items-center justify-center gap-3 rounded-xl px-4 py-2.5">
          {/* Gender Switch */}
          <div className="flex items-center gap-1 rounded-lg border border-[#38E8FF]/20 bg-[#050A14] p-1">
            <button
              type="button"
              onClick={() => onChangeGender('male')}
              className={`rounded-md px-3 py-1.5 text-xs font-medium transition-all whitespace-nowrap shrink-0 ${
                gender === 'male'
                  ? 'ark-glow-cyan bg-[#38E8FF] font-semibold text-[#04101D]'
                  : 'text-[#A9C2DB] hover:text-[#F0F7FF]'
              }`}
            >
              {ui.header.male}
            </button>
            <button
              type="button"
              onClick={() => onChangeGender('female')}
              className={`rounded-md px-3 py-1.5 text-xs font-medium transition-all whitespace-nowrap shrink-0 ${
                gender === 'female'
                  ? 'ark-glow-cyan bg-[#38E8FF] font-semibold text-[#04101D]'
                  : 'text-[#A9C2DB] hover:text-[#F0F7FF]'
              }`}
            >
              {ui.header.female}
            </button>
          </div>

          <div className="hidden h-6 w-px bg-[#38E8FF]/20 sm:block" />

          {/* Surface Appearance Switch: The Ark Holo Mode (Default) vs Realistic Skin */}
          <div className="flex items-center gap-1 rounded-lg border border-[#38E8FF]/20 bg-[#050A14] p-1">
            {(
              [
                { id: 'holo', label: ui.viewport.holo },
                { id: 'skin', label: ui.viewport.skin },
              ] as const
            ).map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => onChangeSurfaceMode(opt.id)}
                className={`rounded-md px-3 py-1.5 text-xs font-medium transition-all whitespace-nowrap shrink-0 ${
                  surfaceMode === opt.id
                    ? 'border border-[#FF7A1A]/75 bg-[#251813] text-[#FFF4EA] shadow-[0_0_12px_rgba(255,122,26,0.28)]'
                    : 'border border-transparent text-[#A9C2DB] hover:text-[#F0F7FF]'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>

          <div className="hidden h-6 w-px bg-[#38E8FF]/20 md:block" />

          {/* Camera Views */}
          <div className="flex items-center gap-1">
            {(
              [
                { id: 'front', label: ui.viewport.front },
                { id: 'back', label: ui.viewport.back },
                { id: 'left', label: ui.viewport.left },
                { id: 'right', label: ui.viewport.right },
              ] as const
            ).map((cam) => (
              <button
                key={cam.id}
                type="button"
                onClick={() => onSelectCameraPreset(cam.id)}
                className="rounded-md border border-[#38E8FF]/25 bg-[#0D1E36] px-2.5 py-1.5 text-xs font-medium text-[#D5E6F7] transition-all hover:border-[#38E8FF]/65 hover:bg-[#132A4A] hover:text-[#F0F7FF] hover:shadow-[0_0_12px_rgba(56,232,255,0.22)] whitespace-nowrap shrink-0"
              >
                {cam.label}
              </button>
            ))}
            <button
              type="button"
              onClick={() => onSelectCameraPreset('reset')}
              className="inline-flex items-center justify-center rounded-md border border-[#38E8FF]/25 bg-[#0D1E36] p-1.5 text-[#38E8FF] transition-all hover:border-[#38E8FF]/65 hover:bg-[#132A4A] hover:shadow-[0_0_12px_rgba(56,232,255,0.25)]"
              aria-label={ui.viewport.resetCameraAria}
              title={ui.viewport.resetCameraAria}
            >
              <RotateCcw className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
