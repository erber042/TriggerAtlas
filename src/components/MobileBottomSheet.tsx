import { useCallback, useEffect, useRef, useState, type ReactNode } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';

export type SheetDetent = 'peek' | 'half' | 'full';

interface MobileBottomSheetProps {
  detent: SheetDetent;
  onChangeDetent: (detent: SheetDetent) => void;
  summaryTitle: string;
  summarySubtitle: string;
  accentColor?: 'cyan' | 'rose' | 'amber' | 'slate';
  children: ReactNode;
}

const PEEK_VISIBLE_PX = 72;

function getTranslateCss(detent: SheetDetent, dragOffsetPx: number, isDragging: boolean): string {
  const baseExpr =
    detent === 'full'
      ? '0px'
      : detent === 'half'
        ? '44%'
        : `calc(100% - ${PEEK_VISIBLE_PX}px)`;

  if (isDragging && dragOffsetPx !== 0) {
    return `translate3d(0, calc(${baseExpr} + ${dragOffsetPx}px), 0)`;
  }
  return `translate3d(0, ${baseExpr}, 0)`;
}

function getBaseOffsetPx(detent: SheetDetent, sheetHeight: number): number {
  switch (detent) {
    case 'full':
      return 0;
    case 'half':
      return sheetHeight * 0.44;
    case 'peek':
    default:
      return Math.max(0, sheetHeight - PEEK_VISIBLE_PX);
  }
}

export function MobileBottomSheet({
  detent,
  onChangeDetent,
  summaryTitle,
  summarySubtitle,
  accentColor = 'cyan',
  children,
}: MobileBottomSheetProps) {
  const sheetRef = useRef<HTMLDivElement | null>(null);
  const [dragOffsetPx, setDragOffsetPx] = useState(0);
  const [isDragging, setIsDragging] = useState(false);

  const dragStateRef = useRef<{
    pointerId: number;
    startY: number;
    lastY: number;
    lastTime: number;
    velocityY: number;
    moved: boolean;
  } | null>(null);

  const handlePointerDown = useCallback((e: React.PointerEvent<HTMLDivElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    dragStateRef.current = {
      pointerId: e.pointerId,
      startY: e.clientY,
      lastY: e.clientY,
      lastTime: performance.now(),
      velocityY: 0,
      moved: false,
    };
    setIsDragging(true);
    setDragOffsetPx(0);
  }, []);

  const handlePointerMove = useCallback((e: React.PointerEvent<HTMLDivElement>) => {
    const st = dragStateRef.current;
    if (!st || st.pointerId !== e.pointerId) return;
    const now = performance.now();
    const dt = Math.max(1, now - st.lastTime);
    st.velocityY = (e.clientY - st.lastY) / dt;
    st.lastY = e.clientY;
    st.lastTime = now;
    const deltaY = e.clientY - st.startY;
    if (Math.abs(deltaY) > 6) st.moved = true;
    setDragOffsetPx(deltaY);
  }, []);

  const finishDrag = useCallback(
    (e: React.PointerEvent<HTMLDivElement>) => {
      const st = dragStateRef.current;
      if (!st || st.pointerId !== e.pointerId) return;
      if (e.currentTarget.hasPointerCapture(e.pointerId)) {
        e.currentTarget.releasePointerCapture(e.pointerId);
      }

      const sheetHeight = sheetRef.current?.clientHeight || window.innerHeight * 0.84;
      const basePx = getBaseOffsetPx(detent, sheetHeight);
      const currentPx = basePx + (e.clientY - st.startY);
      const velocity = st.velocityY;
      const moved = st.moved;

      dragStateRef.current = null;
      setIsDragging(false);
      setDragOffsetPx(0);

      if (!moved) {
        if (detent === 'peek') onChangeDetent('half');
        else if (detent === 'half') onChangeDetent('full');
        else onChangeDetent('peek');
        return;
      }

      if (velocity < -0.45) {
        onChangeDetent(detent === 'peek' ? 'half' : 'full');
        return;
      }
      if (velocity > 0.45) {
        onChangeDetent(detent === 'full' ? 'half' : 'peek');
        return;
      }

      const candidates: SheetDetent[] = ['full', 'half', 'peek'];
      let best: SheetDetent = detent;
      let bestDist = Infinity;
      for (const c of candidates) {
        const d = Math.abs(currentPx - getBaseOffsetPx(c, sheetHeight));
        if (d < bestDist) {
          bestDist = d;
          best = c;
        }
      }
      onChangeDetent(best);
    },
    [detent, onChangeDetent],
  );

  useEffect(() => {
    setDragOffsetPx(0);
    setIsDragging(false);
  }, [detent]);

  const accentTextClass =
    accentColor === 'rose'
      ? 'text-[#FF6B85]'
      : accentColor === 'amber'
        ? 'text-[#FF943D]'
        : accentColor === 'cyan'
          ? 'text-[#38E8FF]'
          : 'text-[#9BB7D4]';

  const isOrangeActive = accentColor === 'amber';

  return (
    <div
      ref={sheetRef}
      style={{
        transform: getTranslateCss(detent, dragOffsetPx, isDragging),
      }}
      className={`${
        isOrangeActive ? 'ark-led-top-orange border-[#FF7A1A]/50' : 'ark-led-top border-[#38E8FF]/45'
      } fixed inset-x-0 bottom-16 z-30 flex h-[84vh] supports-[height:84dvh]:h-[84dvh] flex-col rounded-t-3xl border-t bg-[#081324] shadow-[0_-12px_36px_rgba(0,212,255,0.2),0_-6px_24px_rgba(0,0,0,0.8)] lg:hidden ${
        isDragging
          ? 'transition-none'
          : 'transition-transform duration-200 ease-[cubic-bezier(0.16,1,0.3,1)]'
      }`}
    >
      {/* Drag Handle & Compact Summary Header */}
      <div
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={finishDrag}
        onPointerCancel={finishDrag}
        style={{ touchAction: 'none' }}
        className="shrink-0 cursor-grab select-none px-5 pt-2.5 pb-3 active:cursor-grabbing"
      >
        <div
          className={`mx-auto mb-2.5 h-1.5 w-11 rounded-full ${
            isOrangeActive
              ? 'bg-[#FF7A1A]/75 shadow-[0_0_10px_rgba(255,122,26,0.65)]'
              : 'bg-[#38E8FF]/55 shadow-[0_0_10px_rgba(56,232,255,0.55)]'
          }`}
        />
        <div className="flex items-center justify-between gap-3">
          <div className="min-w-0">
            <p className={`truncate text-[11px] font-medium ${accentTextClass}`}>
              {summarySubtitle}
            </p>
            <p className="font-display truncate text-sm font-semibold text-[#F0F7FF]">
              {summaryTitle}
            </p>
          </div>
          <span
            aria-hidden="true"
            className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#38E8FF]/35 bg-[#0E2038] text-[#38E8FF] shadow-[0_0_12px_rgba(56,232,255,0.2)]"
          >
            {detent === 'full' ? (
              <ChevronDown className="h-4 w-4" />
            ) : (
              <ChevronUp className="h-4 w-4" />
            )}
          </span>
        </div>
      </div>

      {/* Scrollable Sheet Body */}
      <div
        className={`studio-scroll min-h-0 flex-1 overflow-y-auto border-t border-[#38E8FF]/20 px-4 pt-4 pb-10 ${
          detent === 'peek' ? 'pointer-events-none opacity-0' : 'opacity-100'
        } transition-opacity duration-150`}
      >
        {children}
      </div>
    </div>
  );
}
