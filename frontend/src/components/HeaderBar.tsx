import { Disc3, RefreshCw, User } from "lucide-react";

interface HeaderBarProps {
  username: string;
  onRefresh: () => void;
  isRefreshing: boolean;
}

export function HeaderBar({
  username,
  onRefresh,
  isRefreshing,
}: HeaderBarProps) {
  return (
    <header className="sticky top-0 z-30 border-b border-zinc-800/80 bg-zinc-950/85 backdrop-blur-xl">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-2 px-3.5 py-3 sm:gap-4 sm:px-6 sm:py-4">
        <div className="flex min-w-0 items-center gap-2.5 sm:gap-3">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-emerald-500/15 text-emerald-400 ring-1 ring-emerald-500/30 sm:h-10 sm:w-10 sm:rounded-2xl">
            <Disc3
              className="h-4 w-4 animate-spin sm:h-5 sm:w-5"
              style={{ animationDuration: "9s" }}
            />
          </div>
          <div className="min-w-0">
            <h1 className="truncate text-base font-bold tracking-tight text-white sm:text-xl">
              SpoStats
            </h1>
            <p className="hidden truncate text-xs text-zinc-400 sm:block">
              Statistiche personali • Spotify
            </p>
          </div>
        </div>

        <div className="flex shrink-0 items-center gap-2 sm:gap-2.5">
          <div className="flex h-9 max-w-[140px] items-center gap-1.5 rounded-xl border border-zinc-800 bg-zinc-900/90 px-2.5 text-xs font-medium text-zinc-100 sm:h-10 sm:max-w-none sm:gap-2 sm:px-3.5 sm:text-sm">
            <User className="h-3.5 w-3.5 shrink-0 text-emerald-400 sm:h-4 sm:w-4" />
            <span className="truncate">{username}</span>
          </div>

          <button
            onClick={onRefresh}
            disabled={isRefreshing}
            title="Aggiorna ora"
            aria-label="Aggiorna ora"
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-zinc-800 bg-zinc-900/90 text-zinc-300 transition hover:border-emerald-500/50 hover:text-emerald-400 active:scale-95 disabled:opacity-50 sm:h-10 sm:w-10"
          >
            <RefreshCw
              className={`h-4 w-4 ${
                isRefreshing ? "animate-spin text-emerald-400" : ""
              }`}
            />
          </button>
        </div>
      </div>
    </header>
  );
}