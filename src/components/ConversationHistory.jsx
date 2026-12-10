import { useMemo, useState } from "react";
import { Star } from "lucide-react";
import BotAvatar from "@/components/BotAvatar";
import UserAvatar from "@/components/UserAvatar";
import { cn } from "@/lib/utils";

function Stars({ rating = 0 }) {
  return <span className="inline-flex items-center gap-0.5 ml-1" aria-label={`${rating} out of 5 stars`}>
    {[1, 2, 3, 4, 5].map((number) => <Star key={number} className={cn("h-3 w-3", number <= rating ? "fill-primary text-primary" : "text-muted-foreground")} />)}
  </span>;
}

export default function ConversationHistory({ groups = [] }) {
  const [ratingFilter, setRatingFilter] = useState("all");
  const visibleGroups = useMemo(() => groups.map((group) => ({
    ...group,
    chats: group.chats.filter((chat) => {
      if (ratingFilter === "all") return true;
      if (ratingFilter === "unrated") return !chat.rating;
      return String(chat.rating) === ratingFilter;
    }),
  })).filter((group) => group.chats.length), [groups, ratingFilter]);
  const hasChats = visibleGroups.some((group) => group.chats?.length);
  return (
    <div className="flex-1 overflow-y-auto custom-scroll px-4 md:px-10 py-6">
      <h2 className="font-heading font-medium text-lg text-center mb-4">Past Conversations</h2>
      <div className="max-w-3xl mx-auto flex justify-end mb-5">
        <label className="text-xs text-muted-foreground flex items-center gap-2">Filter by rating
          <select value={ratingFilter} onChange={(event) => setRatingFilter(event.target.value)} className="rounded-lg border border-border bg-card px-3 py-2 text-foreground">
            <option value="all">All feedback</option><option value="unrated">Not rated</option>
            <option value="5">5 stars</option><option value="4">4 stars</option><option value="3">3 stars</option><option value="2">2 stars</option><option value="1">1 star</option>
          </select>
        </label>
      </div>
      {!hasChats ? <p className="text-sm text-muted-foreground text-center">No saved conversations yet.</p> : visibleGroups.map((group) => (
        <div key={group.label} className="mb-6 max-w-3xl mx-auto">
          <p className="text-sm text-muted-foreground mb-2">{group.label}</p>
          <div className="flex flex-col gap-3">
            {group.chats.map((chat) => (
              <article key={chat.id} className="bg-primary/15 border border-border rounded-xl p-4 flex flex-col gap-4">
                {(chat.messages || []).map((message) => {
                  const isUser = message.role === "user";
                  return <div key={message.id} className="flex gap-3">
                    {isUser ? <UserAvatar size={32} /> : <BotAvatar size={32} />}
                    <div className="min-w-0"><p className="font-heading font-medium text-sm">{isUser ? "You" : <span>Soul AI</span>}</p>
                      <p className="text-sm mt-0.5 break-words">{message.content}</p>
                      <span className="text-xs text-muted-foreground">{message.time}</span>
                      {!isUser && message.feedbackText && <p className="text-xs mt-1">Feedback: {message.feedbackText}</p>}
                    </div>
                  </div>;
                })}
                {chat.rating > 0 && <div className="text-xs text-muted-foreground">Your rating: <Stars rating={chat.rating} /></div>}
                {chat.feedback && <p className="text-xs">Feedback: {chat.feedback}</p>}
              </article>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
