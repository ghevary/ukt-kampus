"use client";

import { useState, useMemo } from "react";
import {
  Area,
  AreaChart,
  CartesianGrid,
  Line,
  LineChart,
  ComposedChart,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
  ResponsiveContainer,
  ReferenceLine,
} from "recharts";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { MockUktRecord, formatRupiah, formatRupiahShort } from "@/lib/mock-data";

interface UKTChartProps {
  history: MockUktRecord[];
  predictions: MockUktRecord[];
  tierCount: number;
}

const TIER_COLORS = [
  "hsl(142, 71%, 45%)",  // Gol 1 - green
  "hsl(173, 58%, 39%)",  // Gol 2
  "hsl(199, 89%, 48%)",  // Gol 3
  "hsl(217, 91%, 60%)",  // Gol 4
  "hsl(258, 90%, 66%)",  // Gol 5
  "hsl(280, 87%, 55%)",  // Gol 6
  "hsl(330, 81%, 60%)",  // Gol 7
  "hsl(12, 76%, 61%)",   // Gol 8 - orange
  "hsl(38, 92%, 50%)",   // Gol 9
  "hsl(0, 84%, 60%)",    // Gol 10
];

function formatYAxisAmount(value: number) {
  if (value >= 1000000) return `${(value / 1000000).toFixed(0)}jt`;
  if (value >= 1000) return `${(value / 1000).toFixed(0)}rb`;
  return value.toString();
}

