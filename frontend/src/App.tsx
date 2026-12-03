import { useCallback, useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";
import { Disc, History, Mic2 } from "lucide-react";
import { HeaderBar } from "./components/HeaderBar";
import { RankingList, type UnifiedRankItem } from "./components/RankingList";
import { RecentPlays } from "./components/RecentPlays";
import { StatsOverview } from "./components/StatsOverview";
import { TrendChart, type TrendPoint } from "./components/TrendChart";
import {
  fetchAvailableDates,
  fetchSnapshotByDate,
  fetchSnapshotsRange,
} from "./services/spotifyData";
import type { DailySnapshot } from "./types/spotify";

type TabKey = "tracks" | "artists" | "recent";

const DISPLAY_NAME = "kekkocaia20";
const AUTO_REFRESH_MS = 5 * 60 * 1000;

export default function App() {
  const [snapshot, setSnapshot] = useState<DailySnapshot | null>(null);
  const [history, setHistory] = useState<DailySnapshot[]>([]);
  const [activeTab, setActiveTab] = useState<TabKey>("tracks");
  const [selectedItemId, setSelectedItemId] = useState<string | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [refreshing, setRefreshing] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const loadData = useCallback(async (isSilent = false) => {
    try {
      if (!isSilent) {
        setError(null);
      }
      const available = await fetchAvailableDates();
      const latestDate = available[0];

      const [currentSnap, rangeSnaps] = await Promise.all([
        fetchSnapshotByDate(latestDate),
        fetchSnapshotsRange(available, 14),
      ]);

      setSnapshot(currentSnap);
      setHistory(rangeSnaps);
      setError(null);
    } catch (err) {
      if (!isSilent) {
        setError(
          err instanceof Error
            ? err.message
            : "Errore nel caricamento dei dati da GitHub"
        );
      }
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, []);

  useEffect(() => {
    loadData(false);
  }, [loadData]);

  useEffect(() => {
    const interval = window.setInterval(() => {
      if (document.visibilityState === "visible") {
        loadData(true);
      }
    }, AUTO_REFRESH_MS);

    return () => window.clearInterval(interval);
  }, [loadData]);

  const previousSnapshot = useMemo(() => {
    if (!snapshot || history.length < 2) return null;
    const idx = history.findIndex((h) => h.date === snapshot.date);
    return idx > 0 ? history[idx - 1] : null;
  }, [snapshot, history]);

  const rankingItems: UnifiedRankItem[] = useMemo(() => {
    if (!snapshot) return [];

    if (activeTab === "tracks") {
      const prevMap = new Map(
        previousSnapshot?.top_tracks.map((t) => [t.id, t.rank]) ?? []
      );
      return snapshot.top_tracks.map((t) => ({
        rank: t.rank,
        id: t.id,
        name: t.name,
        subtitle: t.artists.join(", "),
        image: t.album_image,
        prevRank: previousSnapshot ? prevMap.get(t.id) : t.rank,
        spotifyUrl: `https://open.spotify.com/track/${t.id}`,
      }));
    }

    if (activeTab === "artists") {
      const prevMap = new Map(
        previousSnapshot?.top_artists.map((a) => [a.id, a.rank]) ?? []
      );
      return snapshot.top_artists.map((a) => ({
        rank: a.rank,
        id: a.id,
        name: a.name,
        subtitle: a.genres.slice(0, 3).join(" • ") || "Artista",
        image: a.image,
        prevRank: previousSnapshot ? prevMap.get(a.id) : a.rank,
        spotifyUrl: `https://open.spotify.com/artist/${a.id}`,
      }));
    }

    return [];
  }, [snapshot, previousSnapshot, activeTab]);

  useEffect(() => {
    if (rankingItems.length > 0) {
      const exists = rankingItems.some((i) => i.id === selectedItemId);
      if (!exists) {
        setSelectedItemId(rankingItems[0].id);
      }
    }
  }, [rankingItems, selectedItemId]);

  const activeTrendItem = useMemo(
    () => rankingItems.find((i) => i.id === selectedItemId) ?? rankingItems[0],
    [rankingItems, selectedItemId]
  );

  const trendData: TrendPoint[] = useMemo(() => {
    if (!activeTrendItem) return [];
    return history.map((snap) => {
      const list = activeTab === "artists" ? snap.top_artists : snap.top_tracks;
      const found = list.find((item) => item.id === activeTrendItem.id);
      return {
        date: snap.date,
        rank: found ? found.rank : null,
      };
    });
  }, [history, activeTrendItem, activeTab]);

  const tabs: { key: TabKey; label: string; shortLabel: string; icon: typeof Disc }[] = [
    { key: "tracks", label: "Top Brani", shortLabel: "Brani", icon: Disc },
    { key: "artists", label: "Top Artisti", shortLabel: "Artisti", icon: Mic2 },
    { key: "recent", label: "Ascolti Recenti", shortLabel: "Recenti", icon: History },
  ];

  return (
    <div className="min-h-screen overflow-x-hidden bg-zinc-950 text-zinc-100">
      <HeaderBar
        username={DISPLAY_NAME}
        onRefresh={() => {
          setRefreshing(true);
          loadData(false);
        }}
        isRefreshing={refreshing}
      />

      <main className="mx-auto max-w-6xl space-y-5 px-3.5 py-4 sm:space-y-6 sm:px-6 sm:py-6">
        {loading ? (
          <div className="grid grid-cols-1 gap-3 md:grid-cols-3 md:gap-4">
            {[1, 2, 3].map((n) => (
              <div
                key={n}
                className="h-24 animate-pulse rounded-2xl border border-zinc-800 bg-zinc-900/60"
              />
            ))}
          </div>
        ) : error ? (
          <div className="rounded-2xl border border-rose-500/30 bg-rose-500/10 p-4 text-sm text-rose-200 sm:p-6">
            {error}
          </div>
        ) : snapshot ? (
          <>
            <StatsOverview snapshot={snapshot} />

            <div className="grid w-full grid-cols-3 rounded-2xl border border-zinc-800 bg-zinc-900/70 p-1 sm:inline-flex sm:w-auto">
              {tabs.map((tab) => {
                const Icon = tab.icon;
                const active = activeTab === tab.key;
                return (
                  <button
                    key={tab.key}
                    onClick={() => setActiveTab(tab.key)}
                    className={`relative flex items-center justify-center gap-1.5 rounded-xl px-2.5 py-2 text-xs font-medium transition sm:gap-2 sm:px-4 sm:text-sm ${
                      active ? "text-zinc-950" : "text-zinc-400 hover:text-white"
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="activeTabPill"
                        transition={{
                          type: "spring",
                          stiffness: 380,
                          damping: 30,
                        }}
                        className="absolute inset-0 rounded-xl bg-emerald-400"
                      />
                    )}
                    <Icon className="relative z-10 h-3.5 w-3.5 shrink-0 sm:h-4 sm:w-4" />
                    <span className="relative z-10 sm:hidden">{tab.shortLabel}</span>
                    <span className="relative z-10 hidden sm:inline">{tab.label}</span>
                  </button>
                );
              })}
            </div>

            {activeTab === "recent" ? (
              <RecentPlays items={snapshot.recently_played} />
            ) : (
              <div className="grid grid-cols-1 gap-5 lg:grid-cols-12 lg:gap-6">
                <div className="order-2 lg:order-1 lg:col-span-7">
                  <RankingList
                    items={rankingItems}
                    selectedId={activeTrendItem?.id ?? null}
                    onSelect={(item) => setSelectedItemId(item.id)}
                  />
                </div>

                <div className="order-1 lg:order-2 lg:col-span-5">
                  <div className="lg:sticky lg:top-24">
                    {activeTrendItem && (
                      <TrendChart
                        title={activeTrendItem.name}
                        subtitle={activeTrendItem.subtitle}
                        data={trendData}
                      />
                    )}
                  </div>
                </div>
              </div>
            )}
          </>
        ) : null}
      </main>
    </div>
  );
}