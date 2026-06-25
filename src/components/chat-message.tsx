import React from "react";
import { FileText } from "lucide-react";

import { Message } from "@/types";

import TypingIndicator from "./typing-indicator";
import { Card } from "./ui/card";

interface ChatMessageProps {
  message: Message;
  loadingMessageId: string;
}

const ChatMessage = ({ message, loadingMessageId }: ChatMessageProps) => {
  const isUser = message.role === "user";
  const showSources = !isUser && message.sources && message.sources.length > 0;
  const isAiTyping = message.id === loadingMessageId;

  return (
    <div className={`flex ${isUser ? "justify-end" : "justify-start"}`}>
      <div className={`max-w-[80%] ${isUser ? "" : "space-y-3"}`}>
        <div
          className={`rounded-lg px-4 py-3 ${
            isUser
              ? "bg-[#6366f1] text-white"
              : "bg-accent/50 text-foreground border border-border"
          }`}
        >
          {isAiTyping ? (
            <TypingIndicator />
          ) : (
            <p className="text-[14px] leading-relaxed whitespace-pre-wrap">
              {message.content}
            </p>
          )}
        </div>

        {showSources && (
          <Card className="p-3 space-y-1">
            <p className="text-[12px] font-medium text-muted-foreground">
              Sources
            </p>

            {message?.sources?.map((source, idx) => (
              <div key={idx} className="flex gap-2 text-[13px]">
                <FileText className="h-4 w-4 text-[#6366f1] flex-shrink-0 mt-0.5" />

                <div>
                  <p className="font-medium text-[12px] mb-0.5">
                    {source.documentName}
                  </p>

                  <p className="text-muted-foreground leading-relaxed">
                    {source.chunksCount} results
                  </p>
                </div>
              </div>
            ))}
          </Card>
        )}
      </div>
    </div>
  );
};

export default React.memo(ChatMessage);
