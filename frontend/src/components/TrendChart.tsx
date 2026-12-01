import {
    CartesianGrid,
    Line,
    LineChart,
    ResponsiveContainer,
    Tooltip,
    XAxis,
    YAxis,
  } from "recharts";
  import { TrendingUp } from "lucide-react";
  
  export interface TrendPoint {
    date: string;
    rank: number | null;
  }
  
  interface TrendChartProps {
    title: string;
    subtitle?: string;
    data: TrendPoint[];
  }
  
  export function TrendChart({ title, subtitle, data }: TrendChartProps) {
    const validPoints = data.filter((d) => d.rank !== null);
  
    return (
      <div className="rounded-2xl border border-zinc-800/80 bg-zinc-900/50 p-5 backdrop-blur-sm">
        <div className="mb-4 flex items-start justify-between gap-2">
          <div className="min-w-0">
            <div className="flex items-center gap-2 text-xs font-medium uppercase tracking-wider text-emerald-400">
              <TrendingUp className="h-4 w-4" />
              <span>Andamento Posizione</span>
            </div>
            <h3 className="mt-1 truncate text-base font-bold text-white">
              {title}
            </h3>
            {subtitle && (
              <p className="truncate text-xs text-zinc-400">{subtitle}</p>
            )}
          </div>
        </div>
  
        {validPoints.length < 2 ? (
          <div className="flex h-52 flex-col items-center justify-center rounded-xl border border-dashed border-zinc-800 px-4 text-center">
            <p className="text-sm font-medium text-zinc-300">
              Storico in costruzione
            </p>
            <p className="mt-1 text-xs text-zinc-500">
              Servono almeno 2 giorni di rilevazioni in classifica per tracciare il grafico di questo elemento.
            </p>
          </div>
        ) : (
          <div className="h-56 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={data} margin={{ top: 10, right: 12, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#27272a" vertical={false} />
                <XAxis
                  dataKey="date"
                  tick={{ fill: "#a1a1aa", fontSize: 11 }}
                  tickLine={false}
                  axisLine={false}
                  tickFormatter={(val: string) => val.slice(5)}
                />
                <YAxis
                  reversed
                  domain={[1, 20]}
                  tick={{ fill: "#a1a1aa", fontSize: 11 }}
                  tickLine={false}
                  axisLine={false}
                  tickFormatter={(val: number) => `#${val}`}
                />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "#18181b",
                    borderColor: "#3f3f46",
                    borderRadius: "12px",
                    fontSize: "12px",
                  }}
                  formatter={(value: unknown) =>
                    value ? [`Posizione #${value}`, "Rank"] : ["Fuori Top 20", "Rank"]
                  }
                />
                <Line
                  type="monotone"
                  dataKey="rank"
                  stroke="#10b981"
                  strokeWidth={3}
                  dot={{ r: 4, fill: "#10b981", strokeWidth: 2, stroke: "#09090b" }}
                  activeDot={{ r: 6, fill: "#34d399" }}
                  connectNulls
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        )}
      </div>
    );
  }