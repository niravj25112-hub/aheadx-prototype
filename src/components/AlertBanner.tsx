import React from 'react';
import { AlertOctagon, ThumbsDown, ThumbsUp, X } from 'lucide-react';
import type { ModeConfig } from '../types/aheadx';

interface AlertBannerProps {
  visible: boolean;
  config: ModeConfig;
  onFeedback: (useful: boolean) => void;
  onDismiss: () => void;
}

export const AlertBanner: React.FC<AlertBannerProps> = ({
  visible,
  config,
  onFeedback,
  onDismiss,
}) => {
  if (!visible) return null;

  return (
    <div className="absolute top-2 left-2.5 right-2.5 z-40 animate-[slideDown_0.24s_ease-out]">
      <div className="rounded-2xl bg-white/96 backdrop-blur-xl border border-red-200 shadow-xl shadow-black/15 p-3.5">
        <div className="flex items-start gap-2.5">
          <div className="w-9 h-9 rounded-xl bg-red-50 border border-red-200 flex items-center justify-center shrink-0 mt-0.5">
            <AlertOctagon className="w-5 h-5 text-[#C93636]" />
          </div>

          <div className="flex-1 min-w-0">
            <div className="flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider text-[#C93636]">
                <span className="w-1.5 h-1.5 rounded-full bg-[#C93636] animate-ping" />
                Live AheadX Warning • {config.alertDistance}
              </span>
              <button
                type="button"
                onClick={onDismiss}
                className="text-zinc-500 hover:text-zinc-950 p-0.5 rounded cursor-pointer"
                aria-label="Dismiss alert"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <h4 className="text-[13.5px] font-bold text-zinc-950 leading-snug mt-0.5">
              {config.alertTitle}
            </h4>
            <p className="text-[11.5px] text-zinc-600 leading-relaxed mt-1">
              {config.alertSubtitle}
            </p>
            <p className="text-[10.5px] font-mono-num text-zinc-500 mt-1">
              {config.alertLocation}
            </p>

            <div className="flex items-center justify-between gap-2 mt-2.5 pt-2 border-t border-black/[0.08]">
              <span className="text-[10.5px] text-zinc-500">Was this warning helpful?</span>
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => onFeedback(true)}
                  className="flex items-center gap-1 px-2.5 py-1 rounded-lg bg-emerald-50 hover:bg-emerald-100 text-[#168A53] border border-emerald-200 text-[11px] font-semibold transition cursor-pointer"
                >
                  <ThumbsUp className="w-3 h-3" />
                  <span>Useful</span>
                </button>
                <button
                  type="button"
                  onClick={() => onFeedback(false)}
                  className="flex items-center gap-1 px-2.5 py-1 rounded-lg bg-zinc-100 hover:bg-zinc-200/70 text-zinc-700 border border-zinc-200 text-[11px] font-semibold transition cursor-pointer"
                >
                  <ThumbsDown className="w-3 h-3" />
                  <span>Not Useful</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
