"use client";

import { useState, useEffect, useCallback } from "react";
import { v4 as uuidv4 } from "uuid";
import type { ChatMessage } from "@/lib/types";
import { storage, STORAGE_KEYS } from "@/lib/storage";

export function useChat() {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [sessionId, setSessionId] = useState<string>("");
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    let sid = storage.get<string>(STORAGE_KEYS.SESSION_ID);
    if (!sid) {
      sid = uuidv4();
      storage.set(STORAGE_KEYS.SESSION_ID, sid);
    }
    setSessionId(sid);

    const savedMessages = storage.get<ChatMessage[]>(STORAGE_KEYS.CHAT_HISTORY);
    if (savedMessages) {
      setMessages(savedMessages);
    }
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (hydrated) {
      storage.set(STORAGE_KEYS.CHAT_HISTORY, messages);
    }
  }, [messages, hydrated]);

  const sendMessage = useCallback(
    async (content: string): Promise<boolean> => {
      if (!sessionId || isLoading) return false;

      const userMessage: ChatMessage = {
        id: uuidv4(),
        role: "user",
        content,
        timestamp: Date.now(),
      };

      setMessages((prev) => [...prev, userMessage]);
      setIsLoading(true);

      try {
        const res = await fetch("/api/chat", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ chatInput: content, sessionId }),
        });

        const data = await res.json();

        if (!res.ok) {
          const errorMessage: ChatMessage = {
            id: uuidv4(),
            role: "assistant",
            content:
              data.error ||
              "Sorry, I couldn't process that. Please try again.",
            timestamp: Date.now(),
          };
          setMessages((prev) => [...prev, errorMessage]);
          return false;
        }

        const assistantMessage: ChatMessage = {
          id: uuidv4(),
          role: "assistant",
          content: data.output,
          timestamp: Date.now(),
        };
        setMessages((prev) => [...prev, assistantMessage]);
        return true;
      } catch {
        const errorMessage: ChatMessage = {
          id: uuidv4(),
          role: "assistant",
          content: "Connection error. Please check your internet and try again.",
          timestamp: Date.now(),
        };
        setMessages((prev) => [...prev, errorMessage]);
        return false;
      } finally {
        setIsLoading(false);
      }
    },
    [sessionId, isLoading]
  );

  const clearChat = useCallback(() => {
    const newSessionId = uuidv4();
    setMessages([]);
    setSessionId(newSessionId);
    storage.set(STORAGE_KEYS.SESSION_ID, newSessionId);
    storage.set(STORAGE_KEYS.CHAT_HISTORY, []);
  }, []);

  return { messages, isLoading, sendMessage, clearChat, sessionId, hydrated };
}