export function UKTChart({ history, predictions, tierCount }: UKTChartProps) {
  // Find min (Gol 1) and max tier
  const allTiers = [...new Set(history.map((r) => r.tier))].sort((a, b) => a - b);
  const minTier = allTiers[0];
  const maxTier = allTiers[allTiers.length - 1];

  // Selected tiers (Gol 1 and max are always selected, user can add more)
  const [selectedTiers, setSelectedTiers] = useState<Set<number>>(new Set());

  const toggleTier = (tier: number) => {
    // Don't allow deselecting min and max tiers
    if (tier === minTier || tier === maxTier) return;
    setSelectedTiers((prev) => {
      const next = new Set(prev);
      if (next.has(tier)) next.delete(tier);
      else next.add(tier);
      return next;
    });
  };

  // Build chart data: years as rows, with columns for each tier and band
  const chartData = useMemo(() => {
    const allRecords = [...history, ...predictions];
    const years = [...new Set(allRecords.map((r) => r.year))].sort();

    return years.map((year) => {
      const yearRecords = allRecords.filter((r) => r.year === year);
      const isPrediction = predictions.some((p) => p.year === year);
      const entry: Record<string, number | string | boolean | null> = {
        year: year.toString(),
        isPrediction,
      };

      // Band: min and max amounts for this year
      const amounts = yearRecords.map((r) => r.amount);
      if (amounts.length > 0) {
        entry.bandMin = Math.min(...amounts);
        entry.bandMax = Math.max(...amounts);
        entry.band = [Math.min(...amounts), Math.max(...amounts)] as unknown as number;
      }

      // Individual tier values
      for (const record of yearRecords) {
        entry[`tier_${record.tier}`] = record.amount;
      }

      return entry;
    });
  }, [history, predictions]);

  // Separate actual and prediction data for different line styles
  const lastActualYear = Math.max(...history.map((r) => r.year));

  const actualData = chartData.filter((d) => !d.isPrediction);
  const predictionData = chartData.filter(
    (d) => d.isPrediction || d.year === lastActualYear.toString()
  );

  // All visible tiers: min + max + selected
  const visibleTiers = new Set([minTier, maxTier, ...selectedTiers]);

  return (
    <Card className="border-border/40">
      <CardHeader className="pb-2">
        <CardTitle className="text-lg">Tren UKT Historis + Prediksi</CardTitle>
        <p className="text-sm text-muted-foreground">
          Band menunjukkan rentang Gol. {minTier} (terendah) sampai Gol. {maxTier} (tertinggi)
        </p>
      </CardHeader>
      <CardContent>
        {/* Chart */}
        <div className="h-[350px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <ComposedChart data={chartData} margin={{ top: 10, right: 30, left: 10, bottom: 10 }}>
              <defs>
                <linearGradient id="bandGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="hsl(217, 91%, 60%)" stopOpacity={0.15} />
                  <stop offset="95%" stopColor="hsl(217, 91%, 60%)" stopOpacity={0.03} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(0, 0%, 20%)" strokeOpacity={0.3} />
              <XAxis
                dataKey="year"
                tick={{ fontSize: 12, fill: "hsl(0, 0%, 55%)" }}
                tickLine={false}
                axisLine={{ stroke: "hsl(0, 0%, 25%)" }}
              />
              <YAxis
                tickFormatter={formatYAxisAmount}
                tick={{ fontSize: 12, fill: "hsl(0, 0%, 55%)" }}
                tickLine={false}
                axisLine={{ stroke: "hsl(0, 0%, 25%)" }}
                width={55}
              />
              <Tooltip
                content={({ active, payload, label }) => {
                  if (!active || !payload?.length) return null;
                  const isPred = payload[0]?.payload?.isPrediction;
                  return (
                    <div className="rounded-xl border border-border/60 bg-popover px-4 py-3 shadow-xl">
                      <p className="mb-2 text-sm font-semibold">
                        {label}/{Number(label) + 1}
                        {isPred && (
                          <Badge variant="outline" className="ml-2 text-xs">
                            Prediksi
                          </Badge>
                        )}
                      </p>
                      {payload
                        .filter((p) => p.value != null && p.dataKey !== "band" && p.dataKey !== "bandMin" && p.dataKey !== "bandMax")
                        .map((p) => {
                          const tierNum = String(p.dataKey).replace("tier_", "");
                          return (
                            <div key={p.dataKey} className="flex items-center justify-between gap-4 text-sm">
                              <span className="text-muted-foreground">Gol. {tierNum}</span>
                              <span className="font-medium" style={{ color: p.color }}>
                                {formatRupiah(Number(p.value))}
                              </span>
                            </div>
                          );
                        })}
                    </div>
                  );
                }}
              />

              {/* Band (area between min and max) */}
              <Area
                dataKey="bandMax"
                fill="url(#bandGradient)"
                stroke="none"
                connectNulls={false}
              />
              <Area
                dataKey="bandMin"
                fill="hsl(var(--background))"
                stroke="none"
                connectNulls={false}
              />

              {/* Prediction boundary line */}
              <ReferenceLine
                x={lastActualYear.toString()}
                stroke="hsl(0, 0%, 40%)"
                strokeDasharray="6 4"
                label={{
                  value: "Prediksi →",
                  position: "top",
                  fill: "hsl(0, 0%, 50%)",
                  fontSize: 11,
                }}
              />

              {/* Tier lines */}
              {allTiers.map((tier) => {
                if (!visibleTiers.has(tier)) return null;
                const isMinOrMax = tier === minTier || tier === maxTier;
                const color = TIER_COLORS[(tier - 1) % TIER_COLORS.length];

                return (
                  <Line
                    key={tier}
                    type="monotone"
                    dataKey={`tier_${tier}`}
                    stroke={color}
                    strokeWidth={isMinOrMax ? 2.5 : 1.8}
                    strokeDasharray={
                      // Prediction part is dashed, handled per-data point via the data
                      undefined
                    }
                    dot={(props) => {
                      const { cx, cy, payload } = props;
                      if (cx == null || cy == null) return <></>;
                      const isPred = payload.isPrediction;
                      return (
                        <circle
                          cx={cx}
                          cy={cy}
                          r={isMinOrMax ? 4 : 3}
                          fill={isPred ? "transparent" : color}
                          stroke={color}
                          strokeWidth={isPred ? 2 : 0}
                        />
                      );
                    }}
                    connectNulls={false}
                    name={`Gol. ${tier}`}
                  />
                );
              })}
            </ComposedChart>
          </ResponsiveContainer>
        </div>

        {/* Tier Selector */}
        <div className="mt-6 border-t border-border/40 pt-4">
          <p className="mb-3 text-sm font-medium text-muted-foreground">Pilih Golongan</p>
          <div className="flex flex-wrap gap-2">
            {allTiers.map((tier) => {
              const isAlwaysVisible = tier === minTier || tier === maxTier;
              const isSelected = isAlwaysVisible || selectedTiers.has(tier);
              const color = TIER_COLORS[(tier - 1) % TIER_COLORS.length];

              return (
                <button
                  key={tier}
                  onClick={() => toggleTier(tier)}
                  className={`flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-sm transition-all ${
                    isSelected
                      ? "border-transparent font-medium text-white shadow-sm"
                      : "border-border/60 bg-muted/30 text-muted-foreground hover:bg-muted/60"
                  }`}
                  style={isSelected ? { backgroundColor: color } : {}}
                  disabled={isAlwaysVisible}
                >
                  <span
                    className={`h-2 w-2 rounded-full ${isSelected ? "bg-white" : ""}`}
                    style={!isSelected ? { backgroundColor: color } : {}}
                  />
                  Gol. {tier}
                  {tier === minTier && (
                    <span className="text-xs opacity-75">(min)</span>
                  )}
                  {tier === maxTier && (
                    <span className="text-xs opacity-75">(max)</span>
                  )}
                </button>
              );
            })}
          </div>
          <p className="mt-3 text-xs text-muted-foreground">
            ℹ Gol. {minTier} dan Gol. {maxTier} selalu tampil. Klik golongan lain untuk
            menampilkan garisnya di dalam band. Prediksi mengikuti golongan yang dipilih.
          </p>
        </div>
      </CardContent>
    </Card>
  );
}
