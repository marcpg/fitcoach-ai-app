"use client";

import { cn } from "@/lib/cn";

const CARDS = [
  {
    title: "Create a 30-minute HIIT workout",
    prompt: "Create a 30-minute HIIT workout",
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M6.5 6.5a3.5 3.5 0 1 1 7 0 3.5 3.5 0 0 1-7 0Z" />
        <path d="M2 17v1a2 2 0 0 0 2 2h5" />
        <path d="M15.5 6.5a3.5 3.5 0 1 0-1 2.45" />
        <path d="M17 14l2 2m0 0l2 2m-2-2l2-2m-2 2l-2 2" />
      </svg>
    ),
  },
  {
    title: "What should I eat after working out?",
    prompt: "What should I eat after working out?",
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 21c-4-4-8-7.5-8-11a5 5 0 0 1 8-4 5 5 0 0 1 8 4c0 3.5-4 7-8 11Z" />
      </svg>
    ),
  },
  {
    title: "How do I stay motivated to exercise?",
    prompt: "How do I stay motivated to exercise?",
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M3 20h18" />
        <path d="M7 16V10" />
        <path d="M12 16V4" />
        <path d="M17 16V8" />
      </svg>
    ),
  },
  {
    title: "Design a beginner strength routine",
    prompt: "Design a beginner strength routine",
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="3" width="18" height="18" rx="2" />
        <path d="M8 7v10M12 7v10M16 7v10" />
        <path d="M3 12h18" />
      </svg>
    ),
  },
];

export default function QuickStartCards({
  onSelect,
}: {
  onSelect: (prompt: string) => void;
}) {
  return (
    <div className="flex flex-col items-center justify-center h-full px-4 py-12">
      <div className="max-w-lg w-full space-y-8">
        {/* Welcome */}
        <div className="text-center space-y-3">
          <h2 className="text-2xl font-semibold tracking-tight text-text-primary">
            Ready to crush your goals?
          </h2>
          <p className="text-sm text-text-secondary">
            Start a conversation with your AI fitness coach. Ask about workouts, nutrition, or motivation.
          </p>
        </div>

        {/* Try Asking Label */}
        <div>
          <p className="text-[0.6875rem] text-text-secondary uppercase tracking-widest mb-3">
            Try Asking
          </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {CARDS.map((card) => (
            <button
              key={card.title}
              onClick={() => onSelect(card.prompt)}
              className={cn(
                "group relative text-left p-4 rounded-xl",
                "bg-surface border border-border",
                "transition-all duration-300 ease-out",
                "hover:border-accent/40 hover:bg-surface-hover",
                "hover:shadow-[0_0_30px_-10px_rgba(57,255,20,0.15)]",
                "active:scale-[0.98]"
              )}
            >
              <div className="flex items-center gap-3">
                <div
                  className={cn(
                    "flex-shrink-0 w-9 h-9 rounded-lg flex items-center justify-center",
                    "bg-accent/10 text-accent/60",
                    "transition-colors duration-300",
                    "group-hover:bg-accent/15 group-hover:text-accent"
                  )}
                >
                  {card.icon}
                </div>
                <span
                  className={cn(
                    "text-sm font-medium text-text-primary",
                    "transition-colors duration-300",
                    "group-hover:text-accent"
                  )}
                >
                  {card.title}
                </span>
              </div>
            </button>
          ))}
        </div>
        </div>
      </div>
    </div>
  );
}
