"use client";

import type { Kpi } from "@/lib/types";

const INFO_ICON = (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="h-4 w-4 shrink-0">
    <path
      fillRule="evenodd"
      d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a.75.75 0 000 1.5h.253a.25.25 0 01.244.304l-.459 2.066A1.75 1.75 0 0010.25 15h1.5a.75.75 0 000-1.5h-.253a.25.25 0 01-.244-.304l.459-2.066A1.75 1.75 0 009.75 9H9z"
      clipRule="evenodd"
    />
  </svg>
);

type TileProps = {
  label: string;
  value: number;
  format?: "number" | "percent";
  tooltip: string;
};

function Tile({ label, value, format = "number", tooltip }: TileProps) {
  const display = format === "percent" ? `${(value * 100).toFixed(1)}%` : value.toLocaleString();
  return (
    <div className="relative rounded-xl border border-gray-200 bg-white p-4 shadow-sm dark:border-gray-700 dark:bg-gray-800">
      <div className="group absolute right-2 top-2">
        <span className="cursor-help text-gray-400 hover:text-gray-600 dark:hover:text-gray-300" title={tooltip}>
          {INFO_ICON}
          <span className="absolute right-0 top-full z-10 mt-1.5 hidden w-64 rounded-lg border border-gray-200 bg-gray-900 px-3 py-2 text-xs font-normal text-gray-100 shadow-lg group-hover:block dark:border-gray-600 dark:bg-gray-800">
            {tooltip}
          </span>
        </span>
      </div>
      <p className="pr-6 text-sm font-medium text-gray-500 dark:text-gray-400">{label}</p>
      <p className="mt-1 text-2xl font-semibold text-gray-900 dark:text-white">{display}</p>
    </div>
  );
}

const TOOLTIPS = {
  totalSessions:
    "Number of voice sessions (IVR, in-app, smart speaker, mobile) in the selected period. The base volume for all other metrics.",
  taskSuccess:
    "Share of sessions where the user achieved their goal (e.g. completed order, got balance, resolved issue). Core measure of voice channel effectiveness.",
  selfService:
    "Share of sessions where the user completed their task via voice without being transferred to a live agent. Higher = voice channel truly offloads support and enables self-service.",
  avgSentiment:
    "Average tone/sentiment of the user during the session (from voice or feedback). Shows how positively the dialogue was perceived; drops often link to repeats, system misunderstandings, or a poor flow.",
  asrError:
    "Share of speech recognition (ASR) errors relative to the number of turns in the dialogue. Higher = the system mishears or confuses words more often, leading to wrong intents, repeats, and usually lower sentiment and self-service.",
} as const;

type Props = { kpi: Kpi; days: number };

export default function KpiTiles({ kpi, days }: Props) {
  return (
    <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
      <Tile label={`Total sessions (${days}d)`} value={kpi.totalSessions} tooltip={TOOLTIPS.totalSessions} />
      <Tile label="Task success rate" value={kpi.successRate} format="percent" tooltip={TOOLTIPS.taskSuccess} />
      <Tile label="Self-service rate" value={kpi.selfServiceRate} format="percent" tooltip={TOOLTIPS.selfService} />
      <Tile label="Avg sentiment" value={kpi.avgSentiment} tooltip={TOOLTIPS.avgSentiment} />
      <Tile label="ASR error rate" value={kpi.asrErrorRate} format="percent" tooltip={TOOLTIPS.asrError} />
    </div>
  );
}

