# Flycatcher Promotion Dashboard

**Live demo:** [flycatcher-dashboard-prototype.netlify.app](https://flycatcher-dashboard-prototype.netlify.app/)

A prototype dashboard for the **50% Deposit Top-Up** promotion (20× rollover requirement).
It shows how the campaign is performing from a business perspective: adoption, financial exposure,
projected returns, rollover behaviour by game category, and a risk view of suspicious accounts.

## Tech Stack

- React 18 + TypeScript
- Vite 5
- Tailwind CSS 3
- Recharts 2
- Framer Motion (light usage on KPI cards)
- clsx

## Run Locally

```bash
yarn install
yarn dev
```

Production build & preview:

```bash
yarn build
yarn preview
```

## What the Dashboard Shows

The layout follows a top-down business story:

1. **Header** — promotion name, short description, date range selector.
2. **KPI cards** — eligible users, activated users, total deposits, bonus cost, net revenue.
3. **Adoption trend** — daily activations (area) and adoption rate (line) over the selected window.
4. **Financial exposure** — daily deposits vs bonus cost & winnings paid, with a net revenue overlay.
5. **8-week projection** — actual W1–W4 plus a 4-week forecast (W5–W8) for uptake, cost, and revenue.
6. **Rollover breakdown** — share of completed / in-progress / abandoned rollover by game category, filterable.
7. **Suspicious accounts table** — flagged users with deposit, bonus, rollover %, payout, win rate, risk and reason. Filterable by risk level and sortable on numeric columns.

All data is hardcoded in `src/data/dashboardData.ts` to keep the prototype self-contained.

## Project Structure

```
src/
  components/
    DashboardHeader.tsx
    KpiCard.tsx
    ChartCard.tsx
    ChartTooltip.tsx
    AdoptionTrendChart.tsx
    FinancialExposureChart.tsx
    ProjectionChart.tsx
    RolloverBreakdownChart.tsx
    SuspiciousAccountsTable.tsx
  data/
    dashboardData.ts
  lib/
    format.ts
  types/
    dashboard.ts
  App.tsx
  main.tsx
  index.css
```

## L1 Wireframe

```
┌──────────────────────────────────────────────────────────────────────────────┐
│ [F] Flycatcher · Promotion Performance                                       │
│     50% Deposit Top-Up                            [Live]  [Range ▾] [Export] │
│     Players receive a 50% bonus … 20× rollover                               │
├──────────────────────────────────────────────────────────────────────────────┤
│ [Eligible]   [Activated]   [Deposits]   [Bonus cost]    [Net revenue]        │
│  12,480       2,180         €436k        €218k           €148.5k             │
├──────────────────────────────────────────────────────────────────────────────┤
│ ┌──────────────────────────────┐  ┌──────────────────────────────────────┐   │
│ │ Adoption trend               │  │ Financial exposure                   │   │
│ │ Area: activations            │  │ Stacked bars: deposits vs bonus/win  │   │
│ │ Line: adoption rate %        │  │ Line: net revenue                    │   │
│ └──────────────────────────────┘  └──────────────────────────────────────┘   │
├──────────────────────────────────────────────────────────────────────────────┤
│ ┌──────────────────────────────┐  ┌──────────────────────────────────────┐   │
│ │ 8-week projection            │  │ Rollover by game category            │   │
│ │ Bars: cost / revenue         │  │ Horizontal stacked bars              │   │
│ │ Line: uptake                 │  │ Completed / In progress / Abandoned  │   │
│ │ Dashed ref = forecast        │  │ [Category ▾]                         │   │
│ └──────────────────────────────┘  └──────────────────────────────────────┘   │
├──────────────────────────────────────────────────────────────────────────────┤
│ Suspicious accounts                                       [Risk ▾]           │
│ User | Country | Deposit | Bonus | Rollover | Payout | Win rate | Risk | …  │
│ ────────────────────────────────────────────────────────────────────────     │
│ player_amber92  DE  €200  €100  100%  €4,820  78%  HIGH  High win rate …    │
│ lucky_streak_77 UK  €500  €250  100%  €6,240  71%  HIGH  Fast rollover …    │
│ …                                                                            │
└──────────────────────────────────────────────────────────────────────────────┘
```

**Information hierarchy / business story:**

- *How big is the audience and how much of it took the offer?* → KPI row.
- *Is adoption growing or flattening?* → Adoption trend.
- *How much money is moving and how much is it costing us?* → Financial exposure.
- *Where is this heading?* → 8-week projection.
- *Are players actually clearing the 20× requirement and where?* → Rollover breakdown.
- *Is anyone gaming the promotion?* → Suspicious accounts table.

## Interactions

- Date range selector (7 / 14 / 30 days) drives the adoption and exposure charts.
- Game category filter on the rollover chart.
- Risk level filter and sortable numeric columns on the suspicious accounts table.
- Rich tooltips on every chart, formatted in EUR / percent.

## Notes

- All numbers are mock data for an interview prototype — no API calls.
- The layout is responsive for desktop and tablet widths (2-column above `xl`, single column below).
- Brand direction: dark navy surface, Flycatcher amber as the primary accent, blue/green/red for secondary signals (positive, neutral, risk).
