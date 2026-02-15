export interface ChatMessage {
  id: string;
  role: "user" | "assistant";
  content: string;
  timestamp: number;
}

export interface GamificationState {
  messageCount: number;
  level: number;
  totalXp: number;
  currentStreak: number;
  bestStreak: number;
  lastActiveDate: string | null;
  memberSince: string;
}

export interface LevelDefinition {
  level: number;
  title: string;
  xpRequired: number;
  rangeLabel: string;
}
