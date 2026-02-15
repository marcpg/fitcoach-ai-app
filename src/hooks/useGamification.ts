"use client";

import { useState, useEffect, useCallback } from "react";
import type { GamificationState, LevelDefinition } from "@/lib/types";
import { getLevelForXp, getXpProgress } from "@/lib/levels";
import { storage, STORAGE_KEYS } from "@/lib/storage";

function getTodayDate(): string {
  return new Date().toISOString().split("T")[0];
}

function formatMemberSince(): string {
  return new Date().toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

const INITIAL_STATE: GamificationState = {
  messageCount: 0,
  level: 1,
  totalXp: 0,
  currentStreak: 0,
  bestStreak: 0,
  lastActiveDate: null,
  memberSince: formatMemberSince(),
};

export function useGamification() {
  const [state, setState] = useState<GamificationState>(INITIAL_STATE);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    const saved = storage.get<Partial<GamificationState>>(STORAGE_KEYS.GAMIFICATION);
    if (saved) {
      // Backfill any fields missing from older saved data
      const merged: GamificationState = {
        ...INITIAL_STATE,
        ...saved,
        memberSince: saved.memberSince || formatMemberSince(),
        currentStreak: saved.currentStreak ?? 0,
        bestStreak: saved.bestStreak ?? 0,
        lastActiveDate: saved.lastActiveDate ?? null,
      };
      setState(merged);
      storage.set(STORAGE_KEYS.GAMIFICATION, merged);
    } else {
      // First visit — persist initial state with today's member since
      const initial = { ...INITIAL_STATE, memberSince: formatMemberSince() };
      setState(initial);
      storage.set(STORAGE_KEYS.GAMIFICATION, initial);
    }
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (hydrated) {
      storage.set(STORAGE_KEYS.GAMIFICATION, state);
    }
  }, [state, hydrated]);

  const addXp = useCallback(
    (
      amount: number = 1
    ): { leveledUp: boolean; newLevel?: LevelDefinition } => {
      const today = getTodayDate();
      const newTotalXp = state.totalXp + amount;
      const newMessageCount = state.messageCount + 1;
      const oldLevel = getLevelForXp(state.totalXp);
      const newLevel = getLevelForXp(newTotalXp);

      // Streak logic
      let newStreak = state.currentStreak;
      if (state.lastActiveDate === null) {
        // First ever message
        newStreak = 1;
      } else if (state.lastActiveDate === today) {
        // Same day, streak unchanged
      } else {
        const yesterday = new Date();
        yesterday.setDate(yesterday.getDate() - 1);
        const yesterdayStr = yesterday.toISOString().split("T")[0];
        if (state.lastActiveDate === yesterdayStr) {
          newStreak = state.currentStreak + 1;
        } else {
          newStreak = 1;
        }
      }

      const newBestStreak = Math.max(state.bestStreak, newStreak);

      setState({
        messageCount: newMessageCount,
        level: newLevel.level,
        totalXp: newTotalXp,
        currentStreak: newStreak,
        bestStreak: newBestStreak,
        lastActiveDate: today,
        memberSince: state.memberSince,
      });

      if (newLevel.level > oldLevel.level) {
        return { leveledUp: true, newLevel };
      }
      return { leveledUp: false };
    },
    [state]
  );

  const currentLevel = getLevelForXp(state.totalXp);
  const progress = getXpProgress(state.totalXp);

  return { state, currentLevel, progress, addXp, hydrated };
}
