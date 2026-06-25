const ChatHeader = () => {
  return (
    <div className="h-16 border-b border-border px-6 flex items-center justify-between">
      <div>
        <h1 className="text-[18px] font-semibold">Chat With Your Docs</h1>

        <p className="text-[13px] text-muted-foreground">
          Ask questions about your uploaded documents
        </p>
      </div>
    </div>
  );
};

export default ChatHeader;
