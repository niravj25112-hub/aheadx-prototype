import React from 'react';
import {
  AlertTriangle,
  Car,
  CloudFog,
  Construction,
  Droplets,
  Layers,
  Mountain,
  Snowflake,
  Ban,
  ArrowLeftRight,
} from 'lucide-react';
import type { HazardCategory, HazardMarker } from '../types/aheadx';

interface CategoryFilterBarProps {
  categories: HazardCategory[];
  selectedCategory: HazardCategory | 'All';
  onSelectCategory: (cat: HazardCategory | 'All') => void;
  hazards: HazardMarker[];
}

const CATEGORY_ICON_MAP: Record<HazardCategory, React.ReactNode> = {
  Accidents: <Car className="w-3.5 h-3.5" />,
  Waterlogging: <Droplets className="w-3.5 h-3.5" />,
  Potholes: <Construction className="w-3.5 h-3.5" />,
  'Road Closures': <Ban className="w-3.5 h-3.5" />,
  'Unsafe Driving Zone': <AlertTriangle className="w-3.5 h-3.5" />,
  'Landslide/Road Washout': <Mountain className="w-3.5 h-3.5" />,
  'Shooting Stones': <AlertTriangle className="w-3.5 h-3.5" />,
  'Dense Fog Zone': <CloudFog className="w-3.5 h-3.5" />,
  'Black Ice/Slippery Curve': <Snowflake className="w-3.5 h-3.5" />,
  'Single-Lane Bottleneck': <ArrowLeftRight className="w-3.5 h-3.5" />,
};

export const CategoryFilterBar: React.FC<CategoryFilterBarProps> = ({
  categories,
  selectedCategory,
  onSelectCategory,
  hazards,
}) => {
  const activeCount = hazards.filter((h) => !h.cleared).length;

  return (
    <div className="relative z-20 bg-[#081525]/85 backdrop-blur-md border-b border-white/8 px-3 py-2">
      <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar">
        <button
          type="button"
          onClick={() => onSelectCategory('All')}
          className={`flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-semibold whitespace-nowrap border transition cursor-pointer shrink-0 ${
            selectedCategory === 'All'
              ? 'bg-[#1769E0] text-white border-[#1769E0] shadow-sm shadow-[#1769E0]/30'
              : 'bg-white/5 text-slate-300 border-white/10 hover:bg-white/10'
          }`}
        >
          <Layers className="w-3 h-3" />
          <span>All Hazards</span>
          <span className="font-mono-num text-[10px] opacity-85">({activeCount})</span>
        </button>

        {categories.map((cat) => {
          const count = hazards.filter((h) => h.category === cat && !h.cleared).length;
          const active = selectedCategory === cat;
          return (
            <button
              key={cat}
              type="button"
              onClick={() => onSelectCategory(active ? 'All' : cat)}
              className={`flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-medium whitespace-nowrap border transition cursor-pointer shrink-0 ${
                active
                  ? 'bg-[#1769E0] text-white border-[#1769E0] shadow-sm shadow-[#1769E0]/30'
                  : 'bg-white/5 text-slate-300 border-white/10 hover:bg-white/10'
              }`}
            >
              {CATEGORY_ICON_MAP[cat]}
              <span>{cat}</span>
              <span className="font-mono-num text-[10px] opacity-75">({count})</span>
            </button>
          );
        })}
      </div>
    </div>
  );
};
