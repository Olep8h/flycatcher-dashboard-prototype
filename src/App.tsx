import { useMemo, useState } from "react";
import DashboardHeader from "./components/DashboardHeader";
import KpiCard from "./components/KpiCard";
import ChartCard from "./components/ChartCard";
import AdoptionTrendChart from "./components/AdoptionTrendChart";
import FinancialExposureChart from "./components/FinancialExposureChart";
import ProjectionChart from "./components/ProjectionChart";
import RolloverBreakdownChart from "./components/RolloverBreakdownChart";
import SuspiciousAccountsTable from "./components/SuspiciousAccountsTable";
import {
  adoptionTrend,
  exposureTrend,
  kpis,
  projection,
  promotion,
  rolloverBreakdown,
  suspiciousAccounts,
} from "./data/dashboardData";
import type { GameCategory, RiskLevel } from "./types/dashboard";
import { formatCurrency, formatNumber, formatPercent } from "./lib/format";

export default function App() {
  const [dateRange, setDateRange] = useState("30");
  const [categoryFilter, setCategoryFilter] = useState<GameCategory | "All">("All");
  const [riskFilter, setRiskFilter] = useState<RiskLevel | "All">("All");

  const days = Number(dateRange);

  const adoptionData = useMemo(
    () => adoptionTrend.slice(-days),
    [days]
  );
  const exposureData = useMemo(
    () => exposureTrend.slice(-days),
    [days]
  );

  return (
    <div className="min-h-screen">
      <div className="mx-auto flex max-w-[1400px] flex-col gap-6 px-4 py-6 md:px-8 md:py-10">
        <DashboardHeader dateRange={dateRange} onDateRangeChange={setDateRange} />

        {/* KPI cards */}
        <section className="grid grid-cols-2 gap-4 md:grid-cols-3 xl:grid-cols-5">
          <KpiCard
            label="Eligible users"
            value={formatNumber(kpis.eligibleUsers)}
            helper="Customers targeted by the promo"
            trend="up"
            trendValue="+4.2%"
          />
          <KpiCard
            label="Activated users"
            value={formatNumber(kpis.activatedUsers)}
            helper={`Adoption rate ${formatPercent(kpis.adoptionRate)}`}
            trend="up"
            trendValue="+1.6 pts"
            intent="success"
          />
          <KpiCard
            label="Total deposits"
            value={formatCurrency(kpis.totalDeposits)}
            helper="Qualifying deposits during promo"
            trend="up"
            trendValue="+8.1%"
          />
          <KpiCard
            label="Bonus cost"
            value={formatCurrency(kpis.bonusCost)}
            helper={`50% match · ${promotion.rollover}× rollover`}
            trend="up"
            trendValue="+8.1%"
            intent="warning"
          />
          <KpiCard
            label="Net revenue"
            value={formatCurrency(kpis.netRevenue)}
            helper={`Projected ${formatCurrency(kpis.projectedRevenue)}`}
            trend="up"
            trendValue="+5.3%"
            intent="success"
          />
        </section>

        {/* Main charts */}
        <section className="grid grid-cols-1 gap-4 xl:grid-cols-2">
          <ChartCard
            title="Adoption trend"
            subtitle="Daily activations and adoption rate over the selected window"
            actions={
              <span className="chip bg-brand-surfaceAlt text-brand-textSecondary">
                {adoptionData.length} days
              </span>
            }
          >
            <AdoptionTrendChart data={adoptionData} />
          </ChartCard>

          <ChartCard
            title="Financial exposure"
            subtitle="Deposits vs bonus cost, winnings paid, and net revenue"
          >
            <FinancialExposureChart data={exposureData} />
          </ChartCard>
        </section>

        {/* Secondary charts */}
        <section className="grid grid-cols-1 gap-4 xl:grid-cols-2">
          <ChartCard
            title="8-week projection"
            subtitle="Actual weeks W1–W4, forecast W5–W8"
          >
            <ProjectionChart data={projection} />
          </ChartCard>

          <ChartCard
            title="Rollover by game category"
            subtitle="Where players are completing the 20× requirement"
            actions={
              <select
                className="select"
                value={categoryFilter}
                onChange={(e) =>
                  setCategoryFilter(e.target.value as GameCategory | "All")
                }
              >
                <option value="All">All categories</option>
                <option value="Slots">Slots</option>
                <option value="Live Casino">Live Casino</option>
                <option value="Sportsbook">Sportsbook</option>
                <option value="Table Games">Table Games</option>
              </select>
            }
          >
            <RolloverBreakdownChart data={rolloverBreakdown} filter={categoryFilter} />
          </ChartCard>
        </section>

        {/* Risk section */}
        <ChartCard
          title="Suspicious accounts"
          subtitle={`${kpis.suspiciousAccounts} accounts flagged for review during this promotion`}
          actions={
            <div className="flex items-center gap-2">
              <span className="text-xs text-brand-textMuted">Risk</span>
              <select
                className="select"
                value={riskFilter}
                onChange={(e) => setRiskFilter(e.target.value as RiskLevel | "All")}
              >
                <option value="All">All</option>
                <option value="High">High</option>
                <option value="Medium">Medium</option>
                <option value="Low">Low</option>
              </select>
            </div>
          }
        >
          <SuspiciousAccountsTable data={suspiciousAccounts} riskFilter={riskFilter} />
        </ChartCard>

        <footer className="pt-2 text-center text-xs text-brand-textMuted">
          Flycatcher prototype · hardcoded data · {new Date().getFullYear()}
        </footer>
      </div>
    </div>
  );
}
