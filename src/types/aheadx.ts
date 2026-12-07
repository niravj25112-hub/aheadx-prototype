export type AppMode = 'city' | 'hills';

export type MapLayerMode = 'street' | 'satellite';

export type HazardSeverity = 'low' | 'high';

export type CityHazardCategory =
  | 'Accidents'
  | 'Waterlogging'
  | 'Potholes'
  | 'Road Closures'
  | 'Unsafe Driving Zone';

export type HillsHazardCategory =
  | 'Landslide/Road Washout'
  | 'Shooting Stones'
  | 'Dense Fog Zone'
  | 'Black Ice/Slippery Curve'
  | 'Single-Lane Bottleneck';

export type HazardCategory = CityHazardCategory | HillsHazardCategory;

export interface HazardMarker {
  id: string;
  mode: AppMode;
  category: HazardCategory;
  title: string;
  description: string;
  locationName: string;
  lat: number;
  lng: number;
  severity: HazardSeverity;
  confirmations: number;
  reportedAt: string;
  source: string;
  cleared?: boolean;
}

export interface RouteFactor {
  label: string;
  weight: number; // percentage e.g. 35
  score: number; // 0-100
  detail: string;
}

export interface RouteHazardItem {
  id: string;
  title: string;
  category: HazardCategory;
  timeAgo: string;
  severity: HazardSeverity;
  kmMarker: string;
}

export interface RouteOption {
  id: string;
  mode: AppMode;
  name: string;
  badgeLabel: string;
  corridorSummary: string;
  duration: string;
  distance: string;
  riskScore: number;
  riskLevel: 'High Risk' | 'Moderate Risk' | 'Low Risk';
  confidence: 'High Confidence' | 'Moderate Confidence';
  confidencePct: number;
  polylineColor: string;
  coordinates: [number, number][];
  factors: RouteFactor[];
  hazards: RouteHazardItem[];
  googleMapsUrl: string;
}

export interface QueuedReport {
  id: string;
  mode: AppMode;
  category: HazardCategory;
  severity: HazardSeverity;
  lat: number;
  lng: number;
  createdAt: string;
}

export interface ModeConfig {
  mode: AppMode;
  label: string;
  shortLabel: string;
  center: [number, number];
  zoom: number;
  origin: string;
  destination: string;
  categories: HazardCategory[];
  alertTitle: string;
  alertSubtitle: string;
  alertLocation: string;
  alertDistance: string;
}
