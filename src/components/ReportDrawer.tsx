import React, { useState } from 'react';
import {
  AlertTriangle,
  ArrowLeftRight,
  Ban,
  Car,
  CloudFog,
  Construction,
  Droplets,
  Mountain,
  Plus,
  Send,
  Snowflake,
  WifiOff,
  X,
} from 'lucide-react';
import type { AppMode, HazardCategory, HazardSeverity } from '../types/aheadx';

interface ReportDrawerProps {
  mode: AppMode;
  categories: HazardCategory[];
  isOpen: boolean;
  onOpen: () => void;
  onClose: () => void;
  isOfflineZone: boolean;
  onToggleOfflineZone: (val: boolean) => void;
  onSubmitReport: (category: HazardCategory, severity: HazardSeverity) => void;
}

const TILE_ICON: Record<HazardCategory, React.ReactNode> = {
  Accidents: <Car className="w-5 h-5" />,
  Waterlogging: <Droplets className="w-5 h-5" />,
  Potholes: <Construction className="w-5 h-5" />,
  'Road Closures': <Ban className="w-5 h-5" />,
  'Unsafe Driving Zone': <AlertTriangle className="w-5 h-5" />,
  'Landslide/Road Washout': <Mountain className="w-5 h-5" />,
  'Shooting Stones': <AlertTriangle className="w-5 h-5" />,
  'Dense Fog Zone': <CloudFog className="w-5 h-5" />,
  'Black Ice/Slippery Curve': <Snowflake className="w-5 h-5" />,
  'Single-Lane Bottleneck': <ArrowLeftRight className="w-5 h-5" />,
};

