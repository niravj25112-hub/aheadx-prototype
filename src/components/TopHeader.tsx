import React from 'react';
import { BellRing, Maximize2, Minimize2, RefreshCw, ShieldAlert } from 'lucide-react';
import type { AppMode } from '../types/aheadx';

interface TopHeaderProps {
  mode: AppMode;
  onModeChange: (mode: AppMode) => void;
  queuedCount: number;
  onSyncNow: () => void;
  onSimulateAlert: () => void;
  isFullscreen: boolean;
  onToggleFullscreen: () => void;
}

export const TopHeader: React.FC<TopHeaderProps> = ({
  mode,
  onModeChange,
  queuedCount,
  onSyncNow,
  onSimulateAlert,
  isFullscreen,
  onToggleFullscreen,
}) => {
  return (
    <header className="relative z-30 bg-[#081525]/95 backdrop-blur-md border-b border-white/10 px-3 pt-2.5 pb-2.5 select-none">
      {/* Top Row: Brand + Prototype Badge + Action Controls */}
      <div className="flex items-center justify-between gap-2 mb-2.5">
        <div className="flex items-center gap-2 min-w-0">
          {/* AheadX Logo Mark */}
          <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-[#1769E0] to-[#0d47a1] flex items-center justify-center shadow-md shadow-[#1769E0]/30 border border-white/15 shrink-0">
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
              <span className="text-[15px] font-extrabold tracking-tight text-white">
                Ahead<span className="text-[#4da3ff]">X</span>
              </span>
              <span className="hidden sm:inline-flex items-center px-1.5 py-0.5 rounded-full text-[9px] font-medium bg-white/8 text-slate-300 border border-white/10 truncate">
                Concept Prototype • Illustrative Data
              </span>
            </div>
            <p className="sm:hidden text-[9px] font-medium text-slate-400 truncate">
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
              className="flex items-center gap-1 px-2 py-1 rounded-full bg-[#F28C28]/20 hover:bg-[#F28C28]/30 text-[#F28C28] border border-[#F28C28]/50 text-[11px] font-semibold transition cursor-pointer animate-pulse"
              title="Sync queued offline hazard reports"
            >
              <RefreshCw className="w-3 h-3" />
              <span>Sync Now ({queuedCount})</span>
            </button>
          )}

          <button
            type="button"
            onClick={onSimulateAlert}
            className="flex items-center gap-1 px-2.5 py-1.5 rounded-full bg-[#E5484D]/15 hover:bg-[#E5484D]/25 text-[#ff7b7f] border border-[#E5484D]/40 text-[11px] font-semibold transition cursor-pointer active:scale-95"
          >
            <BellRing className="w-3.5 h-3.5 text-[#E5484D]" />
            <span>Simulate Alert</span>
          </button>

          <button
            type="button"
            onClick={onToggleFullscreen}
            className="hidden md:flex items-center justify-center w-7 h-7 rounded-full bg-white/6 hover:bg-white/12 text-slate-300 border border-white/10 transition cursor-pointer"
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
      <div className="grid grid-cols-2 p-0.5 rounded-xl bg-[#040d18] border border-white/10">
        <button
          type="button"
          onClick={() => onModeChange('city')}
          className={`flex items-center justify-center gap-1.5 py-1.5 px-2 rounded-[10px] text-[11.5px] font-semibold transition-all cursor-pointer ${
            mode === 'city'
              ? 'bg-[#1769E0] text-white shadow-sm shadow-[#1769E0]/40'
              : 'text-slate-400 hover:text-slate-200'
          }`}
        >
          <span
            className={`w-1.5 h-1.5 rounded-full ${
              mode === 'city' ? 'bg-white' : 'bg-[#20A464]'
            }`}
          />
          <span className="truncate">City: NCR / NH-44</span>
        </button>

        <button
          type="button"
          onClick={() => onModeChange('hills')}
          className={`flex items-center justify-center gap-1.5 py-1.5 px-2 rounded-[10px] text-[11.5px] font-semibold transition-all cursor-pointer ${
            mode === 'hills'
              ? 'bg-[#1769E0] text-white shadow-sm shadow-[#1769E0]/40'
              : 'text-slate-400 hover:text-slate-200'
          }`}
        >
          <ShieldAlert
            className={`w-3.5 h-3.5 ${
              mode === 'hills' ? 'text-white' : 'text-[#F28C28]'
            }`}
          />
          <span className="truncate">Hills: NH-7 Uttarakhand</span>
        </button>
      </div>
    </header>
  );
};
