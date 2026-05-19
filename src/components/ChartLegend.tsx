import type { LegendProps } from "recharts";

export default function ChartLegend({ payload }: LegendProps) {
  if (!payload?.length) return null;
  return (
    <div className="mt-3 flex flex-wrap items-center justify-center gap-x-4 gap-y-1.5">
      {payload.map((entry, i) => (
        <span key={i} className="flex items-center gap-1.5 text-xs text-brand-textSecondary">
          <span
            className="inline-block h-2 w-2 shrink-0 rounded-full"
            style={{ background: entry.color }}
          />
          {entry.value}
        </span>
      ))}
    </div>
  );
}
