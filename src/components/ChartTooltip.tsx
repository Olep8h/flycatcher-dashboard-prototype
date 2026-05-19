import type { TooltipProps } from "recharts";

export default function ChartTooltip({
  active,
  payload,
  label,
  formatter,
}: TooltipProps<number, string> & {
  formatter?: (value: number, name: string) => string;
}) {
  if (!active || !payload || payload.length === 0) return null;
  return (
    <div className="rounded-xl border border-brand-border bg-brand-surface/95 px-3 py-2 text-xs shadow-card backdrop-blur">
      {label && <div className="mb-1 text-brand-textMuted">{label}</div>}
      <div className="flex flex-col gap-1">
        {payload.map((p) => (
          <div key={p.dataKey as string} className="flex items-center gap-2">
            <span
              className="h-2 w-2 rounded-full"
              style={{ background: p.color }}
            />
            <span className="text-brand-textSecondary">{p.name}</span>
            <span className="ml-auto font-medium text-brand-textPrimary">
              {formatter
                ? formatter(p.value as number, p.name as string)
                : (p.value as number).toLocaleString()}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
