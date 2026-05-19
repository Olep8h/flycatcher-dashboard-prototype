import { promotion } from "../data/dashboardData";

interface Props {
  dateRange: string;
  onDateRangeChange: (v: string) => void;
}

export default function DashboardHeader({ dateRange, onDateRangeChange }: Props) {
  return (
    <header className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
      <div className="flex items-start gap-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-primary text-brand-bg font-bold">
          F
        </div>
        <div>
          <div className="text-xs uppercase tracking-wider text-brand-textMuted">
            Flycatcher · Promotion Performance
          </div>
          <h1 className="text-2xl font-semibold text-brand-textPrimary md:text-3xl">
            {promotion.name}
          </h1>
          <p className="mt-1 max-w-xl text-sm text-brand-textSecondary">
            {promotion.description}
          </p>
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-2">
        <span className="chip bg-brand-surfaceAlt text-brand-textSecondary">
          <span className="h-1.5 w-1.5 rounded-full bg-brand-success" />
          Live · 30-day window
        </span>
        <select
          className="select"
          value={dateRange}
          onChange={(e) => onDateRangeChange(e.target.value)}
        >
          <option value="7">Last 7 days</option>
          <option value="14">Last 14 days</option>
          <option value="30">Last 30 days</option>
        </select>
        <button className="btn">Export</button>
      </div>
    </header>
  );
}
