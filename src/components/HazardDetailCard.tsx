import React from 'react';
import { CheckCircle2, Clock, MapPin, ThumbsUp, Users, X } from 'lucide-react';
import type { HazardMarker } from '../types/aheadx';

interface HazardDetailCardProps {
  hazard: HazardMarker | null;
  onClose: () => void;
  onConfirmStillThere: (id: string) => void;
  onMarkCleared: (id: string) => void;
}

export const HazardDetailCard: React.FC<HazardDetailCardProps> = ({
  hazard,
  onClose,
  onConfirmStillThere,
  onMarkCleared,
}) => {
  if (!hazard) return null;

  const isHigh = hazard.severity === 'high';
  const badgeStyle = hazard.cleared
    ? 'bg-[#20A464]/20 text-[#4ade80] border-[#20A464]/45'
    : isHigh
      ? 'bg-[#E5484D]/20 text-[#ff7b7f] border-[#E5484D]/45'
      : 'bg-[#F28C28]/20 text-[#ffb35c] border-[#F28C28]/45';

  const badgeLabel = hazard.cleared
    ? 'Cleared'
    : isHigh
      ? 'High Risk'
      : 'Caution / Moderate';

  return (
    <div className="absolute left-3 right-3 bottom-3 z-[480] animate-[fadeIn_0.16s_ease-out]">
      <div className="rounded-2xl bg-[#081525]/96 backdrop-blur-xl border border-white/15 shadow-2xl shadow-black/75 p-3.5">
        <div className="flex items-start justify-between gap-2">
          <div className="flex flex-wrap items-center gap-1.5">
            <span
              className={`inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-bold border ${badgeStyle}`}
            >
              {badgeLabel}
            </span>
            <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-semibold bg-white/8 text-slate-200 border border-white/10">
              {hazard.category}
            </span>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="text-slate-400 hover:text-white p-1 rounded-lg hover:bg-white/10 transition cursor-pointer"
            aria-label="Close hazard details"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <h3 className="text-[14px] font-bold text-white mt-2 leading-snug">
          {hazard.title}
        </h3>
        <p className="text-[12px] text-slate-300 mt-1 leading-relaxed">
          {hazard.description}
        </p>

        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 mt-2.5 text-[10.5px] text-slate-400">
          <span className="inline-flex items-center gap-1">
            <MapPin className="w-3 h-3 text-[#4da3ff]" />
            {hazard.locationName}
          </span>
          <span className="inline-flex items-center gap-1">
            <Clock className="w-3 h-3" />
            {hazard.reportedAt}
          </span>
          <span className="inline-flex items-center gap-1 font-mono-num text-slate-300">
            <Users className="w-3 h-3 text-[#F28C28]" />
            {hazard.confirmations} confirmed
          </span>
        </div>

        <div className="grid grid-cols-2 gap-2 mt-3 pt-2.5 border-t border-white/10">
          <button
            type="button"
            disabled={hazard.cleared}
            onClick={() => onConfirmStillThere(hazard.id)}
            className="flex items-center justify-center gap-1.5 py-2 px-3 rounded-xl bg-[#1769E0] hover:bg-[#1d75f5] disabled:opacity-40 text-white text-[12px] font-semibold transition cursor-pointer active:scale-[0.98]"
          >
            <ThumbsUp className="w-3.5 h-3.5" />
            <span>Still There (+1)</span>
          </button>

          <button
            type="button"
            disabled={hazard.cleared}
            onClick={() => onMarkCleared(hazard.id)}
            className="flex items-center justify-center gap-1.5 py-2 px-3 rounded-xl bg-[#20A464]/18 hover:bg-[#20A464]/28 disabled:opacity-40 text-[#4ade80] border border-[#20A464]/45 text-[12px] font-semibold transition cursor-pointer active:scale-[0.98]"
          >
            <CheckCircle2 className="w-3.5 h-3.5" />
            <span>{hazard.cleared ? 'Marked Cleared' : 'Cleared'}</span>
          </button>
        </div>
      </div>
    </div>
  );
};
