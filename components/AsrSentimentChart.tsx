"use client";

import { ScatterChart, Scatter, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, ZAxis } from "recharts";

type Point = { asrErrorRate: number; sentiment: number; task_success: boolean };

type Props = { data: Point[] };

export default function AsrSentimentChart({ data }: Props) {
  const success = data.filter((d) => d.task_success);
  const fail = data.filter((d) => !d.task_success);
  return (
    <div className="rounded-xl border border-gray-200 bg-white p-4 shadow-sm dark:border-gray-700 dark:bg-gray-800">
      <h3 className="mb-4 text-sm font-semibold text-gray-700 dark:text-gray-300">
        ASR error rate vs sentiment (color = task success)
      </h3>
      <ResponsiveContainer width="100%" height={300}>
        <ScatterChart margin={{ top: 8, right: 8, left: 8, bottom: 8 }}>
          <CartesianGrid strokeDasharray="3 3" className="stroke-gray-200 dark:stroke-gray-600" />
          <XAxis
            type="number"
            dataKey="asrErrorRate"
            name="ASR error rate"
            tickFormatter={(v) => `${(v * 100).toFixed(0)}%`}
          />
          <YAxis type="number" dataKey="sentiment" name="Sentiment" domain={[-0.5, 1]} />
          <ZAxis type="number" range={[50, 200]} />
          <Tooltip
            formatter={(_: unknown, __: unknown, props: { payload?: Point }) => {
              const p = props.payload;
              if (!p) return [];
              return [
                `ASR: ${(p.asrErrorRate * 100).toFixed(1)}%, Sentiment: ${p.sentiment.toFixed(2)}, Success: ${p.task_success}`,
                "",
              ];
            }}
          />
          <Legend />
          <Scatter name="Success" data={success} fill="#82ca9d" />
          <Scatter name="Failed" data={fail} fill="#ff7c7c" />
        </ScatterChart>
      </ResponsiveContainer>
    </div>
  );
}

