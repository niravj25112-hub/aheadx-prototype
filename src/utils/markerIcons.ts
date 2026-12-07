import L from 'leaflet';
import type { HazardCategory, HazardMarker } from '../types/aheadx';

const CATEGORY_SVG_PATHS: Record<HazardCategory, string> = {
  // City categories
  Accidents:
    '<path d="M5 11l1.5-4.5A2 2 0 0 1 8.4 5h7.2a2 2 0 0 1 1.9 1.5L19 11M4 11h16v5a1 1 0 0 1-1 1h-1a1 1 0 0 1-1-1v-1H7v1a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1v-5z"/><circle cx="7.5" cy="13.5" r="1"/><circle cx="16.5" cy="13.5" r="1"/><path d="M12 2v2M8 3l1 1.5M16 3l-1 1.5"/>',
  Waterlogging:
    '<path d="M3 15c1.5 1.2 3 1.2 4.5 0s3-1.2 4.5 0 3 1.2 4.5 0 3-1.2 4.5 0"/><path d="M3 19c1.5 1.2 3 1.2 4.5 0s3-1.2 4.5 0 3 1.2 4.5 0 3-1.2 4.5 0"/><path d="M12 3.5C12 3.5 8 8 8 10.5a4 4 0 0 0 8 0C16 8 12 3.5 12 3.5z"/>',
  Potholes:
    '<path d="M3 16h4l2 3h6l2-3h4"/><path d="M7 16c1-2.5 3-3.5 5-3.5s4 1 5 3.5"/><path d="M12 5v5m0 0l-2-2m2 2l2-2"/>',
  'Road Closures':
    '<circle cx="12" cy="12" r="8"/><path d="M7 12h10"/>',
  'Unsafe Driving Zone':
    '<path d="M12 3L2 20h20L12 3z"/><path d="M12 9v5"/><circle cx="12" cy="17" r="0.8" fill="currentColor"/>',

  // Hills categories
  'Landslide/Road Washout':
    '<path d="M3 20L9 7l4 6 3-4 5 11H3z"/><circle cx="17" cy="6" r="1.5"/><circle cx="19.5" cy="10" r="1.2"/><circle cx="14" cy="4.5" r="1"/>',
  'Shooting Stones':
    '<path d="M4 20l4-14 3 4 2-6 7 16"/><circle cx="15" cy="6" r="1.6"/><circle cx="18" cy="11" r="1.3"/><circle cx="12" cy="11" r="1.1"/>',
  'Dense Fog Zone':
    '<path d="M4 10h16M6 14h12M3 18h18"/><path d="M7 7a4 4 0 0 1 7.5-1.5A3 3 0 0 1 18 8.5"/>',
  'Black Ice/Slippery Curve':
    '<path d="M12 3v18M5.5 6.5l13 11M18.5 6.5l-13 11"/><path d="M9 5l3 2 3-2M9 19l3-2 3 2"/>',
  'Single-Lane Bottleneck':
    '<path d="M5 4v5l4 3v8M19 4v5l-4 3v8"/><path d="M12 7v10m0-10l-2 2m2-2l2 2"/>',
};

export function createHazardDivIcon(hazard: HazardMarker, isSelected: boolean): L.DivIcon {
  const isHigh = hazard.severity === 'high';
  const accentColor = hazard.cleared
    ? '#20A464'
    : isHigh
      ? '#E5484D'
      : '#F28C28';

  const size = isSelected ? 42 : 34;
  const iconSvg = CATEGORY_SVG_PATHS[hazard.category] || CATEGORY_SVG_PATHS['Unsafe Driving Zone'];

  const pulseHtml =
    isHigh && !hazard.cleared
      ? `<span class="marker-pulse-ring" style="position:absolute;inset:-4px;border-radius:9999px;border:2px solid ${accentColor};pointer-events:none;"></span>`
      : '';

  const selectedRing = isSelected
    ? `box-shadow: 0 0 0 3px #ffffff, 0 6px 18px rgba(0,0,0,0.65); transform: scale(1.08);`
    : `box-shadow: 0 4px 12px rgba(0,0,0,0.55);`;

  const html = `
    <div style="position:relative;width:${size}px;height:${size}px;display:flex;align-items:center;justify-content:center;${hazard.cleared ? 'opacity:0.55;' : ''}">
      ${pulseHtml}
      <div style="
        width:${size}px;
        height:${size}px;
        border-radius:9999px;
        background:#081525;
        border:2.5px solid ${accentColor};
        display:flex;
        align-items:center;
        justify-content:center;
        color:${accentColor};
        transition:transform 0.15s ease;
        ${selectedRing}
      ">
        <svg width="${isSelected ? 20 : 16}" height="${isSelected ? 20 : 16}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round">
          ${iconSvg}
        </svg>
      </div>
    </div>
  `;

  return L.divIcon({
    className: 'aheadx-div-icon',
    html,
    iconSize: [size, size],
    iconAnchor: [size / 2, size / 2],
  });
}

export function createEndpointDivIcon(label: string, type: 'origin' | 'destination'): L.DivIcon {
  const dotColor = type === 'origin' ? '#1769E0' : '#20A464';
  const html = `
    <div style="display:flex;flex-direction:column;align-items:center;transform:translate(-50%,-85%);pointer-events:none;">
      <div style="
        background:#081525;
        color:#f8fafc;
        border:1px solid rgba(255,255,255,0.22);
        font-size:10px;
        font-weight:700;
        padding:2px 7px;
        border-radius:9999px;
        white-space:nowrap;
        box-shadow:0 3px 10px rgba(0,0,0,0.5);
        margin-bottom:3px;
      ">${label}</div>
      <div style="
        width:13px;
        height:13px;
        border-radius:9999px;
        background:${dotColor};
        border:2.5px solid #ffffff;
        box-shadow:0 2px 8px rgba(0,0,0,0.6);
      "></div>
    </div>
  `;

  return L.divIcon({
    className: 'aheadx-div-icon',
    html,
    iconSize: [14, 14],
    iconAnchor: [7, 7],
  });
}
