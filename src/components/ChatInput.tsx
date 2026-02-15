"use client";

import { useState, useRef, useCallback, type KeyboardEvent, type FormEvent } from "react";
import { cn } from "@/lib/cn";

export default function ChatInput({
  onSend,
  isLoading,
}: {
  onSend: (content: string) => void;
  isLoading: boolean;
}) {
  const [input, setInput] = useState("");
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  const adjustHeight = useCallback(() => {
    const el = textareaRef.current;
    if (!el) return;
    el.style.height = "auto";
    el.style.height = `${Math.min(el.scrollHeight, 120)}px`;
  }, []);

  const handleSubmit = useCallback(
    (e?: FormEvent) => {
      e?.preventDefault();
      const trimmed = input.trim();
      if (!trimmed || isLoading) return;
      onSend(trimmed);
      setInput("");
      if (textareaRef.current) {
        textareaRef.current.style.height = "auto";
      }
    },
    [input, isLoading, onSend]
  );

  const handleKeyDown = useCallback(
    (e: KeyboardEvent<HTMLTextAreaElement>) => {
      if (e.key === "Enter" && !e.shiftKey) {
        e.preventDefault();
        handleSubmit();
      }
    },
    [handleSubmit]
  );

  return (
    <form
      onSubmit={handleSubmit}
      className="flex items-end gap-3 p-4 border-t border-border bg-background"
    >
      <div className="relative flex-1">
        <textarea
          ref={textareaRef}
          value={input}
          onChange={(e) => {
            setInput(e.target.value);
            adjustHeight();
          }}
          onKeyDown={handleKeyDown}
          placeholder={isLoading ? "Thinking..." : "Ask your coach anything..."}
          disabled={isLoading}
          rows={1}
          className={cn(
            "w-full resize-none rounded-xl bg-surface border border-border px-4 py-3",
            "text-[0.9375rem] text-text-primary placeholder:text-text-secondary/50",
            "focus:outline-none focus:border-accent/40 focus:ring-1 focus:ring-accent/20",
            "transition-colors duration-200",
            "disabled:opacity-40 disabled:cursor-not-allowed"
          )}
        />
      </div>
      <button
        type="submit"
        disabled={!input.trim() || isLoading}
        className={cn(
          "flex-shrink-0 w-11 h-11 flex items-center justify-center",
          "rounded-xl bg-accent text-background",
          "transition-all duration-200",
          "hover:bg-accent-dim hover:shadow-[0_0_20px_rgba(57,255,20,0.2)]",
          "active:scale-95",
          "disabled:opacity-20 disabled:hover:shadow-none disabled:hover:bg-accent disabled:active:scale-100"
        )}
      >
        <svg
          width="18"
          height="18"
          viewBox="0 0 18 18"
          fill="none"
          className="translate-y-[-1px]"
        >
          <path
            d="M9 15V3M9 3L3.5 8.5M9 3L14.5 8.5"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </button>
    </form>
  );
}
