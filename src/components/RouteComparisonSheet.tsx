import React from 'react';
import {
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Clock,
  Download,
  HelpCircle,
  Navigation,
  Route as RouteIcon,
} from 'lucide-react';
import type { AppMode, ModeConfig, RouteOption } from '../types/aheadx';

interface RouteComparisonSheetProps {
  mode: AppMode;
  config: ModeConfig;
  routes: RouteOption[];
  selectedRouteId: string;
  onSelectRoute: (routeId: string) => void;
  onOpenScoreModal: (route: RouteOption) => void;
  onStartSaferRoute: (route: RouteOption) => void;
  isExpanded: boolean;
  onToggleExpanded: () => void;
  offlinePackCached: boolean;
  onDownloadOfflinePack: () => void;
}

export const RouteComparisonSheet: React.FC<RouteComparisonSheetProps> = ({
  mode,
  config,
  routes,
  selectedRouteId,
  onSelectRoute,
  onOpenScoreModal,
  onStartSaferRoute,
  isExpanded,
  onToggleExpanded,
  offlinePackCached,
  onDownloadOfflinePack,
}) => {
  // Safer route is the lowest riskScore route in current mode
  const saferRoute =
    routes.reduce((best, r) => (r.riskScore < best.riskScore ? r : best), routes[0]) ??
    routes[0];

  return (
    <section className="relative z-30 bg-white border-t border-black/[0.08] rounded-t-2xl shadow-[0_-8px_28px_rgba(0,0,0,0.08)] px-3.5 pt-2 pb-3 select-none">
      {/* Drag Handle & Collapse Header */}
      <button
        type="button"
        onClick={onToggleExpanded}
        className="w-full flex flex-col items-center cursor-pointer group pb-1.5"
        aria-label={isExpanded ? 'Collapse route comparison' : 'Expand route comparison'}
      >
        <div className="w-9 h-1 rounded-full bg-zinc-300 group-hover:bg-zinc-400 mb-2 transition" />
        <div className="w-full flex items-center justify-between gap-2">
          <div className="flex items-center gap-2 min-w-0 text-left">
            <RouteIcon className="w-4 h-4 text-zinc-700 shrink-0" />
            <div className="min-w-0">
              <p className="text-[10.5px] font-semibold uppercase tracking-wider text-zinc-500">
                Pre-Trip Route Risk Comparison
              </p>
              <p className="text-[12px] font-semibold text-zinc-950 truncate">
                {config.origin} → {config.destination}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-1.5 shrink-0">
            {!isExpanded && saferRoute && (
              <span className="px-2 py-0.5 rounded-full text-[10.5px] font-semibold bg-emerald-50 text-[#168A53] border border-emerald-200 font-mono-num">
                Safer: {saferRoute.riskScore}/100
              </span>
            )}
            <span className="p-1 rounded-lg bg-zinc-100 text-zinc-600">
              {isExpanded ? (
                <ChevronDown className="w-4 h-4" />
              ) : (
                <ChevronUp className="w-4 h-4" />
              )}
            </span>
          </div>
        </div>
      </button>

      {isExpanded && (
        <div className="mt-2 space-y-2.5">
          {/* Route Cards */}
          <div className="grid grid-cols-2 gap-2">
            {routes.map((route) => {
              const isSelected = route.id === selectedRouteId;
              const isHigh = route.riskLevel === 'High Risk';
              const isModerate = route.riskLevel === 'Moderate Risk';

              const riskColor = isHigh
                ? '#C93636'
                : isModerate
                  ? '#C96D12'
                  : '#168A53';

              return (
                <div
                  key={route.id}
                  onClick={() => onSelectRoute(route.id)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      onSelectRoute(route.id);
                    }
                  }}
                  className={`rounded-xl p-2.5 border transition cursor-pointer flex flex-col justify-between ${
                    isSelected
                      ? 'bg-[#F4F5F7] border-zinc-900 shadow-sm'
                      : 'bg-white border-zinc-200 hover:bg-zinc-50'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-1">
                      <span className="text-[11.5px] font-bold text-zinc-950 truncate">
                        {route.name.split(' (')[0]}
                      </span>
                      <span
                        className="w-2 h-2 rounded-full shrink-0"
                        style={{ backgroundColor: route.polylineColor }}
                      />
                    </div>
                    <p className="text-[10px] text-zinc-500 truncate mt-0.5">
                      {route.badgeLabel}
                    </p>

                    <div className="flex items-center gap-1.5 mt-2 text-[12px] font-bold text-zinc-900 font-mono-num">
                      <Clock className="w-3.5 h-3.5 text-zinc-500 shrink-0" />
                      <span>{route.duration}</span>
                      <span className="text-zinc-500 text-[10px]">• {route.distance}</span>
                    </div>
                  </div>

                  {/* Clickable Risk Score Badge -> Why This Score? Modal */}
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      onOpenScoreModal(route);
                    }}
                    className="mt-2.5 w-full flex items-center justify-between gap-1 px-2 py-1.5 rounded-lg border text-left transition hover:brightness-95 cursor-pointer"
                    style={{
                      backgroundColor: `${riskColor}12`,
                      borderColor: `${riskColor}38`,
                    }}
                    title="Open Why This Score? breakdown"
                  >
                    <div>
                      <div
                        className="font-mono-num text-[11.5px] font-extrabold leading-tight"
                        style={{ color: riskColor }}
                      >
                        {route.riskScore}/100 {route.riskLevel}
                      </div>
                      <div className="text-[9.5px] text-zinc-600 underline decoration-dotted">
                        Why This Score?
                      </div>
                    </div>
                    <HelpCircle
                      className="w-3.5 h-3.5 shrink-0"
                      style={{ color: riskColor }}
                    />
                  </button>
                </div>
              );
            })}
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col gap-2">
            <button
              type="button"
              onClick={() => saferRoute && onStartSaferRoute(saferRoute)}
              className="w-full py-2.5 px-4 rounded-xl bg-zinc-950 hover:bg-zinc-800 text-white text-[13px] font-bold flex items-center justify-center gap-2 transition cursor-pointer active:scale-[0.99]"
            >
              <Navigation className="w-4 h-4" />
              <span>Start Safer Route ({saferRoute?.name.split(' (')[0]})</span>
            </button>

            {mode === 'hills' && (
              <button
                type="button"
                onClick={onDownloadOfflinePack}
                className={`w-full py-2 px-3 rounded-xl border text-[12px] font-semibold flex items-center justify-center gap-2 transition cursor-pointer ${
                  offlinePackCached
                    ? 'bg-emerald-50 text-[#168A53] border-emerald-200'
                    : 'bg-zinc-100 hover:bg-zinc-200/70 text-zinc-800 border-zinc-200'
                }`}
              >
                {offlinePackCached ? (
                  <>
                    <CheckCircle2 className="w-4 h-4" />
                    <span>Offline Safety Pack Cached (1.2 MB)</span>
                  </>
                ) : (
                  <>
                    <Download className="w-4 h-4 text-zinc-700" />
                    <span>Download Offline Safety Pack (1.2 MB)</span>
                  </>
                )}
              </button>
            )}
          </div>
        </div>
      )}
    </section>
  );
};
