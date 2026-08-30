import { SquarePen, History, X } from "lucide-react";
import BotAvatar from "@/components/BotAvatar";
import { cn } from "@/lib/utils";

export default function Sidebar({ onNewChat, onShowHistory, open, onClose }) {
  return (
    <>
      {open && (
        <div
          className="fixed inset-0 bg-black/30 z-40 md:hidden"
          onClick={onClose}
        />
      )}
      <aside
        className={cn(
          "fixed md:static inset-y-0 left-0 z-50 w-60 bg-sidebar border-r border-border flex flex-col gap-2 p-3 transition-transform md:translate-x-0",
          open ? "translate-x-0" : "-translate-x-full"
        )}
      >
        <div className="flex items-center justify-between md:hidden mb-1">
          <span className="font-heading font-medium text-sm">Menu</span>
          <button onClick={onClose} aria-label="Close menu">
            <X className="h-4 w-4" />
          </button>
        </div>

        <button
          onClick={onNewChat}
          className="flex items-center justify-between gap-2 rounded-full bg-primary text-primary-foreground px-4 py-2 text-sm font-medium hover:bg-primary-hover transition-colors"
        >
          <span className="flex items-center gap-2">
            <BotAvatar size={22} />
            New Chat
          </span>
          <SquarePen className="h-3.5 w-3.5" />
        </button>

        <button
          onClick={onShowHistory}
          className="flex items-center gap-2 rounded-full bg-accent text-accent-foreground px-4 py-2 text-sm font-medium hover:bg-accent/70 transition-colors"
        >
          <History className="h-3.5 w-3.5" />
          Past Conversations
        </button>
      </aside>
    </>
  );
}
