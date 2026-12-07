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
          className="absolute bottom-3.5 right-3 z-[460] flex items-center gap-1.5 px-3.5 py-2.5 rounded-full bg-zinc-950 hover:bg-zinc-800 text-white text-[13px] font-bold shadow-lg shadow-black/20 border border-black/10 transition cursor-pointer active:scale-95"
        >
          <Plus className="w-4 h-4 stroke-[2.75]" />
          <span>Report</span>
        </button>
      )}

      {/* 5-Second Reporting Drawer */}
      {isOpen && (
        <div className="absolute inset-0 z-[650] bg-black/35 backdrop-blur-sm flex items-end justify-center">
          <div className="w-full rounded-t-2xl bg-white border-t border-black/10 shadow-2xl p-4 pb-5 animate-[slideUp_0.2s_ease-out]">
            <div className="flex items-center justify-between pb-2.5 border-b border-black/[0.08]">
              <div>
                <span className="text-[10px] font-semibold uppercase tracking-wider text-zinc-500">
                  5-Second Crowd Report
                </span>
                <h3 className="text-[15px] font-bold text-zinc-950">
                  Report Live Road Hazard
                </h3>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="p-1.5 rounded-lg bg-zinc-100 hover:bg-zinc-200 text-zinc-600 cursor-pointer"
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
                        ? 'bg-[#F4F5F7] border-zinc-900 text-zinc-950 shadow-sm'
                        : 'bg-white border-zinc-200 text-zinc-600 hover:bg-zinc-50 hover:text-zinc-950'
                    }`}
                  >
                    <div
                      className={`w-9 h-9 rounded-lg flex items-center justify-center shrink-0 ${
                        selected
                          ? 'bg-zinc-950 text-white'
                          : 'bg-zinc-100 text-zinc-700'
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
              <label className="block text-[11px] font-semibold uppercase tracking-wider text-zinc-500 mb-1.5">
                Hazard Severity
              </label>
              <div className="grid grid-cols-2 gap-2 p-1 rounded-xl bg-zinc-100 border border-zinc-200">
                <button
                  type="button"
                  onClick={() => setSeverity('low')}
                  className={`py-2 rounded-lg text-[12px] font-bold transition cursor-pointer ${
                    severity === 'low'
                      ? 'bg-[#C96D12] text-white'
                      : 'text-zinc-600 hover:text-zinc-950'
                  }`}
                >
                  Low / Caution
                </button>
                <button
                  type="button"
                  onClick={() => setSeverity('high')}
                  className={`py-2 rounded-lg text-[12px] font-bold transition cursor-pointer ${
                    severity === 'high'
                      ? 'bg-[#C93636] text-white'
                      : 'text-zinc-600 hover:text-zinc-950'
                  }`}
                >
                  High / Critical
                </button>
              </div>
            </div>

            {/* Hill Mode: Simulate No-Network Zone (Offline) Toggle */}
            {mode === 'hills' && (
              <div className="mt-3 flex items-center justify-between gap-2 p-2.5 rounded-xl bg-amber-50 border border-amber-200">
                <div className="flex items-center gap-2 min-w-0">
                  <WifiOff className="w-4 h-4 text-[#C96D12] shrink-0" />
                  <div className="min-w-0">
                    <p className="text-[12px] font-semibold text-zinc-950">
                      Simulate No-Network Zone (Offline)
                    </p>
                    <p className="text-[10px] text-zinc-600">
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
                    isOfflineZone ? 'bg-[#C96D12]' : 'bg-zinc-300'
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
                  ? 'bg-[#C96D12] hover:bg-[#b5600e] text-white'
                  : 'bg-zinc-950 hover:bg-zinc-800 text-white'
              }`}
            >
              <Send className="w-4 h-4" />
              <span>
                {mode === 'hills' && isOfflineZone
                  ? 'Queue Offline Report (Store-and-Forward)'
                  : 'Publish Hazard to Live Map'}
              </span>
            </button>
            <p className="text-[10px] text-zinc-500 text-center mt-2">
              Verified observations earn contributor credits toward ₹259/mo pricing.
            </p>
          </div>
        </div>
      )}
    </>
  );
};
