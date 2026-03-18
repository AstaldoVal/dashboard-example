"use client";

import { useState } from "react";
import KpiTiles from "@/components/KpiTiles";
import ChannelCharts from "@/components/ChannelCharts";
import IntentFunnel from "@/components/IntentFunnel";
import AsrSentimentChart from "@/components/AsrSentimentChart";
import RevenueChart from "@/components/RevenueChart";
import ProblemHeatmap from "@/components/ProblemHeatmap";
import {
  getKpi,
  getChannelStats,
  getIntentFunnelBars,
  getAsrSentimentScatter,
  getRevenueByWeek,
  getProblemHeatmap,
} from "@/lib/data";

export default function DashboardPage() {
  const [days, setDays] = useState(7);
  const kpi = getKpi(days);
  const channelStats = getChannelStats(days);
  const funnelBars = getIntentFunnelBars(days);
  const asrSentimentData = getAsrSentimentScatter(days);
  const revenueData = getRevenueByWeek(days);
  const heatmapData = getProblemHeatmap(days);

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <header className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
              EMPAT × SoundHound — Voice Experience Control Center
            </h1>
            <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
              Overview of voice session effectiveness, self-service, and problem hotspots.
            </p>
          </div>
          <div className="flex rounded-lg border border-gray-200 bg-white p-1 dark:border-gray-700 dark:bg-gray-800">
            <button
              type="button"
              onClick={() => setDays(7)}
              className={`rounded-md px-3 py-1.5 text-sm font-medium ${
                days === 7
                  ? "bg-gray-900 text-white dark:bg-gray-100 dark:text-gray-900"
                  : "text-gray-600 dark:text-gray-400"
              }`}
            >
              7 days
            </button>
            <button
              type="button"
              onClick={() => setDays(30)}
              className={`rounded-md px-3 py-1.5 text-sm font-medium ${
                days === 30
                  ? "bg-gray-900 text-white dark:bg-gray-100 dark:text-gray-900"
                  : "text-gray-600 dark:text-gray-400"
              }`}
            >
              30 days
            </button>
          </div>
        </header>

        <div className="space-y-8">
          <section>
            <KpiTiles kpi={kpi} days={days} />
          </section>
          <section>
            <ChannelCharts stats={channelStats} />
          </section>
          <section>
            <IntentFunnel data={funnelBars} />
          </section>
          <section className="grid gap-6 lg:grid-cols-2">
            <AsrSentimentChart data={asrSentimentData} />
            <RevenueChart data={revenueData} />
          </section>
          <section>
            <ProblemHeatmap data={heatmapData} />
          </section>
        </div>
      </div>
    </div>
  );
}

