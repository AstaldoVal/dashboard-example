import type { VoiceSession, Kpi, ChannelStat, IntentFunnelStep, HeatmapCell } from "./types";

const CHANNELS = ["IVR", "in-app", "smart_speaker", "mobile"] as const;
const INTENTS = [
  "check_balance",
  "pay_bill",
  "order_status",
  "cancel_subscription",
  "tech_support",
  "booking",
  "faq",
];
const LOCALES = ["en-US", "pt-PT", "es-ES"];

/** Fixed "now" so server and client render the same data (avoids hydration mismatch). */
const MOCK_NOW = new Date("2025-03-15T12:00:00.000Z").getTime();

/** Seeded RNG (mulberry32) for deterministic mock data. */
function createSeededRandom(seed: number) {
  return function next() {
    seed |= 0;
    seed = (seed + 0x6d2b79f5) | 0;
    const t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    return ((t + (t ^ (t >>> 7)) * 0x85ebca6b) >>> 0) / 0xffffffff;
  };
}

function generateSessions(): VoiceSession[] {
  const rng = createSeededRandom(12345);
  const randomInt = (min: number, max: number) => Math.floor(rng() * (max - min + 1)) + min;
  const randomPick = <T,>(arr: readonly T[]): T => arr[Math.floor(rng() * arr.length)];
  const randomBool = (prob: number) => rng() < prob;

  const sessions: VoiceSession[] = [];
  const dayMs = 24 * 60 * 60 * 1000;
  for (let i = 0; i < 180; i++) {
    const daysAgo = randomInt(0, 25);
    const start = new Date(MOCK_NOW - daysAgo * dayMs - randomInt(0, dayMs - 1));
    const durationSec = randomInt(30, 420);
    const end = new Date(start.getTime() + durationSec * 1000);
    const nTurns = randomInt(2, 25);
    const nAsrErrors = randomBool(0.35) ? randomInt(1, nTurns) : 0;
    const sentimentScore = rng() * 2 - 0.3;
    const taskSuccess = randomBool(sentimentScore > 0.2 ? 0.75 : 0.35);
    const handoff = !taskSuccess && randomBool(0.6);
    const revenue = taskSuccess && randomBool(0.4) ? randomInt(10, 250) : 0;
    sessions.push({
      session_id: `sess-${1000 + i}`,
      started_at: start.toISOString(),
      ended_at: end.toISOString(),
      channel: randomPick(CHANNELS),
      locale: randomPick(LOCALES),
      entry_intent: randomPick(INTENTS),
      resolved_intent: randomPick(INTENTS),
      handoff_to_agent: handoff,
      n_turns: nTurns,
      duration_sec: durationSec,
      n_asr_errors: nAsrErrors,
      sentiment_score: Math.round(sentimentScore * 100) / 100,
      task_success: taskSuccess,
      revenue_amount: revenue,
    });
  }
  return sessions;
}

let cachedSessions: VoiceSession[] | null = null;

export function getSessions(): VoiceSession[] {
  if (!cachedSessions) cachedSessions = generateSessions();
  return cachedSessions;
}

export function getSessionsForPeriod(days: number): VoiceSession[] {
  const sessions = getSessions();
  const cutoff = MOCK_NOW - days * 24 * 60 * 60 * 1000;
  return sessions.filter((s) => new Date(s.started_at).getTime() >= cutoff);
}

export function getKpi(days: number): Kpi {
  const sessions = getSessionsForPeriod(days);
  if (sessions.length === 0) {
    return {
      totalSessions: 0,
      successRate: 0,
      selfServiceRate: 0,
      avgSentiment: 0,
      asrErrorRate: 0,
    };
  }
  const successful = sessions.filter((s) => s.task_success).length;
  const selfService = sessions.filter((s) => !s.handoff_to_agent && s.task_success).length;
  const totalTurns = sessions.reduce((a, s) => a + s.n_turns, 0);
  const totalAsrErrors = sessions.reduce((a, s) => a + s.n_asr_errors, 0);
  return {
    totalSessions: sessions.length,
    successRate: successful / sessions.length,
    selfServiceRate: selfService / sessions.length,
    avgSentiment: sessions.reduce((a, s) => a + s.sentiment_score, 0) / sessions.length,
    asrErrorRate: totalTurns > 0 ? totalAsrErrors / totalTurns : 0,
  };
}

export function getChannelStats(days: number): ChannelStat[] {
  const sessions = getSessionsForPeriod(days);
  const byChannel = new Map<string, { success: number; handoff: number; total: number }>();
  for (const s of sessions) {
    const cur = byChannel.get(s.channel) ?? { success: 0, handoff: 0, total: 0 };
    cur.total++;
    if (s.task_success) cur.success++;
    if (s.handoff_to_agent) cur.handoff++;
    byChannel.set(s.channel, cur);
  }
  return Array.from(byChannel.entries()).map(([channel, v]) => ({
    channel,
    taskSuccessRate: v.total ? v.success / v.total : 0,
    handoffRate: v.total ? v.handoff / v.total : 0,
    sessions: v.total,
  }));
}

