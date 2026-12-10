import { ThumbsUp, ThumbsDown } from "lucide-react";
import BotAvatar from "@/components/BotAvatar";
import UserAvatar from "@/components/UserAvatar";
import { cn } from "@/lib/utils";

export default function MessageBubble({ message, onFeedback }) {
  const isUser = message.role === "user";

  return (
    <div className="bg-card border border-border rounded-xl px-4 py-3 flex gap-3">
      {isUser ? <UserAvatar /> : <BotAvatar />}

      <div className="flex-1 min-w-0">
        <span className="font-heading font-medium text-sm">{isUser ? "You" : "Soul AI"}</span>
        <p className="text-sm text-foreground mt-0.5 break-words">{message.content}</p>

        <div className="flex items-center gap-2 mt-1 message-meta">
          <span className="text-xs text-muted-foreground">{message.time}</span>

          {!isUser && (
            <div className="flex items-center gap-1.5 ml-1 message-reactions">
              <button
                onClick={() => onFeedback?.(message.id, "up")}
                aria-label="Good response"
                className={cn(
                  "text-muted-foreground hover:text-primary transition-colors",
                  message.feedback === "up" && "text-primary"
                )}
              >
                <ThumbsUp className="h-3 w-3" />
              </button>
              <button
                onClick={() => onFeedback?.(message.id, "down")}
                aria-label="Bad response"
                className={cn(
                  "text-muted-foreground hover:text-primary transition-colors",
                  message.feedback === "down" && "text-primary"
                )}
              >
                <ThumbsDown className="h-3 w-3" />
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
