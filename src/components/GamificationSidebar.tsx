"use client";

import { cn } from "@/lib/cn";
import type { GamificationState, LevelDefinition } from "@/lib/types";
import { LEVELS } from "@/lib/levels";

export default function GamificationSidebar({
  level,
  progress,
  state,
}: {
  level: LevelDefinition;
  progress: { current: number; needed: number; percent: number; toNextLevel: number };
  state: GamificationState;
}) {
  const isMaxLevel = level.level === LEVELS[LEVELS.length - 1].level;

  return (
    <div className="flex flex-col h-full w-full bg-surface overflow-y-auto">
      {/* Header */}
      <div className="p-6 pb-0">
        <h2 className="text-[0.6875rem] text-text-secondary uppercase tracking-widest">
          Progress
        </h2>
      </div>

      {/* Level Badge */}
      <div className="flex flex-col items-center px-6 pt-6 pb-5">
        <div
          className={cn(
            "relative w-20 h-20 rounded-full flex items-center justify-center",
            "border-2 border-accent/60",
            "shadow-[0_0_25px_-5px_rgba(57,255,20,0.3)]"
          )}
        >
          <div className="absolute inset-0 rounded-full bg-accent/5" />
          <span className="relative text-2xl font-bold text-accent tabular-nums">
            {level.level}
          </span>
        </div>
        <span className="mt-3 text-[0.6875rem] text-text-secondary uppercase tracking-widest">
          Level {level.level}
        </span>
        <span className="mt-1 text-base font-semibold text-accent">
          {level.title}
        </span>
        <div className="mt-3 flex flex-col items-center gap-0.5 text-xs text-text-secondary">
          <span>
            <span className="text-text-primary tabular-nums font-medium">{state.messageCount}</span> messages
          </span>
          {!isMaxLevel && (
            <span>
              <span className="text-text-primary tabular-nums font-medium">{progress.toNextLevel}</span> to next level
            </span>
          )}
        </div>

        {/* XP Bar */}
        <div className="w-full mt-4">
          <div className="h-1.5 bg-border rounded-full overflow-hidden">
            <div
              className="h-full bg-accent rounded-full transition-all duration-700 ease-out"
              style={{ width: `${progress.percent}%` }}
            />
          </div>
        </div>
      </div>

      {/* Divider */}
      <div className="mx-6 border-t border-border" />

      {/* Your Stats */}
      <div className="px-6 py-5">
        <h3 className="text-[0.6875rem] text-text-secondary uppercase tracking-widest mb-3">
          Your Stats
        </h3>
        <div className="space-y-2.5">
          <div className="flex items-center justify-between">
            <span className="text-xs text-text-secondary">Total Messages</span>
            <span className="text-xs font-medium text-text-primary tabular-nums">
              {state.messageCount}
            </span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-xs text-text-secondary">Current Streak</span>
            <span className="text-xs font-medium text-text-primary tabular-nums">
              {state.currentStreak} {state.currentStreak === 1 ? "day" : "days"}
            </span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-xs text-text-secondary">Best Streak</span>
            <span className="text-xs font-medium text-text-primary tabular-nums">
              {state.bestStreak} {state.bestStreak === 1 ? "day" : "days"}
            </span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-xs text-text-secondary">Member Since</span>
            <span className="text-xs font-medium text-text-primary">
              {state.memberSince}
            </span>
          </div>
        </div>
      </div>

      {/* Divider */}
      <div className="mx-6 border-t border-border" />

      {/* Level Roadmap */}
      <div className="px-6 py-5 mb-auto">
        <h3 className="text-[0.6875rem] text-text-secondary uppercase tracking-widest mb-3">
          Level Roadmap
        </h3>
        <div className="space-y-2">
          {LEVELS.map((l) => {
            const isCurrent = l.level === level.level;
            const isCompleted = l.level < level.level;
            return (
              <div
                key={l.level}
                className={cn(
                  "flex items-center justify-between py-1.5 px-2 rounded-lg text-xs",
                  isCurrent && "bg-accent/10"
                )}
              >
                <div className="flex items-center gap-2 min-w-0">
                  {/* Indicator dot */}
                  <div
                    className={cn(
                      "w-1.5 h-1.5 rounded-full flex-shrink-0",
                      isCurrent
                        ? "bg-accent shadow-[0_0_6px_rgba(57,255,20,0.5)]"
                        : isCompleted
                          ? "bg-accent/40"
                          : "bg-border"
                    )}
                  />
                  <span
                    className={cn(
                      "font-medium",
                      isCurrent
                        ? "text-accent"
                        : isCompleted
                          ? "text-text-primary"
                          : "text-text-secondary"
                    )}
                  >
                    {l.title}
                  </span>
                  <span className="text-text-secondary/60 hidden sm:inline">
                    — {l.rangeLabel}
                  </span>
                </div>
                {isCurrent && (
                  <span className="text-[0.625rem] text-accent font-medium flex-shrink-0 ml-2">
                    Current
                  </span>
                )}
              </div>
            );
          })}
        </div>
      </div>

    </div>
  );
}
