import { useCallback, useEffect, useMemo, useState } from 'react';
import { ExternalLink, CheckCircle2, Info } from 'lucide-react';
import {
  INITIAL_HAZARDS,
  MODE_CONFIGS,
  ROUTES,
} from './data/aheadxData';
import type {
  AppMode,
  HazardCategory,
  HazardMarker,
  HazardSeverity,
  MapLayerMode,
  QueuedReport,
  RouteOption,
} from './types/aheadx';
import { TopHeader } from './components/TopHeader';
import { CategoryFilterBar } from './components/CategoryFilterBar';
import { SafetyMap } from './components/SafetyMap';
import { HazardDetailCard } from './components/HazardDetailCard';
import { RouteComparisonSheet } from './components/RouteComparisonSheet';
import { ScoreBreakdownModal } from './components/ScoreBreakdownModal';
import { ReportDrawer } from './components/ReportDrawer';
import { AlertBanner } from './components/AlertBanner';
import { CommunityModelModal } from './components/CommunityModelModal';

interface ToastMessage {
  id: number;
  text: string;
  tone: 'info' | 'success' | 'warning';
  actionUrl?: string;
  actionLabel?: string;
}

const OFFLINE_QUEUE_KEY = 'aheadx_offline_queue_v1';
const OFFLINE_PACK_KEY = 'aheadx_hills_pack_v1';

