import React from 'react';
import { Award, BellRing, Maximize2, Minimize2, RefreshCw, ShieldAlert } from 'lucide-react';
import type { AppMode } from '../types/aheadx';

interface TopHeaderProps {
  mode: AppMode;
  onModeChange: (mode: AppMode) => void;
  queuedCount: number;
  onSyncNow: () => void;
  onSimulateAlert: () => void;
  onOpenCommunity: () => void;
  isFullscreen: boolean;
  onToggleFullscreen: () => void;
}

export const TopHeader: React.FC<TopHeaderProps> = ({
  mode,
  onModeChange,
  queuedCount,
  onSyncNow,
  onSimulateAlert,
  onOpenCommunity,
  isFullscreen,
  onToggleFullscreen,
}) => {
  return (
    <header className="relative z-30 bg-white/95 backdrop-blur-md border-b border-black/[0.08] px-3 pt-2.5 pb-2.5 select-none">
      {/* Top Row: Brand + Prototype Badge + Action Controls */}
      <div className="flex items-center justify-between gap-2 mb-2.5">
        <div className="flex items-center gap-2 min-w-0">
          {/* AheadX Logo Mark */}
          <div className="w-8 h-8 rounded-xl bg-zinc-950 flex items-center justify-center border border-black/10 shrink-0">
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="white"
              strokeWidth="2.3"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M12 3L4 20l8-4 8 4L12 3z" />
              <path d="M12 9v4" />
            </svg>
          </div>
          <div className="min-w-0">
            <div className="flex items-center gap-1.5">
              <span className="text-[15px] font-bold tracking-tight text-zinc-950">
                Ahead<span className="text-zinc-500">X</span>
              </span>
              <span className="hidden sm:inline-flex items-center px-1.5 py-0.5 rounded-full text-[9px] font-medium bg-zinc-100 text-zinc-600 border border-zinc-200 truncate">
                Concept Prototype • Illustrative Data
              </span>
            </div>
            <p className="sm:hidden text-[9px] font-medium text-zinc-500 truncate">
              Concept Prototype • Illustrative Data
            </p>
          </div>
        </div>

        {/* Right Controls */}
        <div className="flex items-center gap-1.5 shrink-0">
          {queuedCount > 0 && (
            <button
              type="button"
              onClick={onSyncNow}
              className="flex items-center gap-1 px-2 py-1 rounded-full bg-amber-50 hover:bg-amber-100 text-[#C96D12] border border-amber-200 text-[11px] font-semibold transition cursor-pointer"
              title="Sync queued offline hazard reports"
            >
              <RefreshCw className="w-3 h-3" />
              <span>Sync Now ({queuedCount})</span>
            </button>
          )}

          <button
            type="button"
            onClick={onOpenCommunity}
            className="flex items-center gap-1 px-2.5 py-1.5 rounded-full bg-zinc-950 hover:bg-zinc-800 text-white border border-zinc-900 text-[11px] font-semibold transition cursor-pointer active:scale-95"
            title="Community Rewards & Pricing Model"
          >
            <Award className="w-3.5 h-3.5 text-emerald-400" />
            <span>Rewards</span>
          </button>

          <button
            type="button"
            onClick={onSimulateAlert}
            className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-full bg-zinc-100 hover:bg-zinc-200/70 text-zinc-800 border border-zinc-200 text-[11px] font-medium transition cursor-pointer active:scale-95"
          >
            <BellRing className="w-3.5 h-3.5 text-[#C93636]" />
            <span>Alert</span>
          </button>

          <button
            type="button"
            onClick={onToggleFullscreen}
            className="hidden md:flex items-center justify-center w-7 h-7 rounded-full bg-zinc-100 hover:bg-zinc-200/70 text-zinc-700 border border-zinc-200 transition cursor-pointer"
            title={isFullscreen ? 'Exit Full-Screen View' : 'Expand to Full-Screen'}
            aria-label={isFullscreen ? 'Exit Full-Screen View' : 'Expand to Full-Screen'}
          >
            {isFullscreen ? (
              <Minimize2 className="w-3.5 h-3.5" />
            ) : (
              <Maximize2 className="w-3.5 h-3.5" />
            )}
          </button>
        </div>
      </div>

      {/* Segmented Mode Switcher Pill */}
      <div className="grid grid-cols-2 p-0.5 rounded-xl bg-zinc-100 border border-zinc-200/80">
        <button
          type="button"
          onClick={() => onModeChange('city')}
          className={`flex items-center justify-center gap-1.5 py-1.5 px-2 rounded-[10px] text-[11.5px] font-semibold transition-all cursor-pointer ${
            mode === 'city'
              ? 'bg-zinc-950 text-white shadow-sm'
              : 'text-zinc-600 hover:text-zinc-950'
          }`}
        >
          <span
            className={`w-1.5 h-1.5 rounded-full ${
              mode === 'city' ? 'bg-[#4ade80]' : 'bg-[#168A53]/75'
            }`}
          />
          <span className="truncate">City: NCR / NH-44</span>
        </button>

        <button
          type="button"
          onClick={() => onModeChange('hills')}
          className={`flex items-center justify-center gap-1.5 py-1.5 px-2 rounded-[10px] text-[11.5px] font-semibold transition-all cursor-pointer ${
            mode === 'hills'
              ? 'bg-zinc-950 text-white shadow-sm'
              : 'text-zinc-600 hover:text-zinc-950'
          }`}
        >
          <ShieldAlert
            className={`w-3.5 h-3.5 ${
              mode === 'hills' ? 'text-[#fbbf24]' : 'text-[#C96D12]'
            }`}
          />
          <span className="truncate">Hills: NH-7 Uttarakhand</span>
        </button>
      </div>
    </header>
  );
};
