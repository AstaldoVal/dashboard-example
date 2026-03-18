"use client";

import type { HeatmapCell } from "@/lib/types";

type Props = { data: HeatmapCell[] };

const PROBLEM_LABELS: Record<HeatmapCell["problemType"], string> = {
  high_asr: "High ASR errors",
  low_sentiment: "Low sentiment",
  handoff: "Handoff to agent",
};

function getColor(count: number, max: number) {
  if (max === 0) return "bg-gray-100 dark:bg-gray-700";
  const ratio = count / max;
  if (ratio >= 0.7) return "bg-red-500/80 text-white";
  if (ratio >= 0.4) return "bg-amber-500/80 text-white";
  return "bg-amber-200 dark:bg-amber-900/50 text-gray-900 dark:text-gray-100";
}

export default function ProblemHeatmap({ data }: Props) {
  const intents = Array.from(new Set(data.map((d) => d.intent))).sort();
  const problemTypes: HeatmapCell["problemType"][] = ["high_asr", "low_sentiment", "handoff"];
  const grid = new Map<string, number>();
  for (const c of data) grid.set(`${c.intent}|${c.problemType}`, c.count);
  const maxCount = Math.max(0, ...data.map((d) => d.count));
  return (
    <div className="rounded-xl border border-gray-200 bg-white p-4 shadow-sm dark:border-gray-700 dark:bg-gray-800">
      <h3 className="mb-4 text-sm font-semibold text-gray-700 dark:text-gray-300">Problem hotspots (intent × type)</h3>
      <div className="overflow-x-auto">
        <table className="w-full min-w-[320px] border-collapse text-sm">
          <thead>
            <tr>
              <th className="border border-gray-200 p-2 text-left font-medium dark:border-gray-600">Intent</th>
              {problemTypes.map((pt) => (
                <th key={pt} className="border border-gray-200 p-2 text-center font-medium dark:border-gray-600">
                  {PROBLEM_LABELS[pt]}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {intents.map((intent) => (
              <tr key={intent}>
                <td className="border border-gray-200 p-2 dark:border-gray-600">{intent}</td>
                {problemTypes.map((pt) => {
                  const count = grid.get(`${intent}|${pt}`) ?? 0;
                  return (
                    <td
                      key={pt}
                      className={`border border-gray-200 p-2 text-center dark:border-gray-600 ${getColor(count, maxCount)}`}
                    >
                      {count}
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

