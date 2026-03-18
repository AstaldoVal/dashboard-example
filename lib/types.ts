export type Channel = "IVR" | "in-app" | "smart_speaker" | "mobile";

export type VoiceSession = {
  session_id: string;
  started_at: string;
  ended_at: string;
  channel: Channel;
  locale: string;
  entry_intent: string;
  resolved_intent: string;
  handoff_to_agent: boolean;
  n_turns: number;
  duration_sec: number;
  n_asr_errors: number;
  sentiment_score: number;
  task_success: boolean;
  revenue_amount: number;
};

export type Kpi = {
  totalSessions: number;
  successRate: number;
  selfServiceRate: number;
  avgSentiment: number;
  asrErrorRate: number;
};

export type ChannelStat = {
  channel: string;
  taskSuccessRate: number;
  handoffRate: number;
  sessions: number;
};

export type IntentFunnelStep = {
  name: string;
  value: number;
  fill?: string;
};

export type ProblemType = "high_asr" | "low_sentiment" | "handoff";

export type HeatmapCell = {
  intent: string;
  problemType: ProblemType;
  count: number;
};

