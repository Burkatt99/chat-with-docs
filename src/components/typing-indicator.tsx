const TypingIndicator = () => {
  return (
    <div className="flex justify-start">
      <div className="rounded-lg px-2 py-1 flex items-center gap-1.5">
        <span
          className="w-2 h-2 rounded-full bg-muted-foreground/60 animate-bounce"
          style={{ animationDelay: "0ms", animationDuration: "1s" }}
        />

        <span
          className="w-2 h-2 rounded-full bg-muted-foreground/60 animate-bounce"
          style={{ animationDelay: "180ms", animationDuration: "1s" }}
        />

        <span
          className="w-2 h-2 rounded-full bg-muted-foreground/60 animate-bounce"
          style={{ animationDelay: "360ms", animationDuration: "1s" }}
        />
      </div>
    </div>
  );
};

export default TypingIndicator;
