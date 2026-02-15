"use client";

import { useState, useEffect, useRef } from "react";
import { useChat } from "@/hooks/useChat";
import { useGamification } from "@/hooks/useGamification";
import ChatMessage from "@/components/ChatMessage";
import ChatInput from "@/components/ChatInput";
import TypingIndicator from "@/components/TypingIndicator";
import QuickStartCards from "@/components/QuickStartCards";
import GamificationSidebar from "@/components/GamificationSidebar";
import MobileSidebar from "@/components/MobileSidebar";
import { triggerLevelUp } from "@/components/LevelUpCelebration";
import { cn } from "@/lib/cn";

export default function Home() {
  const { messages, isLoading, sendMessage, hydrated: chatHydrated } = useChat();
  const { currentLevel, progress, state, addXp, hydrated: gamHydrated } = useGamification();
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);
  const [showWelcome, setShowWelcome] = useState(true);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const hydrated = chatHydrated && gamHydrated;

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isLoading]);

  const handleSend = async (content: string) => {
    setShowWelcome(false);
    const success = await sendMessage(content);
    if (success) {
      const result = addXp(1);
      if (result.leveledUp && result.newLevel) {
        triggerLevelUp(result.newLevel.title);
      }
    }
  };

  if (!hydrated) {
    return (
      <div className="flex h-dvh items-center justify-center bg-background">
        <div className="w-5 h-5 border-2 border-accent/30 border-t-accent rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <div className="flex h-dvh bg-background">
      {/* Main Chat Area */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Header */}
        <header className="h-14 flex items-center justify-between px-5 border-b border-border flex-shrink-0">
          <button
            onClick={() => setShowWelcome(true)}
            className="text-base font-semibold tracking-tight hover:opacity-80 transition-opacity"
          >
            Fit<span className="text-accent">Coach</span>
          </button>
          {/* Mobile stats toggle */}
          <button
            onClick={() => setMobileSidebarOpen(true)}
            className={cn(
              "lg:hidden flex items-center gap-2 px-3 py-1.5 rounded-lg",
              "text-xs font-medium text-text-secondary",
              "border border-border hover:border-accent/30",
              "transition-colors duration-200"
            )}
          >
            <span className="text-accent tabular-nums">Lv.{currentLevel.level}</span>
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
              <path d="M3 7h8M3 3.5h8M3 10.5h8" />
            </svg>
          </button>
        </header>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto chat-scroll">
          {showWelcome ? (
            <QuickStartCards onSelect={handleSend} />
          ) : (
            <div className="p-5 space-y-4 max-w-3xl mx-auto">
              {messages.map((msg) => (
                <ChatMessage key={msg.id} message={msg} />
              ))}
              {isLoading && <TypingIndicator />}
              <div ref={messagesEndRef} />
            </div>
          )}
        </div>

        {/* Input */}
        <ChatInput onSend={handleSend} isLoading={isLoading} />
      </div>

      {/* Desktop Sidebar */}
      <aside className="hidden lg:block w-72 border-l border-border flex-shrink-0">
        <GamificationSidebar
          level={currentLevel}
          progress={progress}
          state={state}
        />
      </aside>

      {/* Mobile Sidebar */}
      <MobileSidebar
        isOpen={mobileSidebarOpen}
        onClose={() => setMobileSidebarOpen(false)}
      >
        <GamificationSidebar
          level={currentLevel}
          progress={progress}
          state={state}
        />
      </MobileSidebar>
    </div>
  );
}
