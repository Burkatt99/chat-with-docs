import React from "react";

import MessageInput from "@/components/message-input";
import { Message } from "@/types";

import ChatHeader from "./chat-header";
import MessagesArea from "./messages-area";

interface ChatAreaProps {
  messages: Message[];
  loadingMessageId: string;
  hasDocuments: boolean;
  messagesEndRef: React.RefObject<HTMLDivElement | null>;
  handleSendMessage: (message: string) => void;
}

const ChatArea = (props: ChatAreaProps) => {
  const {
    messages,
    loadingMessageId,
    hasDocuments,
    messagesEndRef,
    handleSendMessage,
  } = props;

  return (
    <div className="flex-1 flex flex-col">
      <ChatHeader />

      <MessagesArea
        messages={messages}
        loadingMessageId={loadingMessageId}
        hasDocuments={hasDocuments}
        messagesEndRef={messagesEndRef}
      />

      {hasDocuments && (
        <div className="border-t border-border p-4 bg-background">
          <div className="max-w-4xl mx-auto">
            <MessageInput onSend={handleSendMessage} />
          </div>
        </div>
      )}
    </div>
  );
};

export default React.memo(ChatArea);
