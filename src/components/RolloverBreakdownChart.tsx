import {
  Bar,
  BarChart,
  CartesianGrid,
  Legend,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import type { GameCategory, RolloverBreakdown } from "../types/dashboard";
import ChartTooltip from "./ChartTooltip";
import ChartLegend from "./ChartLegend";

interface Props {
  data: RolloverBreakdown[];
  filter: GameCategory | "All";
}

export default function RolloverBreakdownChart({ data, filter }: Props) {
  const filtered = filter === "All" ? data : data.filter((d) => d.category === filter);

  return (
    <ResponsiveContainer width="100%" height={260}>
      <BarChart
        layout="vertical"
        data={filtered}
        margin={{ top: 10, right: 10, left: 10, bottom: 0 }}
      >
        <CartesianGrid stroke="#243056" strokeDasharray="3 3" horizontal={false} />
        <XAxis
          type="number"
          stroke="#6B7494"
          tick={{ fill: "#A6AECB", fontSize: 11 }}
          tickLine={false}
          axisLine={false}
          tickFormatter={(v) => `${v}%`}
          domain={[0, 100]}
        />
        <YAxis
          type="category"
          dataKey="category"
          stroke="#6B7494"
          tick={{ fill: "#A6AECB", fontSize: 11 }}
          tickLine={false}
          axisLine={false}
          width={90}
        />
        <Tooltip content={<ChartTooltip formatter={(v) => `${v}%`} />} cursor={{ fill: "rgba(255,255,255,0.03)" }} />
        <Legend content={<ChartLegend />} />
        <Bar dataKey="completed" name="Completed" stackId="r" fill="#27C28D" radius={[4, 0, 0, 4]} />
        <Bar dataKey="inProgress" name="In progress" stackId="r" fill="#5B8CFF" />
        <Bar dataKey="abandoned" name="Abandoned" stackId="r" fill="#E5484D" radius={[0, 4, 4, 0]} />
      </BarChart>
    </ResponsiveContainer>
  );
}
