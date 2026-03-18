# EMPAT × SoundHound — Voice Experience Control Center

Demo dashboard for EMPAT client **SoundHound**: voice session effectiveness, self-service resolution, and problem hotspots. Built with Next.js 14 and Recharts. All data is **mock** for prototype/demo purposes.

## What it shows

- **KPI tiles:** Total sessions, task success rate, self-service rate, average sentiment, ASR error rate (last 7 or 30 days).
- **Channel charts:** Task success rate and handoff rate by channel (IVR, in-app, smart_speaker, mobile).
- **Intent funnel:** Sessions by entry intent, with success and self-service breakdown.
- **ASR vs sentiment:** Scatter plot of ASR error rate vs sentiment, colored by task success.
- **Revenue:** Revenue attributed to voice sessions by week.
- **Problem heatmap:** Intent × problem type (high ASR, low sentiment, handoff) with session counts.

## Run locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). Use the **7 days / 30 days** toggle in the header to change the period.

## Stack

- Next.js 14 (App Router), TypeScript, Tailwind CSS
- Recharts for all charts
- Mock data in `lib/data.ts` (voice_sessions schema: channel, intent, handoff, sentiment, ASR, revenue, etc.)

## Connecting real data

Replace the functions in `lib/data.ts` with API or DB calls returning the same shapes (`Kpi`, `ChannelStat`, `IntentFunnelBar`, etc.). The dashboard components accept the same props.

