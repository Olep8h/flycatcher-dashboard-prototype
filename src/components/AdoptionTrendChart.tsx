import {
  Area,
  AreaChart,
  CartesianGrid,
  Line,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import type { AdoptionPoint } from "../types/dashboard";
import { formatShortDate } from "../lib/format";
import ChartTooltip from "./ChartTooltip";

interface Props {
  data: AdoptionPoint[];
}

export default function AdoptionTrendChart({ data }: Props) {
  const chartData = data.map((d) => ({
    ...d,
    label: formatShortDate(d.date),
  }));

  return (
    <ResponsiveContainer width="100%" height={280}>
      <AreaChart data={chartData} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
        <defs>
          <linearGradient id="activatedGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#FFB400" stopOpacity={0.5} />
            <stop offset="100%" stopColor="#FFB400" stopOpacity={0} />
          </linearGradient>
        </defs>
        <CartesianGrid stroke="#243056" strokeDasharray="3 3" vertical={false} />
        <XAxis
          dataKey="label"
          stroke="#6B7494"
          tick={{ fill: "#A6AECB", fontSize: 11 }}
          tickLine={false}
          axisLine={false}
          interval="preserveStartEnd"
          minTickGap={24}
        />
        <YAxis
          yAxisId="left"
          stroke="#6B7494"
          tick={{ fill: "#A6AECB", fontSize: 11 }}
          tickLine={false}
          axisLine={false}
        />
        <YAxis
          yAxisId="right"
          orientation="right"
          stroke="#6B7494"
          tick={{ fill: "#A6AECB", fontSize: 11 }}
          tickLine={false}
          axisLine={false}
          tickFormatter={(v) => `${v}%`}
        />
        <Tooltip
          content={
            <ChartTooltip
              formatter={(v, name) =>
                name === "Adoption rate" ? `${v.toFixed(1)}%` : v.toLocaleString()
              }
            />
          }
        />
        <Area
          yAxisId="left"
          type="monotone"
          name="Activations"
          dataKey="activated"
          stroke="#FFB400"
          strokeWidth={2}
          fill="url(#activatedGrad)"
        />
        <Line
          yAxisId="right"
          type="monotone"
          name="Adoption rate"
          dataKey="adoptionRate"
          stroke="#5B8CFF"
          strokeWidth={2}
          dot={false}
        />
      </AreaChart>
    </ResponsiveContainer>
  );
}
