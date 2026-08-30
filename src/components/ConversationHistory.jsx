import { Star } from "lucide-react";
import BotAvatar from "@/components/BotAvatar";
import UserAvatar from "@/components/UserAvatar";
import { cn } from "@/lib/utils";

function Stars({ rating = 0 }) {
  return (
    <span className="inline-flex items-center gap-0.5 ml-1">
      {[1, 2, 3, 4, 5].map((i) => (
        <Star
          key={i}
          className={cn(
            "h-3 w-3",
            i <= rating ? "fill-primary text-primary" : "text-muted-foreground"
          )}
        />
      ))}
    </span>
  );
}

export default function ConversationHistory({ groups }) {
  return (
    <div className="flex-1 overflow-y-auto custom-scroll px-4 md:px-10 py-6">
      <h2 className="font-heading font-medium text-lg text-center mb-6">
        Conversation History
      </h2>

      {groups.map((group) => (
        <div key={group.label} className="mb-6 max-w-3xl mx-auto">
          <p className="text-sm text-muted-foreground mb-2">{group.label}</p>

          <div className="flex flex-col gap-3">
            {group.chats.map((chat) => (
              <div
                key={chat.id}
                className="bg-primary/15 border border-border rounded-xl p-4 flex flex-col gap-4"
              >
                <div className="flex gap-3">
                  <UserAvatar size={32} />
                  <div>
                    <p className="font-heading font-medium text-sm">You</p>
                    <p className="text-sm mt-0.5">{chat.userMessage}</p>
                    <span className="text-xs text-muted-foreground">{chat.time}</span>
                  </div>
                </div>

                <div className="flex gap-3">
                  <BotAvatar size={32} />
                  <div>
                    <p className="font-heading font-medium text-sm">Soul AI</p>
                    <p className="text-sm mt-0.5">{chat.botReply}</p>
                    <div className="flex items-center text-xs text-muted-foreground mt-0.5">
                      <span>{chat.time}</span>
                      {chat.rating != null && <Stars rating={chat.rating} />}
                    </div>
                    {chat.feedback && (
                      <p className="text-xs mt-1">
                        <span className="font-heading font-medium">Feedback: </span>
                        {chat.feedback}
                      </p>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
