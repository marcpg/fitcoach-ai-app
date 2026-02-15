"use client";

import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { cn } from "@/lib/cn";
import type { ChatMessage as ChatMessageType } from "@/lib/types";

function relativeTime(timestamp: number): string {
  const seconds = Math.floor((Date.now() - timestamp) / 1000);
  if (seconds < 60) return "just now";
  const minutes = Math.floor(seconds / 60);
  if (minutes < 60) return `${minutes}m ago`;
  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `${hours}h ago`;
  const days = Math.floor(hours / 24);
  return `${days}d ago`;
}

export default function ChatMessage({
  message,
}: {
  message: ChatMessageType;
}) {
  const isUser = message.role === "user";

  return (
    <div
      className={cn(
        "flex w-full",
        isUser ? "justify-end" : "justify-start"
      )}
    >
      <div
        className={cn(
          "max-w-[85%] sm:max-w-[75%] rounded-2xl px-4 py-3",
          isUser
            ? "bg-accent-glow border border-accent/20 text-text-primary"
            : "bg-surface text-text-primary"
        )}
      >
        {isUser ? (
          <p className="text-[0.9375rem] leading-relaxed whitespace-pre-wrap">
            {message.content}
          </p>
        ) : (
          <div className="prose-fit text-[0.9375rem]">
            <ReactMarkdown remarkPlugins={[remarkGfm]}>
              {message.content}
            </ReactMarkdown>
          </div>
        )}
        <span
          className={cn(
            "block text-[0.6875rem] mt-2 tracking-wide uppercase",
            isUser ? "text-accent/40 text-right" : "text-text-secondary/50"
          )}
        >
          {relativeTime(message.timestamp)}
        </span>
      </div>
    </div>
  );
}