export const ReportDrawer: React.FC<ReportDrawerProps> = ({
  mode,
  categories,
  isOpen,
  onOpen,
  onClose,
  isOfflineZone,
  onToggleOfflineZone,
  onSubmitReport,
}) => {
  const [selectedCategory, setSelectedCategory] = useState<HazardCategory>(categories[0]);
  const [severity, setSeverity] = useState<HazardSeverity>('high');

  // Keep selectedCategory synced if mode changes
  const activeCategory = categories.includes(selectedCategory)
    ? selectedCategory
    : categories[0];

  return (
    <>
      {/* Floating + Report CTA */}
      {!isOpen && (
        <button
          type="button"
          onClick={onOpen}
          className="absolute bottom-3.5 right-3 z-[460] flex items-center gap-1.5 px-3.5 py-2.5 rounded-full bg-[#1769E0] hover:bg-[#1f76f5] text-white text-[13px] font-bold shadow-xl shadow-[#1769E0]/45 border border-white/20 transition cursor-pointer active:scale-95"
        >
          <Plus className="w-4 h-4 stroke-[2.75]" />
          <span>Report</span>
        </button>
      )}

      {/* 5-Second Reporting Drawer */}
      {isOpen && (
        <div className="absolute inset-0 z-[650] bg-black/65 backdrop-blur-sm flex items-end justify-center">
          <div className="w-full rounded-t-2xl bg-[#081525] border-t border-white/15 shadow-2xl p-4 pb-5 animate-[slideUp_0.2s_ease-out]">
            <div className="flex items-center justify-between pb-2.5 border-b border-white/10">
              <div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-[#4da3ff]">
                  5-Second Crowd Report
                </span>
                <h3 className="text-[15px] font-bold text-white">
                  Report Live Road Hazard
                </h3>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="p-1.5 rounded-lg bg-white/6 hover:bg-white/12 text-slate-300 cursor-pointer"
                aria-label="Close report drawer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* 5 Large Hazard Tiles */}
            <div className="grid grid-cols-2 gap-2 mt-3">
              {categories.map((cat, idx) => {
                const selected = activeCategory === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setSelectedCategory(cat)}
                    className={`flex items-center gap-2.5 p-2.5 rounded-xl border text-left transition cursor-pointer ${
                      idx === 4 ? 'col-span-2' : ''
                    } ${
                      selected
                        ? 'bg-[#1769E0]/25 border-[#1769E0] text-white shadow-sm'
                        : 'bg-white/4 border-white/10 text-slate-300 hover:bg-white/8'
                    }`}
                  >
                    <div
                      className={`w-9 h-9 rounded-lg flex items-center justify-center shrink-0 ${
                        selected
                          ? 'bg-[#1769E0] text-white'
                          : 'bg-white/8 text-slate-300'
                      }`}
                    >
                      {TILE_ICON[cat]}
                    </div>
                    <span className="text-[12px] font-semibold leading-tight">
                      {cat}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Low / High Severity Toggle */}
            <div className="mt-3">
              <label className="block text-[11px] font-semibold uppercase tracking-wider text-slate-400 mb-1.5">
                Hazard Severity
              </label>
              <div className="grid grid-cols-2 gap-2 p-1 rounded-xl bg-[#040d18] border border-white/10">
                <button
                  type="button"
                  onClick={() => setSeverity('low')}
                  className={`py-2 rounded-lg text-[12px] font-bold transition cursor-pointer ${
                    severity === 'low'
                      ? 'bg-[#F28C28] text-[#081525]'
                      : 'text-slate-400 hover:text-slate-200'
                  }`}
                >
                  Low / Caution
                </button>
                <button
                  type="button"
                  onClick={() => setSeverity('high')}
                  className={`py-2 rounded-lg text-[12px] font-bold transition cursor-pointer ${
                    severity === 'high'
                      ? 'bg-[#E5484D] text-white'
                      : 'text-slate-400 hover:text-slate-200'
                  }`}
                >
                  High / Critical
                </button>
              </div>
            </div>

            {/* Hill Mode: Simulate No-Network Zone (Offline) Toggle */}
            {mode === 'hills' && (
              <div className="mt-3 flex items-center justify-between gap-2 p-2.5 rounded-xl bg-[#F28C28]/12 border border-[#F28C28]/35">
                <div className="flex items-center gap-2 min-w-0">
                  <WifiOff className="w-4 h-4 text-[#F28C28] shrink-0" />
                  <div className="min-w-0">
                    <p className="text-[12px] font-semibold text-white">
                      Simulate No-Network Zone (Offline)
                    </p>
                    <p className="text-[10px] text-slate-300">
                      Store-and-forward locally until Sync Now
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  role="switch"
                  aria-checked={isOfflineZone}
                  onClick={() => onToggleOfflineZone(!isOfflineZone)}
                  className={`relative w-11 h-6 rounded-full transition-colors cursor-pointer shrink-0 ${
                    isOfflineZone ? 'bg-[#F28C28]' : 'bg-white/20'
                  }`}
                >
                  <span
                    className={`absolute top-0.5 left-0.5 w-5 h-5 rounded-full bg-white transition-transform ${
                      isOfflineZone ? 'translate-x-5' : 'translate-x-0'
                    }`}
                  />
                </button>
              </div>
            )}

            {/* Submit CTA */}
            <button
              type="button"
              onClick={() => onSubmitReport(activeCategory, severity)}
              className={`w-full mt-3.5 py-2.5 px-4 rounded-xl text-[13px] font-bold flex items-center justify-center gap-2 transition cursor-pointer active:scale-[0.99] ${
                mode === 'hills' && isOfflineZone
                  ? 'bg-[#F28C28] hover:bg-[#f59c42] text-[#081525]'
                  : 'bg-[#1769E0] hover:bg-[#1f76f5] text-white shadow-lg shadow-[#1769E0]/30'
              }`}
            >
              <Send className="w-4 h-4" />
              <span>
                {mode === 'hills' && isOfflineZone
                  ? 'Queue Offline Report (Store-and-Forward)'
                  : 'Publish Hazard to Live Map'}
              </span>
            </button>
          </div>
        </div>
      )}
    </>
  );
};