export function getIntentFunnel(days: number): IntentFunnelStep[] {
  const sessions = getSessionsForPeriod(days);
  const byIntent = new Map<string, { total: number; success: number; noHandoff: number }>();
  for (const s of sessions) {
    const cur = byIntent.get(s.entry_intent) ?? { total: 0, success: 0, noHandoff: 0 };
    cur.total++;
    if (s.task_success) cur.success++;
    if (!s.handoff_to_agent) cur.noHandoff++;
    byIntent.set(s.entry_intent, cur);
  }
  const entries = Array.from(byIntent.entries())
    .map(([name, v]) => ({ name, ...v }))
    .sort((a, b) => b.total - a.total);
  return [
    ...entries.map((e) => ({ name: e.name, value: e.total, fill: "#8884d8" })),
    ...entries.map((e) => ({ name: `${e.name} (success)`, value: e.success, fill: "#82ca9d" })),
    ...entries.map((e) => ({ name: `${e.name} (self-serv)`, value: e.noHandoff, fill: "#ffc658" })),
  ].filter((s) => s.value > 0);
}

export type IntentFunnelBar = { intent: string; total: number; success: number; selfService: number };

export function getIntentFunnelBars(days: number): IntentFunnelBar[] {
  const sessions = getSessionsForPeriod(days);
  const byIntent = new Map<string, { total: number; success: number; noHandoff: number }>();
  for (const s of sessions) {
    const cur = byIntent.get(s.entry_intent) ?? { total: 0, success: 0, noHandoff: 0 };
    cur.total++;
    if (s.task_success) cur.success++;
    if (!s.handoff_to_agent) cur.noHandoff++;
    byIntent.set(s.entry_intent, cur);
  }
  return Array.from(byIntent.entries())
    .map(([intent, v]) => ({ intent, total: v.total, success: v.success, selfService: v.noHandoff }))
    .sort((a, b) => b.total - a.total);
}

export function getAsrSentimentScatter(days: number): { asrErrorRate: number; sentiment: number; task_success: boolean }[] {
  const sessions = getSessionsForPeriod(days);
  // Keep this chart visually readable for the demo:
  // - drop near-zero ASR points (otherwise it becomes a vertical line at 0%)
  // - add tiny jitter so points don't stack perfectly
  // - clamp sentiment to the chart's y-domain
  const rng = createSeededRandom(9000 + days);
  const clamp = (v: number, min: number, max: number) => Math.min(max, Math.max(min, v));

  const points = sessions
    .map((s) => {
      const rawAsr = s.n_turns > 0 ? s.n_asr_errors / s.n_turns : 0;
      if (rawAsr < 0.01) return null; // drop 0% / near-0% demo clutter
      const jitteredAsr = clamp(rawAsr + (rng() - 0.5) * 0.01, 0, 1);
      const jitteredSentiment = clamp(s.sentiment_score + (rng() - 0.5) * 0.06, -0.5, 1);
      return { asrErrorRate: jitteredAsr, sentiment: jitteredSentiment, task_success: s.task_success };
    })
    .filter((p): p is { asrErrorRate: number; sentiment: number; task_success: boolean } => p !== null);

  // Downsample if needed (keeps UI snappy and avoids overplotting)
  const MAX_POINTS = 45;
  if (points.length <= MAX_POINTS) return points;
  const step = Math.ceil(points.length / MAX_POINTS);
  return points.filter((_, idx) => idx % step === 0);
}

export function getRevenueByWeek(days: number): { week: string; revenue: number }[] {
  // For the demo, a strict "bucket by week-start" produces too few points (e.g. only 2 for 7d),
  // which makes the curve look like a sharp corner. Instead, we plot a rolling weekly revenue
  // (7-day window) for each day in the selected range. It's still "by week" in meaning, but smoother.
  const sessions = getSessionsForPeriod(days);
  const dayMs = 24 * 60 * 60 * 1000;
  const cutoff = MOCK_NOW - days * dayMs;

  const points: { week: string; revenue: number }[] = [];
  for (let t = cutoff; t <= MOCK_NOW; t += dayMs) {
    const windowStart = t - 6 * dayMs;
    let sum = 0;
    for (const s of sessions) {
      const ts = new Date(s.started_at).getTime();
      if (ts >= windowStart && ts <= t) sum += s.revenue_amount;
    }
    points.push({ week: new Date(t).toISOString().slice(0, 10), revenue: sum });
  }
  return points;
}

const ASR_THRESHOLD = 0.15;
const SENTIMENT_THRESHOLD = 0.2;

export function getProblemHeatmap(days: number): HeatmapCell[] {
  const sessions = getSessionsForPeriod(days);
  const grid = new Map<string, number>();
  for (const s of sessions) {
    const asrRate = s.n_turns > 0 ? s.n_asr_errors / s.n_turns : 0;
    if (asrRate >= ASR_THRESHOLD) {
      const k = `${s.entry_intent}|high_asr`;
      grid.set(k, (grid.get(k) ?? 0) + 1);
    }
    if (s.sentiment_score < SENTIMENT_THRESHOLD) {
      const k = `${s.entry_intent}|low_sentiment`;
      grid.set(k, (grid.get(k) ?? 0) + 1);
    }
    if (s.handoff_to_agent) {
      const k = `${s.entry_intent}|handoff`;
      grid.set(k, (grid.get(k) ?? 0) + 1);
    }
  }
  return Array.from(grid.entries()).map(([key, count]) => {
    const [intent, problemType] = key.split("|");
    return { intent, problemType: problemType as HeatmapCell["problemType"], count };
  });
}

