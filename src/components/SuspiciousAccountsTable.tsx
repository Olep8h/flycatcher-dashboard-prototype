import { useMemo, useState } from "react";
import clsx from "clsx";
import type { RiskLevel, SuspiciousAccount } from "../types/dashboard";
import { formatCurrency, formatPercent } from "../lib/format";

interface Props {
  data: SuspiciousAccount[];
  riskFilter: RiskLevel | "All";
}

type SortKey = keyof Pick<
  SuspiciousAccount,
  "deposit" | "bonus" | "rolloverCompleted" | "totalPayout" | "winRate"
>;

const riskStyles: Record<RiskLevel, string> = {
  High: "bg-brand-danger/15 text-brand-danger border border-brand-danger/30",
  Medium: "bg-brand-warning/15 text-brand-warning border border-brand-warning/30",
  Low: "bg-brand-success/15 text-brand-success border border-brand-success/30",
};

export default function SuspiciousAccountsTable({ data, riskFilter }: Props) {
  const [sortKey, setSortKey] = useState<SortKey>("totalPayout");
  const [sortDir, setSortDir] = useState<"asc" | "desc">("desc");

  const rows = useMemo(() => {
    const filtered = riskFilter === "All" ? data : data.filter((r) => r.risk === riskFilter);
    const sorted = [...filtered].sort((a, b) => {
      const diff = a[sortKey] - b[sortKey];
      return sortDir === "asc" ? diff : -diff;
    });
    return sorted;
  }, [data, riskFilter, sortKey, sortDir]);

  const toggleSort = (key: SortKey) => {
    if (key === sortKey) {
      setSortDir(sortDir === "asc" ? "desc" : "asc");
    } else {
      setSortKey(key);
      setSortDir("desc");
    }
  };

  const Th = ({
    label,
    sortable,
    sortKeyValue,
    align = "left",
  }: {
    label: string;
    sortable?: boolean;
    sortKeyValue?: SortKey;
    align?: "left" | "right";
  }) => (
    <th
      className={clsx(
        "sticky top-0 z-10 bg-brand-surface px-4 py-3 text-xs font-medium uppercase tracking-wider text-brand-textMuted",
        align === "right" ? "text-right" : "text-left",
        sortable && "cursor-pointer select-none hover:text-brand-primary"
      )}
      onClick={() => sortable && sortKeyValue && toggleSort(sortKeyValue)}
    >
      {label}
      {sortable && sortKeyValue === sortKey && (
        <span className="ml-1 text-brand-primary">{sortDir === "asc" ? "▲" : "▼"}</span>
      )}
    </th>
  );

  return (
    <div className="overflow-hidden rounded-xl border border-brand-border">
      <div className="max-h-[420px] overflow-auto">
        <table className="w-full border-collapse text-sm">
          <thead>
            <tr>
              <Th label="User" />
              <Th label="Country" />
              <Th label="Deposit" sortable sortKeyValue="deposit" align="right" />
              <Th label="Bonus" sortable sortKeyValue="bonus" align="right" />
              <Th label="Rollover" sortable sortKeyValue="rolloverCompleted" align="right" />
              <Th label="Payout" sortable sortKeyValue="totalPayout" align="right" />
              <Th label="Win rate" sortable sortKeyValue="winRate" align="right" />
              <Th label="Risk" />
              <Th label="Reason" />
            </tr>
          </thead>
          <tbody>
            {rows.map((r, idx) => (
              <tr
                key={r.id}
                className={clsx(
                  "border-t border-brand-border transition hover:bg-brand-surfaceAlt/60",
                  idx % 2 === 1 && "bg-brand-surfaceAlt/20"
                )}
              >
                <td className="px-4 py-3">
                  <div className="font-medium text-brand-textPrimary">{r.user}</div>
                  <div className="text-xs text-brand-textMuted">{r.id}</div>
                </td>
                <td className="px-4 py-3 text-brand-textSecondary">{r.country}</td>
                <td className="px-4 py-3 text-right">{formatCurrency(r.deposit)}</td>
                <td className="px-4 py-3 text-right">{formatCurrency(r.bonus)}</td>
                <td className="px-4 py-3 text-right">{formatPercent(r.rolloverCompleted, 0)}</td>
                <td className="px-4 py-3 text-right font-medium">
                  {formatCurrency(r.totalPayout)}
                </td>
                <td className="px-4 py-3 text-right">{formatPercent(r.winRate, 0)}</td>
                <td className="px-4 py-3">
                  <span className={clsx("chip", riskStyles[r.risk])}>{r.risk}</span>
                </td>
                <td className="px-4 py-3 text-brand-textSecondary">{r.reason}</td>
              </tr>
            ))}
            {rows.length === 0 && (
              <tr>
                <td
                  colSpan={9}
                  className="px-4 py-8 text-center text-sm text-brand-textMuted"
                >
                  No accounts match the current filter.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
