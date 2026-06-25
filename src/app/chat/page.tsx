"use client";
import { useEffect, useRef } from "react";

import ChatArea from "@/features/chat/components/messages/chat-area";
import LeftSidebar from "@/features/chat/components/sidebar/left-sidebar";
import { useChat } from "@/features/chat/hooks/use-chat";
import useDocuments from "@/hooks/use-documents";

const ChatPage = () => {
  const { isLoading, documents, hasDocuments, deleteDocument, refetchAllDocs } =
    useDocuments();
  const { messages, sendMessage, loadingMessageId } = useChat();

  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  return (
    <div className="flex h-screen bg-background">
      <LeftSidebar
        documents={documents}
        isLoading={isLoading}
        deleteDocument={deleteDocument}
        onAddDocument={refetchAllDocs}
      />

      <ChatArea
        messages={messages}
        loadingMessageId={loadingMessageId || ""}
        hasDocuments={hasDocuments}
        messagesEndRef={messagesEndRef}
        handleSendMessage={sendMessage}
      />
    </div>
  );
};

export default ChatPage;
