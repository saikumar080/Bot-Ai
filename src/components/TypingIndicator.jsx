import BotAvatar from "@/components/BotAvatar";

export default function TypingIndicator() {
  return (
    <div className="bg-card border border-border rounded-xl px-4 py-3 flex gap-3 items-center">
      <BotAvatar />
      <div className="flex items-center gap-1">
        {[0, 1, 2].map((i) => (
          <span
            key={i}
            className="h-1.5 w-1.5 rounded-full bg-muted-foreground animate-bounce"
            style={{ animationDelay: `${i * 0.15}s` }}
          />
        ))}
      </div>
    </div>
  );
}
