import React, { useEffect } from 'react';
import {
  MapContainer,
  Marker,
  Polyline,
  TileLayer,
  useMap,
  useMapEvents,
} from 'react-leaflet';
import L from 'leaflet';
import { Compass, Globe2, LocateFixed, Map as MapIcon, Minus, Plus } from 'lucide-react';
import type { AppMode, HazardMarker, MapLayerMode, ModeConfig, RouteOption } from '../types/aheadx';
import { createEndpointDivIcon, createHazardDivIcon } from '../utils/markerIcons';

interface SafetyMapProps {
  mode: AppMode;
  config: ModeConfig;
  layerMode: MapLayerMode;
  onToggleLayerMode: (next: MapLayerMode) => void;
  hazards: HazardMarker[];
  selectedHazardId: string | null;
  onSelectHazard: (hazard: HazardMarker) => void;
  routes: RouteOption[];
  selectedRouteId: string;
  onSelectRoute: (routeId: string) => void;
  onCenterChange: (center: [number, number]) => void;
}

const MapController: React.FC<{
  center: [number, number];
  zoom: number;
  mode: AppMode;
  onCenterChange: (center: [number, number]) => void;
}> = ({ center, zoom, mode, onCenterChange }) => {
  const map = useMap();

  const [lat, lng] = center;

  useEffect(() => {
    map.flyTo([lat, lng], zoom, {
      duration: 1.1,
      easeLinearity: 0.25,
    });
  }, [mode, lat, lng, zoom, map]);

  useEffect(() => {
    const container = map.getContainer();
    const observer = new ResizeObserver(() => {
      map.invalidateSize({ animate: false });
    });
    observer.observe(container);
    return () => observer.disconnect();
  }, [map]);

  useMapEvents({
    moveend: () => {
      const c = map.getCenter();
      onCenterChange([c.lat, c.lng]);
    },
  });

  return null;
};

const MapControlsOverlay: React.FC<{
  layerMode: MapLayerMode;
  onToggleLayerMode: (next: MapLayerMode) => void;
  center: [number, number];
  zoom: number;
  routes: RouteOption[];
  hazards: HazardMarker[];
}> = ({ layerMode, onToggleLayerMode, center, zoom, routes, hazards }) => {
  const map = useMap();

  const handleRecenter = () => {
    const points: [number, number][] = [
      ...routes.flatMap((r) => r.coordinates),
      ...hazards.map((h) => [h.lat, h.lng] as [number, number]),
    ];

    if (points.length > 0) {
      const bounds = L.latLngBounds(points);
      map.flyToBounds(bounds, {
        padding: [40, 40],
        maxZoom: zoom,
        duration: 0.9,
      });
    } else {
      map.flyTo(center, zoom, { duration: 0.8 });
    }
  };

  return (
    <>
      {/* Floating Street vs Satellite Layer Toggle */}
      <div className="absolute top-3 right-3 z-[450] flex flex-col items-end gap-2">
        <div className="flex items-center p-0.5 rounded-xl bg-white/95 backdrop-blur-md border border-black/10 shadow-md shadow-black/10">
          <button
            type="button"
            onClick={() => onToggleLayerMode('street')}
            className={`flex items-center gap-1 px-2.5 py-1.5 rounded-[10px] text-[11px] font-semibold transition cursor-pointer ${
              layerMode === 'street'
                ? 'bg-zinc-950 text-white shadow-sm'
                : 'text-zinc-600 hover:text-zinc-950'
            }`}
          >
            <MapIcon className="w-3.5 h-3.5" />
            <span>Street</span>
          </button>
          <button
            type="button"
            onClick={() => onToggleLayerMode('satellite')}
            className={`flex items-center gap-1 px-2.5 py-1.5 rounded-[10px] text-[11px] font-semibold transition cursor-pointer ${
              layerMode === 'satellite'
                ? 'bg-zinc-950 text-white shadow-sm'
                : 'text-zinc-600 hover:text-zinc-950'
            }`}
          >
            <Globe2 className="w-3.5 h-3.5" />
            <span>Satellite</span>
          </button>
        </div>

        {/* Compact Zoom & Recenter */}
        <div className="flex flex-col rounded-xl bg-white/95 backdrop-blur-md border border-black/10 shadow-md shadow-black/10 overflow-hidden">
          <button
            type="button"
            onClick={() => map.zoomIn()}
            className="w-8 h-8 flex items-center justify-center text-zinc-700 hover:bg-zinc-100 border-b border-black/[0.08] transition cursor-pointer"
            aria-label="Zoom in"
          >
            <Plus className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={() => map.zoomOut()}
            className="w-8 h-8 flex items-center justify-center text-zinc-700 hover:bg-zinc-100 border-b border-black/[0.08] transition cursor-pointer"
            aria-label="Zoom out"
          >
            <Minus className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={handleRecenter}
            className="w-8 h-8 flex items-center justify-center text-zinc-900 hover:bg-zinc-100 transition cursor-pointer"
            title="Recenter on Prototype Corridor"
            aria-label="Recenter on Prototype Corridor"
          >
            <Compass className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Prominent Floating Recenter Pill (Bottom-Left) */}
      <button
        type="button"
        onClick={handleRecenter}
        className="absolute bottom-3.5 left-3 z-[460] flex items-center gap-1.5 px-3 py-2 rounded-full bg-white/95 hover:bg-white text-zinc-950 text-[12px] font-semibold shadow-lg shadow-black/15 border border-black/10 backdrop-blur-md transition cursor-pointer active:scale-95"
        title="Recenter map to active corridor & markers"
      >
        <LocateFixed className="w-3.5 h-3.5 text-zinc-900" />
        <span>Recenter</span>
      </button>
    </>
  );
};

