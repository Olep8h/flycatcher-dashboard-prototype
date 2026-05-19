import {
  Bar,
  CartesianGrid,
  ComposedChart,
  Legend,
  Line,
  ReferenceLine,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import type { ProjectionPoint } from "../types/dashboard";
import { formatCurrency } from "../lib/format";
import ChartTooltip from "./ChartTooltip";
import ChartLegend from "./ChartLegend";

interface Props {
  data: ProjectionPoint[];
}

export default function ProjectionChart({ data }: Props) {
  const firstProjected = data.find((d) => d.projected)?.week;

  return (
    <ResponsiveContainer width="100%" height={260}>
      <ComposedChart data={data} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
        <CartesianGrid stroke="#243056" strokeDasharray="3 3" vertical={false} />
        <XAxis
          dataKey="week"
          stroke="#6B7494"
          tick={{ fill: "#A6AECB", fontSize: 11 }}
          tickLine={false}
          axisLine={false}
        />
        <YAxis
          yAxisId="left"
          stroke="#6B7494"
          tick={{ fill: "#A6AECB", fontSize: 11 }}
          tickLine={false}
          axisLine={false}
          tickFormatter={(v) => `€${(v / 1000).toFixed(0)}k`}
        />
        <YAxis
          yAxisId="right"
          orientation="right"
          stroke="#6B7494"
          tick={{ fill: "#A6AECB", fontSize: 11 }}
          tickLine={false}
          axisLine={false}
        />
        <Tooltip
          content={
            <ChartTooltip
              formatter={(v, name) =>
                name === "Uptake" ? (v as number).toLocaleString() : formatCurrency(v as number)
              }
            />
          }
        />
        <Legend content={<ChartLegend />} />
        {firstProjected && (
          <ReferenceLine
            x={firstProjected}
            yAxisId="left"
            stroke="#6B7494"
            strokeDasharray="4 4"
            label={{ value: "Forecast", fill: "#A6AECB", fontSize: 11, position: "insideTopRight" }}
          />
        )}
        <Bar
          yAxisId="left"
          dataKey="cost"
          name="Bonus cost"
          fill="#FFB400"
          radius={[4, 4, 0, 0]}
          fillOpacity={0.8}
        />
        <Bar
          yAxisId="left"
          dataKey="revenue"
          name="Net revenue"
          fill="#27C28D"
          radius={[4, 4, 0, 0]}
          fillOpacity={0.85}
        />
        <Line
          yAxisId="right"
          type="monotone"
          dataKey="uptake"
          name="Uptake"
          stroke="#5B8CFF"
          strokeWidth={2}
          dot={{ r: 3, fill: "#5B8CFF" }}
        />
      </ComposedChart>
    </ResponsiveContainer>
  );
}
