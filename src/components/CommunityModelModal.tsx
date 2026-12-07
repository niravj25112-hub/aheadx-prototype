import React from 'react';
import {
  Award,
  CheckCircle2,
  Database,
  LineChart,
  ShieldCheck,
  TrendingUp,
  UploadCloud,
  X,
} from 'lucide-react';

interface CommunityModelModalProps {
  isOpen: boolean;
  onClose: () => void;
  sessionContributions: number;
  totalObservations: number;
  onOpenReport: () => void;
}

const FLYWHEEL_STEPS = [
  {
    step: '1',
    title: 'Contribute',
    detail:
      'Users submit road observations through the AheadX app, manually or through permitted data collection.',
    icon: UploadCloud,
  },
  {
    step: '2',
    title: 'Verify',
    detail:
      'Algorithms validate location, timestamps, evidence, duplicates and report accuracy.',
    icon: ShieldCheck,
  },
  {
    step: '3',
    title: 'Evaluate',
    detail:
      'Each contributor earns a quality score based on accuracy, consistency and usefulness.',
    icon: LineChart,
  },
  {
    step: '4',
    title: 'Reward',
    detail:
      'Reliable contributors unlock credits and discounted subscriptions.',
    icon: Award,
  },
  {
    step: '5',
    title: 'Improve',
    detail:
      'Verified observations strengthen road coverage and support better risk intelligence.',
    icon: TrendingUp,
  },
];

const LEAN_CANVAS_ROWS = [
  {
    section: 'Solution',
    content: 'Community-powered road-risk data collection and verification',
  },
  {
    section: 'Revenue streams',
    content: 'Subscriptions, government contracts, fleet subscriptions',
  },
  {
    section: 'Channels',
    content: 'Mobile app, contributor network, government partnerships',
  },
  {
    section: 'Key metrics',
    content: 'Verified contributions, contributor retention, cost per verified record',
  },
  {
    section: 'Unfair advantage (potential)',
    content: 'Growing India-specific database of verified road-risk observations',
  },
];

