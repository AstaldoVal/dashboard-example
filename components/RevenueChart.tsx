"use client";

import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";

type Point = { week: string; revenue: number };

type Props = { data: Point[] };

export default function RevenueChart({ data }: Props) {
  return (
    <div className="rounded-xl border border-gray-200 bg-white p-4 shadow-sm dark:border-gray-700 dark:bg-gray-800">
      <h3 className="mb-4 text-sm font-semibold text-gray-700 dark:text-gray-300">
        Revenue attributed to voice sessions (by week)
      </h3>
      <ResponsiveContainer width="100%" height={260}>
        <AreaChart data={data} margin={{ top: 8, right: 8, left: 8, bottom: 8 }}>
          <CartesianGrid strokeDasharray="3 3" className="stroke-gray-200 dark:stroke-gray-600" />
          <XAxis
            dataKey="week"
            tick={{ fontSize: 11 }}
            tickFormatter={(v) => (typeof v === "string" ? v.slice(5) : String(v))}
            minTickGap={24}
          />
          <YAxis tick={{ fontSize: 12 }} />
          <Tooltip formatter={(v) => (v != null ? [`$${Number(v).toLocaleString()}`, "Revenue"] : [])} />
          <Area type="monotone" dataKey="revenue" stroke="#8884d8" fill="#8884d8" fillOpacity={0.4} />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}