export const SafetyMap: React.FC<SafetyMapProps> = ({
  mode,
  config,
  layerMode,
  onToggleLayerMode,
  hazards,
  selectedHazardId,
  onSelectHazard,
  routes,
  selectedRouteId,
  onSelectRoute,
  onCenterChange,
}) => {
  const firstRoute = routes[0];
  const originCoord = firstRoute?.coordinates[0] ?? config.center;
  const destCoord =
    firstRoute?.coordinates[firstRoute.coordinates.length - 1] ?? config.center;

  return (
    <div className="relative w-full h-full">
      <MapContainer
        center={config.center}
        zoom={config.zoom}
        zoomControl={false}
        className="w-full h-full"
        attributionControl={true}
      >
        <MapController
          center={config.center}
          zoom={config.zoom}
          mode={mode}
          onCenterChange={onCenterChange}
        />

        {layerMode === 'street' ? (
          <TileLayer
            key="osm-street"
            url="https://tile.openstreetmap.org/{z}/{x}/{y}.png"
            maxZoom={19}
            keepBuffer={2}
            updateWhenZooming={false}
            className="aheadx-street-tiles"
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
          />
        ) : (
          <TileLayer
            key="esri-satellite"
            url="https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{x}/{y}"
            maxZoom={18}
            keepBuffer={2}
            updateWhenZooming={false}
            attribution="Tiles &copy; Esri &mdash; Source: Esri, Maxar, Earthstar Geographics"
          />
        )}

        {/* Render non-selected routes first, then selected route on top */}
        {[...routes]
          .sort((a, b) => (a.id === selectedRouteId ? 1 : b.id === selectedRouteId ? -1 : 0))
          .map((route) => {
            const isSelected = route.id === selectedRouteId;
            return (
              <React.Fragment key={route.id}>
                {isSelected && (
                  <Polyline
                    positions={route.coordinates}
                    pathOptions={{
                      color: route.polylineColor,
                      weight: 14,
                      opacity: 0.24,
                      lineCap: 'round',
                      lineJoin: 'round',
                    }}
                    eventHandlers={{
                      click: () => onSelectRoute(route.id),
                    }}
                  />
                )}
                <Polyline
                  positions={route.coordinates}
                  pathOptions={{
                    color: route.polylineColor,
                    weight: isSelected ? 6 : 4,
                    opacity: isSelected ? 0.96 : 0.45,
                    dashArray: isSelected ? undefined : '7 7',
                    lineCap: 'round',
                    lineJoin: 'round',
                  }}
                  eventHandlers={{
                    click: () => onSelectRoute(route.id),
                  }}
                />
              </React.Fragment>
            );
          })}

        {/* Origin & Destination Markers */}
        <Marker
          position={originCoord}
          icon={createEndpointDivIcon(
            mode === 'city' ? 'Rishihood Univ.' : 'Rishikesh',
            'origin'
          )}
          interactive={false}
        />
        <Marker
          position={destCoord}
          icon={createEndpointDivIcon(
            mode === 'city' ? 'Delhi Border' : 'Rudraprayag',
            'destination'
          )}
          interactive={false}
        />

        {/* Custom L.divIcon SVG Hazard Markers */}
        {hazards.map((hazard) => (
          <Marker
            key={hazard.id}
            position={[hazard.lat, hazard.lng]}
            icon={createHazardDivIcon(hazard, hazard.id === selectedHazardId)}
            eventHandlers={{
              click: () => onSelectHazard(hazard),
            }}
          />
        ))}

        <MapControlsOverlay
          layerMode={layerMode}
          onToggleLayerMode={onToggleLayerMode}
          center={config.center}
          zoom={config.zoom}
          routes={routes}
          hazards={hazards}
        />
      </MapContainer>
    </div>
  );
};
