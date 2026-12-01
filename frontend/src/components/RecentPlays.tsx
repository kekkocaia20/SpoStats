import { motion } from "framer-motion";
import { Play } from "lucide-react";
import type { RecentPlayItem } from "../types/spotify";

interface RecentPlaysProps {
  items: RecentPlayItem[];
}

export function RecentPlays({ items }: RecentPlaysProps) {
  return (
    <div className="divide-y divide-zinc-800/70 overflow-hidden rounded-2xl border border-zinc-800/80 bg-zinc-900/50">
      {items.map((item, idx) => {
        const time = new Date(item.played_at).toLocaleTimeString("it-IT", {
          hour: "2-digit",
          minute: "2-digit",
        });

        return (
          <motion.div
            key={`${item.id}-${item.played_at}`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.2, delay: Math.min(idx * 0.015, 0.3) }}
            className="flex items-center justify-between gap-3 px-4 py-3 transition hover:bg-zinc-900"
          >
            <div className="flex min-w-0 items-center gap-3">
              <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-zinc-800/90 text-emerald-400">
                <Play className="h-3.5 w-3.5 fill-current" />
              </div>
              <div className="min-w-0">
                <p className="truncate text-sm font-medium text-zinc-100">
                  {item.name}
                </p>
                <p className="truncate text-xs text-zinc-400">
                  {item.artists.join(", ")}
                </p>
              </div>
            </div>

            <span className="shrink-0 rounded-lg bg-zinc-800/80 px-2.5 py-1 font-mono text-xs text-zinc-400">
              {time}
            </span>
          </motion.div>
        );
      })}
    </div>
  );
}