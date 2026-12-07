import React from 'react';
import { AlertTriangle, CheckCircle, Clock, ShieldCheck, X } from 'lucide-react';
import type { AppMode, RouteOption } from '../types/aheadx';

interface ScoreBreakdownModalProps {
  route: RouteOption | null;
  mode: AppMode;
  onClose: () => void;
}

export const ScoreBreakdownModal: React.FC<ScoreBreakdownModalProps> = ({
  route,
  mode,
  onClose,
}) => {
  if (!route) return null;

  const scoreColor =
    route.riskLevel === 'High Risk'
      ? '#E5484D'
      : route.riskLevel === 'Moderate Risk'
        ? '#F28C28'
        : '#20A464';

  const radius = 38;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (route.riskScore / 100) * circumference;

  return (
    <div className="absolute inset-0 z-[700] bg-black/70 backdrop-blur-sm flex items-end sm:items-center justify-center p-2.5">
      <div className="w-full max-h-[88%] overflow-y-auto rounded-2xl bg-[#081525] border border-white/15 shadow-2xl p-4 text-slate-100">
        {/* Header */}
        <div className="flex items-start justify-between gap-2 pb-3 border-b border-white/10">
          <div>
            <span className="text-[10px] font-bold uppercase tracking-wider text-[#4da3ff]">
              Why This Score? • AheadX Risk Engine
            </span>
            <h3 className="text-[15px] font-bold text-white mt-0.5">{route.name}</h3>
            <p className="text-[11px] text-slate-400">{route.corridorSummary}</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-lg bg-white/6 hover:bg-white/12 text-slate-300 cursor-pointer"
            aria-label="Close breakdown modal"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Gauge + Confidence */}
        <div className="flex items-center gap-4 py-3.5 border-b border-white/10">
          <div className="relative w-24 h-24 shrink-0 flex items-center justify-center">
            <svg className="w-24 h-24 -rotate-90" viewBox="0 0 96 96">
              <circle
                cx="48"
                cy="48"
                r={radius}
                stroke="rgba(255,255,255,0.1)"
                strokeWidth="8"
                fill="none"
              />
              <circle
                cx="48"
                cy="48"
                r={radius}
                stroke={scoreColor}
                strokeWidth="8"
                strokeLinecap="round"
                fill="none"
                strokeDasharray={circumference}
                strokeDashoffset={strokeDashoffset}
              />
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <span className="font-mono-num text-[21px] font-extrabold text-white leading-none">
                {route.riskScore}
              </span>
              <span className="text-[10px] text-slate-400 font-medium">/ 100</span>
            </div>
          </div>

          <div className="flex-1 min-w-0 space-y-2">
            <div className="flex flex-wrap items-center gap-1.5">
              <span
                className="inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-bold border"
                style={{
                  backgroundColor: `${scoreColor}22`,
                  color: scoreColor,
                  borderColor: `${scoreColor}55`,
                }}
              >
                {route.riskLevel}
              </span>
              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10.5px] font-semibold bg-[#1769E0]/20 text-[#60a5fa] border border-[#1769E0]/40">
                <ShieldCheck className="w-3 h-3" />
                {route.confidence} ({route.confidencePct}%)
              </span>
            </div>
            <p className="text-[11.5px] text-slate-300 leading-relaxed">
              {mode === 'hills'
                ? 'Calculated from live crowd hazard reports, IMD rainfall telemetry, and historical Uttarakhand landslide susceptibility.'
                : 'Calculated from live NH-44 incident severity, confirmation recency, and spatial report density.'}
            </p>
          </div>
        </div>

        {/* Weighted Factors */}
        <div className="py-3 border-b border-white/10">
          <h4 className="text-[11.5px] font-bold uppercase tracking-wider text-slate-300 mb-2.5">
            Weighted Risk Factors
          </h4>
          <div className="space-y-2.5">
            {route.factors.map((factor) => {
              const barColor =
                factor.score >= 70
                  ? '#E5484D'
                  : factor.score >= 40
                    ? '#F28C28'
                    : '#20A464';
              return (
                <div key={factor.label} className="rounded-xl bg-white/4 p-2.5 border border-white/8">
                  <div className="flex items-center justify-between text-[12px] font-semibold">
                    <span className="text-white">{factor.label}</span>
                    <div className="flex items-center gap-2 font-mono-num">
                      <span className="text-[10px] px-1.5 py-0.5 rounded bg-white/8 text-slate-300">
                        Wt {factor.weight}%
                      </span>
                      <span style={{ color: barColor }}>{factor.score}/100</span>
                    </div>
                  </div>
                  <div className="w-full h-1.5 rounded-full bg-white/10 mt-1.5 overflow-hidden">
                    <div
                      className="h-full rounded-full transition-all"
                      style={{ width: `${factor.score}%`, backgroundColor: barColor }}
                    />
                  </div>
                  <p className="text-[11px] text-slate-400 mt-1.5">{factor.detail}</p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Timestamped Route Hazards */}
        <div className="pt-3">
          <h4 className="text-[11.5px] font-bold uppercase tracking-wider text-slate-300 mb-2">
            Timestamped Route Hazards ({route.hazards.length})
          </h4>
          <div className="space-y-1.5">
            {route.hazards.map((h) => {
              const isHigh = h.severity === 'high';
              return (
                <div
                  key={h.id}
                  className="flex items-center justify-between gap-2 p-2.5 rounded-xl bg-white/4 border border-white/8"
                >
                  <div className="flex items-start gap-2 min-w-0">
                    {isHigh ? (
                      <AlertTriangle className="w-4 h-4 text-[#E5484D] shrink-0 mt-0.5" />
                    ) : (
                      <CheckCircle className="w-4 h-4 text-[#F28C28] shrink-0 mt-0.5" />
                    )}
                    <div className="min-w-0">
                      <p className="text-[12px] font-semibold text-white truncate">
                        {h.title}
                      </p>
                      <p className="text-[10.5px] text-slate-400">
                        {h.category} • <span className="font-mono-num">{h.kmMarker}</span>
                      </p>
                    </div>
                  </div>
                  <span className="inline-flex items-center gap-1 text-[10.5px] font-mono-num text-slate-300 shrink-0">
                    <Clock className="w-3 h-3 text-slate-400" />
                    {h.timeAgo}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};
