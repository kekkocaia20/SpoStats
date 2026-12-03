import { motion } from "framer-motion";
import { Clock, Crown, ExternalLink, Music2 } from "lucide-react";
import type { DailySnapshot } from "../types/spotify";

interface StatsOverviewProps {
  snapshot: DailySnapshot;
}

export function StatsOverview({ snapshot }: StatsOverviewProps) {
  const topTrack = snapshot.top_tracks[0];
  const topArtist = snapshot.top_artists[0];
  const recentCount = snapshot.recently_played.length;

  const cards = [
    {
      label: "Brano #1",
      title: topTrack?.name ?? "N/D",
      subtitle: topTrack?.artists.join(", ") ?? "Nessun dato",
      image: topTrack?.album_image ?? null,
      icon: Music2,
      accent: "from-emerald-500/20 to-teal-500/5 border-emerald-500/20",
      href: topTrack ? `https://open.spotify.com/track/${topTrack.id}` : null,
    },
    {
      label: "Artista #1",
      title: topArtist?.name ?? "N/D",
      subtitle: topArtist?.genres?.slice(0, 2).join(" • ") || "Top Artist",
      image: topArtist?.image ?? null,
      icon: Crown,
      accent: "from-violet-500/20 to-indigo-500/5 border-violet-500/20",
      href: topArtist ? `https://open.spotify.com/artist/${topArtist.id}` : null,
    },
    {
      label: "Snapshot Giornaliero",
      title: `${recentCount} ascolti`,
      subtitle: `Aggiornato: ${snapshot.date}`,
      image: null,
      icon: Clock,
      accent: "from-amber-500/20 to-orange-500/5 border-amber-500/20",
      href: null,
    },
  ];

  return (
    <section className="grid grid-cols-1 gap-3 md:grid-cols-3 md:gap-4">
      {cards.map((card, i) => {
        const Icon = card.icon;
        const content = (
          <div className="flex items-center justify-between gap-3">
            <div className="min-w-0 flex-1">
              <div className="flex items-center gap-1.5 text-[11px] font-medium uppercase tracking-wider text-zinc-400 sm:text-xs">
                <Icon className="h-3.5 w-3.5 shrink-0 text-emerald-400" />
                <span className="truncate">{card.label}</span>
                {card.href && (
                  <ExternalLink className="h-3 w-3 shrink-0 opacity-60 transition group-hover:text-emerald-400 group-hover:opacity-100" />
                )}
              </div>
              <p className="mt-1.5 truncate text-base font-bold text-white transition group-hover:text-emerald-300 sm:mt-2 sm:text-lg">
                {card.title}
              </p>
              <p className="mt-0.5 truncate text-xs text-zinc-400">
                {card.subtitle}
              </p>
            </div>

            {card.image && (
              <img
                src={card.image}
                alt={card.title}
                className="h-12 w-12 shrink-0 rounded-xl object-cover shadow-lg ring-1 ring-white/10 transition-transform duration-300 group-hover:scale-105 sm:h-14 sm:w-14"
              />
            )}
          </div>
        );

        const baseClass = `group relative block overflow-hidden rounded-2xl border bg-gradient-to-br ${card.accent} bg-zinc-900/60 p-3.5 backdrop-blur-sm transition sm:p-4 ${
          card.href
            ? "cursor-pointer hover:border-emerald-500/40 hover:bg-zinc-900/80 active:scale-[0.99]"
            : ""
        }`;

        return card.href ? (
          <motion.a
            key={card.label}
            href={card.href}
            target="_blank"
            rel="noopener noreferrer"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: i * 0.06 }}
            className={baseClass}
          >
            {content}
          </motion.a>
        ) : (
          <motion.div
            key={card.label}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: i * 0.06 }}
            className={baseClass}
          >
            {content}
          </motion.div>
        );
      })}
    </section>
  );
}