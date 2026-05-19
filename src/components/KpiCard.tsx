import clsx from "clsx";
import { motion } from "framer-motion";

type Trend = "up" | "down" | "neutral";

interface Props {
  label: string;
  value: string;
  helper?: string;
  trend?: Trend;
  trendValue?: string;
  intent?: "default" | "warning" | "danger" | "success";
}

const intentRing: Record<NonNullable<Props["intent"]>, string> = {
  default: "ring-brand-border",
  warning: "ring-brand-warning/40",
  danger: "ring-brand-danger/40",
  success: "ring-brand-success/40",
};

const trendClass: Record<Trend, string> = {
  up: "text-brand-success bg-brand-success/10",
  down: "text-brand-danger bg-brand-danger/10",
  neutral: "text-brand-textSecondary bg-brand-surfaceAlt",
};

const trendSymbol: Record<Trend, string> = {
  up: "▲",
  down: "▼",
  neutral: "■",
};

export default function KpiCard({
  label,
  value,
  helper,
  trend = "neutral",
  trendValue,
  intent = "default",
}: Props) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className={clsx(
        "card ring-1 ring-inset p-5 flex flex-col gap-3",
        intentRing[intent]
      )}
    >
      <div className="flex items-start justify-between gap-2">
        <span className="text-xs font-medium uppercase tracking-wider text-brand-textMuted">
          {label}
        </span>
        {trendValue && (
          <span className={clsx("chip", trendClass[trend])}>
            <span className="text-[10px]">{trendSymbol[trend]}</span>
            {trendValue}
          </span>
        )}
      </div>
      <div className="text-2xl font-semibold text-brand-textPrimary md:text-3xl">
        {value}
      </div>
      {helper && <div className="text-xs text-brand-textSecondary">{helper}</div>}
    </motion.div>
  );
}
