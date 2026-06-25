import React from "react";
import { Upload } from "lucide-react";

import ChatMessage from "@/components/chat-message";
import { Message } from "@/types";

interface MessagesAreaProps {
  messages: Message[];
  loadingMessageId: string;
  hasDocuments: boolean;
  messagesEndRef: React.RefObject<HTMLDivElement | null>;
}

const MessagesArea = (props: MessagesAreaProps) => {
  const { messages, loadingMessageId, hasDocuments, messagesEndRef } = props;

  return (
    <div className="flex-1 overflow-y-auto">
      {hasDocuments ? (
        <div className="max-w-4xl mx-auto p-6 space-y-6">
          {messages.map((message) => (
            <ChatMessage
              key={message.id}
              message={message}
              loadingMessageId={loadingMessageId}
            />
          ))}

          <div ref={messagesEndRef} />
        </div>
      ) : (
        <div className="h-full flex items-center justify-center">
          <div className="text-center max-w-md px-6">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-accent/50 mb-4">
              <Upload className="h-8 w-8 text-muted-foreground" />
            </div>

            <h3 className="text-[16px] font-semibold mb-2">
              No documents uploaded yet
            </h3>

            <p className="text-[14px] text-muted-foreground">
              Upload a PDF document to start chatting with your docs. The AI
              will analyze your documents and answer questions based on their
              content.
            </p>
          </div>
        </div>
      )}
    </div>
  );
};

export default React.memo(MessagesArea);
