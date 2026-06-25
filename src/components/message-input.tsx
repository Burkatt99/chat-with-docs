import React, { useState } from "react";
import { Send } from "lucide-react";

import { Button } from "./ui/button";
import { Input } from "./ui/input";

interface MessageInputProps {
  onSend: (message: string) => void;
  disabled?: boolean;
}

const MessageInput = ({ onSend, disabled }: MessageInputProps) => {
  const [message, setMessage] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (message.trim() && !disabled) {
      onSend(message.trim());
      setMessage("");
    }
  };

  return (
    <form onSubmit={handleSubmit} className="flex gap-2">
      <Input
        value={message}
        onChange={(e) => setMessage(e.target.value)}
        placeholder="Ask a question about your documents..."
        disabled={disabled}
        className="flex-1"
      />

      <Button
        type="submit"
        variant="primary"
        disabled={!message.trim() || disabled}
        className="px-4"
      >
        <Send className="h-4 w-4" />
      </Button>
    </form>
  );
};

export default React.memo(MessageInput);
