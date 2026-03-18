"use client";

import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";
import type { ChannelStat } from "@/lib/types";

type Props = { stats: ChannelStat[] };

export default function ChannelCharts({ stats }: Props) {
  return (
    <div className="grid gap-6 lg:grid-cols-2">
      <div className="rounded-xl border border-gray-200 bg-white p-4 shadow-sm dark:border-gray-700 dark:bg-gray-800">
        <h3 className="mb-4 text-sm font-semibold text-gray-700 dark:text-gray-300">Task success rate by channel</h3>
        <ResponsiveContainer width="100%" height={260}>
          <BarChart data={stats} margin={{ top: 8, right: 8, left: 8, bottom: 8 }}>
            <CartesianGrid strokeDasharray="3 3" className="stroke-gray-200 dark:stroke-gray-600" />
            <XAxis dataKey="channel" tick={{ fontSize: 12 }} />
            <YAxis tick={{ fontSize: 12 }} tickFormatter={(v) => `${(v * 100).toFixed(0)}%`} domain={[0, 1]} />
            <Tooltip
              cursor={{ fill: "rgba(148, 163, 184, 0.18)" }}
              formatter={(v) => (v != null ? [`${(Number(v) * 100).toFixed(1)}%`, "Rate"] : [])}
            />
            <Bar dataKey="taskSuccessRate" name="Success rate" fill="#82ca9d" radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
      <div className="rounded-xl border border-gray-200 bg-white p-4 shadow-sm dark:border-gray-700 dark:bg-gray-800">
        <h3 className="mb-4 text-sm font-semibold text-gray-700 dark:text-gray-300">Handoff rate by channel</h3>
        <ResponsiveContainer width="100%" height={260}>
          <BarChart data={stats} margin={{ top: 8, right: 8, left: 8, bottom: 8 }}>
            <CartesianGrid strokeDasharray="3 3" className="stroke-gray-200 dark:stroke-gray-600" />
            <XAxis dataKey="channel" tick={{ fontSize: 12 }} />
            <YAxis tick={{ fontSize: 12 }} tickFormatter={(v) => `${(v * 100).toFixed(0)}%`} domain={[0, 1]} />
            <Tooltip
              cursor={{ fill: "rgba(148, 163, 184, 0.18)" }}
              formatter={(v) => (v != null ? [`${(Number(v) * 100).toFixed(1)}%`, "Handoff rate"] : [])}
            />
            <Bar dataKey="handoffRate" name="Handoff rate" fill="#ff7c7c" radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

