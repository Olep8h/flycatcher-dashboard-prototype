import {
  Bar,
  BarChart,
  CartesianGrid,
  Legend,
  Line,
  ComposedChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import type { ExposurePoint } from "../types/dashboard";
import { formatCurrency, formatShortDate } from "../lib/format";
import ChartTooltip from "./ChartTooltip";
import ChartLegend from "./ChartLegend";

void BarChart;

interface Props {
  data: ExposurePoint[];
}

export default function FinancialExposureChart({ data }: Props) {
  const chartData = data.map((d) => ({ ...d, label: formatShortDate(d.date) }));

  return (
    <ResponsiveContainer width="100%" height={280}>
      <ComposedChart data={chartData} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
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
          stroke="#6B7494"
          tick={{ fill: "#A6AECB", fontSize: 11 }}
          tickLine={false}
          axisLine={false}
          tickFormatter={(v) => `€${(v / 1000).toFixed(0)}k`}
        />
        <Tooltip content={<ChartTooltip formatter={(v) => formatCurrency(v as number)} />} />
        <Legend content={<ChartLegend />} />
        <Bar dataKey="deposits" name="Deposits" stackId="a" fill="#5B8CFF" radius={[4, 4, 0, 0]} />
        <Bar dataKey="bonusCost" name="Bonus cost" stackId="b" fill="#FFB400" radius={[4, 4, 0, 0]} />
        <Bar dataKey="winnings" name="Winnings paid" stackId="b" fill="#E5484D" radius={[4, 4, 0, 0]} />
        <Line
          type="monotone"
          dataKey="netRevenue"
          name="Net revenue"
          stroke="#27C28D"
          strokeWidth={2}
          dot={false}
        />
      </ComposedChart>
    </ResponsiveContainer>
  );
}
