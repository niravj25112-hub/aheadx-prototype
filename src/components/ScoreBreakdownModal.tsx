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
      ? '#C93636'
      : route.riskLevel === 'Moderate Risk'
        ? '#C96D12'
        : '#168A53';

  const radius = 38;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (route.riskScore / 100) * circumference;

  return (
    <div className="absolute inset-0 z-[700] bg-black/40 backdrop-blur-sm flex items-end sm:items-center justify-center p-2.5">
      <div className="w-full max-h-[88%] overflow-y-auto rounded-2xl bg-white border border-black/10 shadow-2xl p-4 text-zinc-900">
        {/* Header */}
        <div className="flex items-start justify-between gap-2 pb-3 border-b border-black/[0.08]">
          <div>
            <span className="text-[10px] font-semibold uppercase tracking-wider text-zinc-500">
              Why This Score? • AheadX Risk Engine
            </span>
            <h3 className="text-[15px] font-bold text-zinc-950 mt-0.5">{route.name}</h3>
            <p className="text-[11px] text-zinc-500">{route.corridorSummary}</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-lg bg-zinc-100 hover:bg-zinc-200 text-zinc-600 cursor-pointer"
            aria-label="Close breakdown modal"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Gauge + Confidence */}
        <div className="flex items-center gap-4 py-3.5 border-b border-black/[0.08]">
          <div className="relative w-24 h-24 shrink-0 flex items-center justify-center">
            <svg className="w-24 h-24 -rotate-90" viewBox="0 0 96 96">
              <circle
                cx="48"
                cy="48"
                r={radius}
                stroke="rgba(0,0,0,0.08)"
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
              <span className="font-mono-num text-[21px] font-extrabold text-zinc-950 leading-none">
                {route.riskScore}
              </span>
              <span className="text-[10px] text-zinc-500 font-medium">/ 100</span>
            </div>
          </div>

          <div className="flex-1 min-w-0 space-y-2">
            <div className="flex flex-wrap items-center gap-1.5">
              <span
                className="inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-bold border"
                style={{
                  backgroundColor: `${scoreColor}14`,
                  color: scoreColor,
                  borderColor: `${scoreColor}38`,
                }}
              >
                {route.riskLevel}
              </span>
              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10.5px] font-medium bg-zinc-100 text-zinc-700 border border-zinc-200">
                <ShieldCheck className="w-3 h-3 text-zinc-600" />
                {route.confidence} ({route.confidencePct}%)
              </span>
            </div>
            <p className="text-[11.5px] text-zinc-600 leading-relaxed">
              {mode === 'hills'
                ? 'Calculated from live crowd hazard reports, IMD rainfall telemetry, and historical Uttarakhand landslide susceptibility.'
                : 'Calculated from live NH-44 incident severity, confirmation recency, and spatial report density.'}
            </p>
          </div>
        </div>

        {/* Weighted Factors */}
        <div className="py-3 border-b border-black/[0.08]">
          <h4 className="text-[11.5px] font-bold uppercase tracking-wider text-zinc-500 mb-2.5">
            Weighted Risk Factors
          </h4>
          <div className="space-y-2.5">
            {route.factors.map((factor) => {
              const barColor =
                factor.score >= 70
                  ? '#C93636'
                  : factor.score >= 40
                    ? '#C96D12'
                    : '#168A53';
              return (
                <div key={factor.label} className="rounded-xl bg-[#F4F5F7] p-2.5 border border-zinc-200/80">
                  <div className="flex items-center justify-between text-[12px] font-semibold">
                    <span className="text-zinc-950">{factor.label}</span>
                    <div className="flex items-center gap-2 font-mono-num">
                      <span className="text-[10px] px-1.5 py-0.5 rounded bg-white text-zinc-600 border border-zinc-200">
                        Wt {factor.weight}%
                      </span>
                      <span style={{ color: barColor }}>{factor.score}/100</span>
                    </div>
                  </div>
                  <div className="w-full h-1.5 rounded-full bg-zinc-200 mt-1.5 overflow-hidden">
                    <div
                      className="h-full rounded-full transition-all"
                      style={{ width: `${factor.score}%`, backgroundColor: barColor }}
                    />
                  </div>
                  <p className="text-[11px] text-zinc-600 mt-1.5">{factor.detail}</p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Timestamped Route Hazards */}
        <div className="pt-3">
          <h4 className="text-[11.5px] font-bold uppercase tracking-wider text-zinc-500 mb-2">
            Timestamped Route Hazards ({route.hazards.length})
          </h4>
          <div className="space-y-1.5">
            {route.hazards.map((h) => {
              const isHigh = h.severity === 'high';
              return (
                <div
                  key={h.id}
                  className="flex items-center justify-between gap-2 p-2.5 rounded-xl bg-[#F4F5F7] border border-zinc-200/80"
                >
                  <div className="flex items-start gap-2 min-w-0">
                    {isHigh ? (
                      <AlertTriangle className="w-4 h-4 text-[#C93636] shrink-0 mt-0.5" />
                    ) : (
                      <CheckCircle className="w-4 h-4 text-[#C96D12] shrink-0 mt-0.5" />
                    )}
                    <div className="min-w-0">
                      <p className="text-[12px] font-semibold text-zinc-950 truncate">
                        {h.title}
                      </p>
                      <p className="text-[10.5px] text-zinc-500">
                        {h.category} • <span className="font-mono-num">{h.kmMarker}</span>
                      </p>
                    </div>
                  </div>
                  <span className="inline-flex items-center gap-1 text-[10.5px] font-mono-num text-zinc-600 shrink-0">
                    <Clock className="w-3 h-3 text-zinc-400" />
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
