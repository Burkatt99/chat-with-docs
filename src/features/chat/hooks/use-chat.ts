import { useCallback, useState } from "react";

import { chatApi } from "@/lib/api";
import type { Message } from "@/types";

interface UseChatReturn {
  messages: Message[];
  loadingMessageId: string | null;
  error: string | null;
  sendMessage: (content: string, documentIds?: string[]) => Promise<void>;
  clearMessages: () => void;
}

export const useChat = (): UseChatReturn => {
  const [messages, setMessages] = useState<Message[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [loadingMessageId, setLoadingMessageId] = useState<string | null>(null);

  const sendMessage = useCallback(
    async (content: string, documentIds?: string[]) => {
      const userMessage: Message = {
        id: crypto.randomUUID(),
        role: "user",
        content,
        createdAt: new Date().toISOString(),
      };

      const assistantMessageId = crypto.randomUUID();

      setLoadingMessageId(assistantMessageId);

      const assistantMessage: Message = {
        id: assistantMessageId,
        role: "assistant",
        content: "",
        sources: [],
        createdAt: new Date().toISOString(),
      };

      setMessages((prev) => [...prev, userMessage, assistantMessage]);
      setError(null);

      try {
        const data = await chatApi.sendMessage(
          [...messages, userMessage].map((m) => ({
            role: m.role,
            content: m.content,
          })),
          documentIds,
        );

        setMessages((prev) =>
          prev.map((msg) =>
            msg.id === assistantMessageId
              ? {
                  ...msg,
                  content: data.text,
                  sources: data.sources || [],
                }
              : msg,
          ),
        );
      } catch (err) {
        setError(err instanceof Error ? err.message : "Unknown error");

        setMessages((prev) =>
          prev.filter((msg) => msg.id !== assistantMessageId),
        );
      } finally {
        setLoadingMessageId(null);
      }
    },
    [messages],
  );

  const clearMessages = useCallback(() => {
    setMessages([]);
    setError(null);
  }, []);

  return {
    messages,
    loadingMessageId,
    error,
    sendMessage,
    clearMessages,
  };
};
