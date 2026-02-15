import type { LevelDefinition } from "./types";

export const LEVELS: LevelDefinition[] = [
  { level: 1, title: "Rookie", xpRequired: 0, rangeLabel: "0–10 messages" },
  { level: 2, title: "Dedicated", xpRequired: 11, rangeLabel: "11–25 messages" },
  { level: 3, title: "Warrior", xpRequired: 26, rangeLabel: "26–50 messages" },
  { level: 4, title: "Champion", xpRequired: 51, rangeLabel: "51–100 messages" },
  { level: 5, title: "Legend", xpRequired: 101, rangeLabel: "101+ messages" },
];

export function getLevelForXp(totalXp: number): LevelDefinition {
  for (let i = LEVELS.length - 1; i >= 0; i--) {
    if (totalXp >= LEVELS[i].xpRequired) {
      return LEVELS[i];
    }
  }
  return LEVELS[0];
}

export function getXpProgress(totalXp: number): {
  current: number;
  needed: number;
  percent: number;
  toNextLevel: number;
} {
  const currentLevel = getLevelForXp(totalXp);
  const currentIndex = LEVELS.findIndex((l) => l.level === currentLevel.level);
  const nextLevel = LEVELS[currentIndex + 1];

  if (!nextLevel) {
    return { current: 0, needed: 0, percent: 100, toNextLevel: 0 };
  }

  const xpIntoLevel = totalXp - currentLevel.xpRequired;
  const xpForLevel = nextLevel.xpRequired - currentLevel.xpRequired;

  return {
    current: xpIntoLevel,
    needed: xpForLevel,
    percent: Math.round((xpIntoLevel / xpForLevel) * 100),
    toNextLevel: nextLevel.xpRequired - totalXp,
  };
}