export function App() {
  const [mode, setMode] = useState<AppMode>('city');
  const [layerMode, setLayerMode] = useState<MapLayerMode>('street');
  const [isFullscreen, setIsFullscreen] = useState(false);

  const [hazards, setHazards] = useState<HazardMarker[]>(INITIAL_HAZARDS);
  const [selectedCategory, setSelectedCategory] = useState<HazardCategory | 'All'>('All');
  const [selectedHazardId, setSelectedHazardId] = useState<string | null>(null);

  const [selectedRouteByMode, setSelectedRouteByMode] = useState<Record<AppMode, string>>({
    city: 'city-route-b',
    hills: 'hills-route-bypass',
  });

  const [isSheetExpanded, setIsSheetExpanded] = useState(true);
  const [scoreModalRoute, setScoreModalRoute] = useState<RouteOption | null>(null);
  const [isCommunityOpen, setIsCommunityOpen] = useState(false);
  const [sessionContributions, setSessionContributions] = useState(0);
  const [isReportOpen, setIsReportOpen] = useState(false);
  const [isOfflineZone, setIsOfflineZone] = useState(false);
  const [alertVisible, setAlertVisible] = useState(false);
  const [mapCenter, setMapCenter] = useState<[number, number]>(MODE_CONFIGS.city.center);

  const [queuedReports, setQueuedReports] = useState<QueuedReport[]>(() => {
    try {
      const raw = localStorage.getItem(OFFLINE_QUEUE_KEY);
      return raw ? (JSON.parse(raw) as QueuedReport[]) : [];
    } catch {
      return [];
    }
  });

  const [offlinePackCached, setOfflinePackCached] = useState<boolean>(() => {
    try {
      return localStorage.getItem(OFFLINE_PACK_KEY) === 'true';
    } catch {
      return false;
    }
  });

  const [toast, setToast] = useState<ToastMessage | null>(null);

  const showToast = useCallback(
    (
      text: string,
      tone: ToastMessage['tone'] = 'info',
      actionUrl?: string,
      actionLabel?: string
    ) => {
      const id = Date.now();
      setToast({ id, text, tone, actionUrl, actionLabel });
    },
    []
  );

  useEffect(() => {
    if (!toast) return;
    const timer = setTimeout(() => {
      setToast((prev) => (prev?.id === toast.id ? null : prev));
    }, 4200);
    return () => clearTimeout(timer);
  }, [toast]);

  useEffect(() => {
    try {
      localStorage.setItem(OFFLINE_QUEUE_KEY, JSON.stringify(queuedReports));
    } catch {
      // ignore storage quota errors
    }
  }, [queuedReports]);

  const config = MODE_CONFIGS[mode];
  const modeRoutes = useMemo(
    () => ROUTES.filter((r) => r.mode === mode),
    [mode]
  );

  const modeHazards = useMemo(
    () => hazards.filter((h) => h.mode === mode),
    [hazards, mode]
  );

  const visibleHazards = useMemo(
    () =>
      selectedCategory === 'All'
        ? modeHazards
        : modeHazards.filter((h) => h.category === selectedCategory),
    [modeHazards, selectedCategory]
  );

  const selectedHazard = useMemo(
    () => hazards.find((h) => h.id === selectedHazardId) ?? null,
    [hazards, selectedHazardId]
  );

  const handleModeChange = (nextMode: AppMode) => {
    if (nextMode === mode) return;
    setMode(nextMode);
    setSelectedCategory('All');
    setSelectedHazardId(null);
    setAlertVisible(false);
    setMapCenter(MODE_CONFIGS[nextMode].center);
  };

  const handleConfirmStillThere = (id: string) => {
    setHazards((prev) =>
      prev.map((h) =>
        h.id === id ? { ...h, confirmations: h.confirmations + 1, reportedAt: 'Just now' } : h
      )
    );
    setSessionContributions((c) => c + 1);
    showToast('Confirmed hazard is still active (+1)', 'info');
  };

  const handleMarkCleared = (id: string) => {
    setHazards((prev) =>
      prev.map((h) => (h.id === id ? { ...h, cleared: true } : h))
    );
    showToast('Hazard marked as cleared. Thank you!', 'success');
  };

  const handleSubmitReport = (category: HazardCategory, severity: HazardSeverity) => {
    const jitterLat = (Math.random() - 0.5) * 0.012;
    const jitterLng = (Math.random() - 0.5) * 0.012;
    const lat = Number((mapCenter[0] + jitterLat).toFixed(5));
    const lng = Number((mapCenter[1] + jitterLng).toFixed(5));

    if (mode === 'hills' && isOfflineZone) {
      const queued: QueuedReport = {
        id: `q-${Date.now()}`,
        mode,
        category,
        severity,
        lat,
        lng,
        createdAt: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      };
      setQueuedReports((prev) => [...prev, queued]);
      setIsReportOpen(false);
      showToast('No network — report queued locally for Sync Now.', 'warning');
      return;
    }

    const newMarker: HazardMarker = {
      id: `user-${Date.now()}`,
      mode,
      category,
      title: `${category} Reported`,
      description: `Live driver report submitted with ${severity.toUpperCase()} severity.`,
      locationName:
        mode === 'city' ? 'NH-44 Corridor (Live Pin)' : 'NH-7 Uttarakhand (Live Pin)',
      lat,
      lng,
      severity,
      confirmations: 1,
      reportedAt: 'Just now',
      source: 'You (Live Report)',
    };

    setHazards((prev) => [newMarker, ...prev]);
    setSessionContributions((c) => c + 1);
    setSelectedCategory('All');
    setSelectedHazardId(newMarker.id);
    setIsReportOpen(false);
    showToast(`Published ${category} alert to live map!`, 'success');
  };

  const handleSyncNow = () => {
    if (queuedReports.length === 0) return;
    const syncedMarkers: HazardMarker[] = queuedReports.map((q) => ({
      id: `synced-${q.id}`,
      mode: q.mode,
      category: q.category,
      title: `${q.category} (Synced)`,
      description: `Store-and-forward report captured offline at ${q.createdAt} and synced to AheadX.`,
      locationName: q.mode === 'hills' ? 'NH-7 No-Network Zone' : 'NH-44 Corridor',
      lat: q.lat,
      lng: q.lng,
      severity: q.severity,
      confirmations: 1,
      reportedAt: 'Synced just now',
      source: 'Offline Store-and-Forward',
    }));

    const count = queuedReports.length;
    setHazards((prev) => [...syncedMarkers, ...prev]);
    setQueuedReports([]);
    setIsOfflineZone(false);
    showToast(`Synced ${count} offline report${count > 1 ? 's' : ''} to live map!`, 'success');
  };

  const handleDownloadOfflinePack = () => {
    if (offlinePackCached) {
      showToast('Offline Safety Pack (1.2 MB) is already cached locally.', 'info');
      return;
    }
    try {
      localStorage.setItem(OFFLINE_PACK_KEY, 'true');
    } catch {
      // ignore
    }
    setOfflinePackCached(true);
    showToast('Downloaded Offline Safety Pack (1.2 MB) for Rishikesh → Rudraprayag.', 'success');
  };

  const handleStartSaferRoute = (route: RouteOption) => {
    showToast(
      `Handing off ${route.name.split(' (')[0]} (${route.riskScore}/100) to Google Maps...`,
      'success',
      route.googleMapsUrl,
      'Open Maps'
    );
  };

  const handleAlertFeedback = (useful: boolean) => {
    setAlertVisible(false);
    showToast(
      useful
        ? 'Feedback logged: Alert marked Useful. Thank you!'
        : 'Feedback logged: Alert marked Not Useful. Calibrating threshold.',
      'info'
    );
  };

  return (
    <div className="min-h-[100dvh] w-full bg-[#F3F4F6] flex items-center justify-center md:p-4 overflow-hidden">
      {/* Responsive 430px Mobile Device Shell on Desktop (with Fullscreen Toggle) & 100dvh on Phones */}
      <div
        className={`relative flex flex-col bg-white overflow-hidden transition-all duration-300 ${
          isFullscreen
            ? 'w-full h-[100dvh] rounded-none border-0'
            : 'w-full h-[100dvh] md:w-[430px] md:h-[min(880px,94dvh)] md:rounded-[34px] md:border md:border-black/10 md:shadow-[0_24px_70px_rgba(0,0,0,0.14)]'
        }`}
      >
        {/* Top Header */}
        <TopHeader
          mode={mode}
          onModeChange={handleModeChange}
          queuedCount={queuedReports.length}
          onSyncNow={handleSyncNow}
          onSimulateAlert={() => setAlertVisible(true)}
          onOpenCommunity={() => setIsCommunityOpen(true)}
          isFullscreen={isFullscreen}
          onToggleFullscreen={() => setIsFullscreen((f) => !f)}
        />

        {/* Horizontal Scrollable Hazard Category Filter Bar */}
        <CategoryFilterBar
          categories={config.categories}
          selectedCategory={selectedCategory}
          onSelectCategory={setSelectedCategory}
          hazards={modeHazards}
        />

        {/* Interactive Map Viewport */}
        <main className="relative flex-1 min-h-0">
          <SafetyMap
            mode={mode}
            config={config}
            layerMode={layerMode}
            onToggleLayerMode={setLayerMode}
            hazards={visibleHazards}
            selectedHazardId={selectedHazardId}
            onSelectHazard={(h) => setSelectedHazardId(h.id)}
            routes={modeRoutes}
            selectedRouteId={selectedRouteByMode[mode]}
            onSelectRoute={(routeId) =>
              setSelectedRouteByMode((prev) => ({ ...prev, [mode]: routeId }))
            }
            onCenterChange={setMapCenter}
          />

          {/* Slide-Down Simulate Alert Banner */}
          <AlertBanner
            visible={alertVisible}
            config={config}
            onFeedback={handleAlertFeedback}
            onDismiss={() => setAlertVisible(false)}
          />

          {/* Tapped Hazard Marker Detail Card */}
          <HazardDetailCard
            hazard={selectedHazard}
            onClose={() => setSelectedHazardId(null)}
            onConfirmStillThere={handleConfirmStillThere}
            onMarkCleared={handleMarkCleared}
          />

          {/* Floating + Report Button & 5-Second Drawer */}
          <ReportDrawer
            mode={mode}
            categories={config.categories}
            isOpen={isReportOpen}
            onOpen={() => {
              setSelectedHazardId(null);
              setIsReportOpen(true);
            }}
            onClose={() => setIsReportOpen(false)}
            isOfflineZone={isOfflineZone}
            onToggleOfflineZone={setIsOfflineZone}
            onSubmitReport={handleSubmitReport}
          />

          {/* Toast Notification */}
          {toast && (
            <div className="absolute top-3 left-3 right-14 z-[600] pointer-events-none">
              <div className="pointer-events-auto inline-flex items-center gap-2 px-3 py-2 rounded-xl bg-white/95 backdrop-blur-md border border-black/10 shadow-lg text-[11.5px] font-medium text-zinc-900 max-w-full">
                {toast.tone === 'success' ? (
                  <CheckCircle2 className="w-4 h-4 text-[#168A53] shrink-0" />
                ) : (
                  <Info
                    className={`w-4 h-4 shrink-0 ${
                      toast.tone === 'warning' ? 'text-[#C96D12]' : 'text-zinc-700'
                    }`}
                  />
                )}
                <span className="leading-snug">{toast.text}</span>
                {toast.actionUrl && (
                  <a
                    href={toast.actionUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-zinc-950 text-white text-[10.5px] font-bold shrink-0 hover:bg-zinc-800"
                  >
                    <span>{toast.actionLabel || 'Open'}</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                )}
              </div>
            </div>
          )}
        </main>

        {/* Collapsible Pre-Trip Route Risk Comparison Bottom Sheet */}
        <RouteComparisonSheet
          mode={mode}
          config={config}
          routes={modeRoutes}
          selectedRouteId={selectedRouteByMode[mode]}
          onSelectRoute={(routeId) =>
            setSelectedRouteByMode((prev) => ({ ...prev, [mode]: routeId }))
          }
          onOpenScoreModal={(route) => setScoreModalRoute(route)}
          onStartSaferRoute={handleStartSaferRoute}
          isExpanded={isSheetExpanded}
          onToggleExpanded={() => setIsSheetExpanded((e) => !e)}
          offlinePackCached={offlinePackCached}
          onDownloadOfflinePack={handleDownloadOfflinePack}
        />

        {/* Why This Score? Breakdown Modal */}
        <ScoreBreakdownModal
          route={scoreModalRoute}
          mode={mode}
          onClose={() => setScoreModalRoute(null)}
        />

        {/* Community-Powered Road Intelligence & Pricing Modal */}
        <CommunityModelModal
          isOpen={isCommunityOpen}
          onClose={() => setIsCommunityOpen(false)}
          sessionContributions={sessionContributions}
          totalObservations={hazards.filter((h) => !h.cleared).length}
          onOpenReport={() => {
            setSelectedHazardId(null);
            setIsReportOpen(true);
          }}
        />
      </div>
    </div>
  );
}

export default App;