export const CommunityModelModal: React.FC<CommunityModelModalProps> = ({
  isOpen,
  onClose,
  sessionContributions,
  totalObservations,
  onOpenReport,
}) => {
  if (!isOpen) return null;

  const qualityScore = Math.min(98, 84 + sessionContributions * 3);
  const progressTarget = 5;
  const progressPct = Math.min(100, Math.round((sessionContributions / progressTarget) * 100));

  return (
    <div className="absolute inset-0 z-[700] bg-black/40 backdrop-blur-sm flex items-end sm:items-center justify-center p-2.5">
      <div className="w-full max-h-[90%] overflow-y-auto rounded-2xl bg-white border border-black/10 shadow-2xl p-4 text-zinc-900">
        {/* Header */}
        <div className="flex items-start justify-between gap-2 pb-3 border-b border-black/[0.08]">
          <div>
            <span className="text-[10px] font-semibold uppercase tracking-wider text-zinc-500">
              Community-Powered Road Intelligence
            </span>
            <h3 className="text-[15px] font-bold text-zinc-950 mt-0.5 leading-snug">
              Every road user becomes a data contributor.
            </h3>
            <p className="text-[11.5px] text-zinc-600 mt-1 leading-relaxed">
              AheadX incentivises users to submit accurate road observations, creating a
              continuously updated road-risk database.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-lg bg-zinc-100 hover:bg-zinc-200 text-zinc-600 cursor-pointer shrink-0"
            aria-label="Close community model modal"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Contribute Section & Current Contributions */}
        <div className="mt-3 p-3 rounded-xl bg-[#F4F5F7] border border-zinc-200/80 space-y-2.5">
          <div className="flex items-center justify-between gap-2">
            <span className="text-[10.5px] font-bold uppercase tracking-wider text-zinc-500">
              Contribute &amp; Current Contributions
            </span>
            <span className="font-mono-num text-[11px] font-bold text-[#168A53]">
              Quality: {qualityScore}/100
            </span>
          </div>

          <div className="grid grid-cols-2 gap-2">
            <div className="rounded-lg bg-white border border-zinc-200/80 p-2.5">
              <p className="text-[10px] font-medium text-zinc-500">
                Your Contributions
              </p>
              <p className="font-mono-num text-[20px] font-extrabold text-zinc-950 leading-tight mt-0.5">
                {sessionContributions}
              </p>
              <p className="text-[9.5px] text-zinc-500 mt-0.5">
                Reports &amp; confirmations
              </p>
            </div>

            <div className="rounded-lg bg-white border border-zinc-200/80 p-2.5">
              <p className="text-[10px] font-medium text-zinc-500">
                Current Observations
              </p>
              <p className="font-mono-num text-[20px] font-extrabold text-zinc-950 leading-tight mt-0.5">
                {totalObservations}
              </p>
              <p className="text-[9.5px] text-zinc-500 mt-0.5">
                Active in road database
              </p>
            </div>
          </div>

          <div>
            <div className="flex items-center justify-between text-[10px] text-zinc-600 mb-1">
              <span>Contributor tier progress</span>
              <span className="font-mono-num font-semibold">
                {Math.min(sessionContributions, progressTarget)}/{progressTarget} verified
              </span>
            </div>
            <div className="w-full h-1.5 rounded-full bg-zinc-200 overflow-hidden">
              <div
                className="h-full rounded-full bg-[#168A53] transition-all"
                style={{ width: `${progressPct}%` }}
              />
            </div>
          </div>

          <button
            type="button"
            onClick={() => {
              onClose();
              onOpenReport();
            }}
            className="w-full py-2 px-3 rounded-xl bg-zinc-950 hover:bg-zinc-800 text-white text-[12px] font-bold flex items-center justify-center gap-1.5 transition cursor-pointer active:scale-[0.99]"
          >
            <UploadCloud className="w-3.5 h-3.5" />
            <span>Contribute Road Observation (+1)</span>
          </button>
        </div>

        {/* 5-Step Verification & Reward Loop */}
        <div className="py-3 border-b border-black/[0.08]">
          <h4 className="text-[11px] font-bold uppercase tracking-wider text-zinc-500 mb-2">
            How the Contributor Loop Works
          </h4>
          <div className="space-y-1.5">
            {FLYWHEEL_STEPS.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.step}
                  className="flex items-start gap-2.5 p-2.5 rounded-xl bg-[#F4F5F7] border border-zinc-200/70"
                >
                  <div className="w-6 h-6 rounded-lg bg-white border border-zinc-200 flex items-center justify-center text-zinc-900 shrink-0 mt-0.5">
                    <Icon className="w-3.5 h-3.5" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-[12px] font-bold text-zinc-950">
                      <span className="font-mono-num text-zinc-400 mr-1">
                        {item.step}.
                      </span>
                      {item.title}
                    </p>
                    <p className="text-[11px] text-zinc-600 leading-relaxed mt-0.5">
                      {item.detail}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Pricing Visual */}
        <div className="py-3 border-b border-black/[0.08]">
          <h4 className="text-[11px] font-bold uppercase tracking-wider text-zinc-500 mb-2">
            Subscription &amp; Contributor Pricing
          </h4>
          <div className="grid grid-cols-2 gap-2">
            {/* Standard User */}
            <div className="rounded-xl p-3 bg-[#F4F5F7] border border-zinc-200 flex flex-col justify-between">
              <div>
                <p className="text-[10px] font-bold uppercase tracking-wider text-zinc-500">
                  Standard User
                </p>
                <div className="mt-1.5 flex items-baseline gap-1">
                  <span className="font-mono-num text-[22px] font-extrabold text-zinc-950 leading-none">
                    ₹399
                  </span>
                </div>
                <p className="text-[10.5px] text-zinc-500 mt-1">Per month</p>
              </div>
              <div className="mt-2.5 pt-2 border-t border-zinc-200/80 text-[10px] text-zinc-600">
                Full route risk intelligence
              </div>
            </div>

            {/* Contributor Price */}
            <div className="rounded-xl p-3 bg-zinc-950 text-white border border-zinc-900 flex flex-col justify-between relative overflow-hidden">
              <div>
                <div className="flex items-center justify-between gap-1">
                  <p className="text-[10px] font-bold uppercase tracking-wider text-zinc-400">
                    Contributor Price
                  </p>
                  <span className="px-1.5 py-0.5 rounded bg-[#168A53] text-white text-[9px] font-bold font-mono-num">
                    -35%
                  </span>
                </div>
                <div className="mt-1.5 flex items-baseline gap-1">
                  <span className="font-mono-num text-[22px] font-extrabold text-white leading-none">
                    ₹259
                  </span>
                </div>
                <p className="text-[10.5px] text-zinc-400 mt-1">Per month</p>
              </div>
              <div className="mt-2.5 pt-2 border-t border-white/15 flex items-center gap-1 text-[10px] text-emerald-400 font-medium">
                <CheckCircle2 className="w-3 h-3 shrink-0" />
                <span>Verified contributor rate</span>
              </div>
            </div>
          </div>
          <p className="text-[10px] text-zinc-500 mt-2 leading-relaxed">
            Illustrative pricing. Discount eligibility depends on verified contribution
            performance.
          </p>
        </div>

        {/* Lean Canvas & Pilot Validation Model */}
        <div className="pt-3 space-y-2.5">
          <div className="flex items-center gap-1.5">
            <Database className="w-3.5 h-3.5 text-zinc-700" />
            <h4 className="text-[11px] font-bold uppercase tracking-wider text-zinc-500">
              Lean Canvas &amp; Pilot Model
            </h4>
          </div>

          <div className="rounded-xl bg-[#F4F5F7] border border-zinc-200/80 p-3">
            <p className="text-[11px] text-zinc-700 leading-relaxed">
              Instead of relying entirely on expensive manual data collection, AheadX builds
              a distributed network of road users who contribute real-world observations. Our
              verification engine filters unreliable data and rewards accurate contributors,
              helping us scale road-risk intelligence while potentially reducing data
              acquisition costs.
            </p>
            <div className="mt-2 pt-2 border-t border-zinc-200/80 flex items-center justify-between gap-2">
              <span className="text-[10px] font-semibold uppercase tracking-wider text-zinc-500">
                Pilot Validation Metric
              </span>
              <span className="text-[10.5px] font-semibold text-zinc-950 text-right">
                Cost per unique, verified road observation
              </span>
            </div>
          </div>

          <div className="rounded-xl border border-zinc-200 overflow-hidden">
            {LEAN_CANVAS_ROWS.map((row, idx) => (
              <div
                key={row.section}
                className={`px-3 py-2 flex flex-col gap-0.5 ${
                  idx !== LEAN_CANVAS_ROWS.length - 1 ? 'border-b border-zinc-200/80' : ''
                } ${idx % 2 === 0 ? 'bg-white' : 'bg-[#F4F5F7]'}`}
              >
                <span className="text-[10px] font-bold uppercase tracking-wider text-zinc-500">
                  {row.section}
                </span>
                <span className="text-[11.5px] font-medium text-zinc-900">
                  {row.content}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
