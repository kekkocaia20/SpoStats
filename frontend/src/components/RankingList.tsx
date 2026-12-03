import { motion } from "framer-motion";
import {
  ArrowDownRight,
  ArrowUpRight,
  ExternalLink,
  Minus,
  Sparkles,
} from "lucide-react";

export interface UnifiedRankItem {
  rank: number;
  id: string;
  name: string;
  subtitle: string;
  image: string | null;
  prevRank?: number;
  spotifyUrl: string;
}

interface RankingListProps {
  items: UnifiedRankItem[];
  selectedId: string | null;
  onSelect: (item: UnifiedRankItem) => void;
}

export function RankingList({ items, selectedId, onSelect }: RankingListProps) {
  return (
    <div className="space-y-2">
      {items.map((item, idx) => {
        const isSelected = selectedId === item.id;
        const delta =
          item.prevRank !== undefined ? item.prevRank - item.rank : null;

        return (
          <motion.div
            key={item.id}
            layout
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.25, delay: Math.min(idx * 0.025, 0.35) }}
            onClick={() => onSelect(item)}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                onSelect(item);
              }
            }}
            className={`group flex w-full cursor-pointer items-center gap-2.5 rounded-2xl border p-2.5 text-left transition-all sm:gap-3.5 sm:p-3 ${
              isSelected
                ? "border-emerald-500/60 bg-emerald-500/10 shadow-lg shadow-emerald-950/30"
                : "border-zinc-800/80 bg-zinc-900/50 hover:border-zinc-700 hover:bg-zinc-900 active:bg-zinc-900"
            }`}
          >
            <div className="flex w-6 shrink-0 flex-col items-center justify-center sm:w-8">
              <span
                className={`text-sm font-extrabold sm:text-base ${
                  item.rank <= 3 ? "text-emerald-400" : "text-zinc-300"
                }`}
              >
                {item.rank}
              </span>
            </div>

            {item.image ? (
              <img
                src={item.image}
                alt={item.name}
                className="h-10 w-10 shrink-0 rounded-lg object-cover ring-1 ring-white/10 transition-transform duration-300 group-hover:scale-105 sm:h-12 sm:w-12 sm:rounded-xl"
              />
            ) : (
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-zinc-800 text-xs font-bold text-zinc-400 sm:h-12 sm:w-12 sm:rounded-xl">
                #{item.rank}
              </div>
            )}

            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-semibold text-white group-hover:text-emerald-300 sm:text-base">
                {item.name}
              </p>
              <p className="truncate text-[11px] text-zinc-400 sm:text-xs">
                {item.subtitle}
              </p>
            </div>

            <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
              {delta === null ? (
                <span className="inline-flex items-center gap-1 rounded-full bg-sky-500/15 px-2 py-0.5 text-[10px] font-semibold text-sky-300 ring-1 ring-sky-500/30 sm:px-2.5 sm:py-1 sm:text-[11px]">
                  <Sparkles className="h-2.5 w-2.5 sm:h-3 sm:w-3" /> NEW
                </span>
              ) : delta > 0 ? (
                <span className="inline-flex items-center gap-0.5 rounded-full bg-emerald-500/15 px-2 py-0.5 text-[11px] font-semibold text-emerald-300 ring-1 ring-emerald-500/30 sm:px-2.5 sm:py-1 sm:text-xs">
                  <ArrowUpRight className="h-3 w-3 sm:h-3.5 sm:w-3.5" /> +{delta}
                </span>
              ) : delta < 0 ? (
                <span className="inline-flex items-center gap-0.5 rounded-full bg-rose-500/15 px-2 py-0.5 text-[11px] font-semibold text-rose-300 ring-1 ring-rose-500/30 sm:px-2.5 sm:py-1 sm:text-xs">
                  <ArrowDownRight className="h-3 w-3 sm:h-3.5 sm:w-3.5" /> {delta}
                </span>
              ) : (
                <span className="inline-flex items-center rounded-full bg-zinc-800 px-2 py-0.5 text-xs font-medium text-zinc-400 sm:px-2.5 sm:py-1">
                  <Minus className="h-3 w-3 sm:h-3.5 sm:w-3.5" />
                </span>
              )}

              <a
                href={item.spotifyUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) => e.stopPropagation()}
                title="Ascolta su Spotify"
                aria-label={`Apri ${item.name} su Spotify`}
                className="flex h-8 w-8 items-center justify-center rounded-xl border border-zinc-800 bg-zinc-900/90 text-zinc-400 transition hover:border-emerald-500/50 hover:bg-emerald-500/15 hover:text-emerald-400"
              >
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>
          </motion.div>
        );
      })}
    </div>
  );
}