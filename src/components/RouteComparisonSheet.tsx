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
    <section className="relative z-30 bg-[#081525] border-t border-white/12 rounded-t-2xl shadow-[0_-12px_32px_rgba(0,0,0,0.65)] px-3.5 pt-2 pb-3 select-none">
      {/* Drag Handle & Collapse Header */}
      <button
        type="button"
        onClick={onToggleExpanded}
        className="w-full flex flex-col items-center cursor-pointer group pb-1.5"
        aria-label={isExpanded ? 'Collapse route comparison' : 'Expand route comparison'}
      >
        <div className="w-9 h-1 rounded-full bg-white/20 group-hover:bg-white/35 mb-2 transition" />
        <div className="w-full flex items-center justify-between gap-2">
          <div className="flex items-center gap-2 min-w-0 text-left">
            <RouteIcon className="w-4 h-4 text-[#4da3ff] shrink-0" />
            <div className="min-w-0">
              <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                Pre-Trip Route Risk Comparison
              </p>
              <p className="text-[12px] font-semibold text-white truncate">
                {config.origin} → {config.destination}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-1.5 shrink-0">
            {!isExpanded && saferRoute && (
              <span className="px-2 py-0.5 rounded-full text-[10.5px] font-bold bg-[#20A464]/20 text-[#4ade80] border border-[#20A464]/40 font-mono-num">
                Safer: {saferRoute.riskScore}/100
              </span>
            )}
            <span className="p-1 rounded-lg bg-white/6 text-slate-300">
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
                ? '#E5484D'
                : isModerate
                  ? '#F28C28'
                  : '#20A464';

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
                      ? 'bg-[#0e2038] border-[#1769E0] shadow-md shadow-[#1769E0]/20'
                      : 'bg-white/4 border-white/10 hover:bg-white/8'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-1">
                      <span className="text-[11.5px] font-bold text-white truncate">
                        {route.name.split(' (')[0]}
                      </span>
                      <span
                        className="w-2 h-2 rounded-full shrink-0"
                        style={{ backgroundColor: route.polylineColor }}
                      />
                    </div>
                    <p className="text-[10px] text-slate-400 truncate mt-0.5">
                      {route.badgeLabel}
                    </p>

                    <div className="flex items-center gap-1.5 mt-2 text-[12px] font-bold text-slate-100 font-mono-num">
                      <Clock className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                      <span>{route.duration}</span>
                      <span className="text-slate-500 text-[10px]">• {route.distance}</span>
                    </div>
                  </div>

                  {/* Clickable Risk Score Badge -> Why This Score? Modal */}
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      onOpenScoreModal(route);
                    }}
                    className="mt-2.5 w-full flex items-center justify-between gap-1 px-2 py-1.5 rounded-lg border text-left transition hover:brightness-110 cursor-pointer"
                    style={{
                      backgroundColor: `${riskColor}1f`,
                      borderColor: `${riskColor}55`,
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
                      <div className="text-[9.5px] text-slate-300 underline decoration-dotted">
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
              className="w-full py-2.5 px-4 rounded-xl bg-[#1769E0] hover:bg-[#1f76f5] text-white text-[13px] font-bold flex items-center justify-center gap-2 shadow-lg shadow-[#1769E0]/30 transition cursor-pointer active:scale-[0.99]"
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
                    ? 'bg-[#20A464]/18 text-[#4ade80] border-[#20A464]/45'
                    : 'bg-white/6 hover:bg-white/10 text-slate-200 border-white/15'
                }`}
              >
                {offlinePackCached ? (
                  <>
                    <CheckCircle2 className="w-4 h-4" />
                    <span>Offline Safety Pack Cached (1.2 MB)</span>
                  </>
                ) : (
                  <>
                    <Download className="w-4 h-4 text-[#4da3ff]" />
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
