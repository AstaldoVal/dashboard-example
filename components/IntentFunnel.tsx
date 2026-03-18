"use client";

import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from "recharts";
import type { IntentFunnelBar } from "@/lib/data";

type Props = { data: IntentFunnelBar[] };

export default function IntentFunnel({ data }: Props) {
  return (
    <div className="rounded-xl border border-gray-200 bg-white p-4 shadow-sm dark:border-gray-700 dark:bg-gray-800">
      <h3 className="mb-4 text-sm font-semibold text-gray-700 dark:text-gray-300">
        Funnel: entry intent → success → self-service
      </h3>
      <ResponsiveContainer width="100%" height={320}>
        <BarChart
          data={data}
          margin={{ top: 8, right: 8, left: 8, bottom: 8 }}
          layout="vertical"
          barCategoryGap={24}
          barGap={10}
        >
          <CartesianGrid strokeDasharray="3 3" className="stroke-gray-200 dark:stroke-gray-600" />
          <XAxis type="number" tick={{ fontSize: 12 }} />
          <YAxis type="category" dataKey="intent" width={110} tick={{ fontSize: 11 }} />
          <Tooltip cursor={{ fill: "rgba(148, 163, 184, 0.18)" }} />
          <Legend />
          <Bar dataKey="total" name="Sessions" fill="#8884d8" radius={[0, 0, 0, 0]} />
          <Bar dataKey="success" name="Success" fill="#82ca9d" radius={[0, 0, 0, 0]} />
          <Bar dataKey="selfService" name="Self-service" fill="#ffc658" radius={[0, 4, 4, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}

