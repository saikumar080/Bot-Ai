import { useState } from "react";
import { Button } from "@/components/ui/button";

export default function ChatInput({ onSend, onSave, disabled }) {
  const [value, setValue] = useState("");

  const handleAsk = (e) => {
    e?.preventDefault();
    const trimmed = value.trim();
    if (!trimmed) return;
    onSend(trimmed);
    setValue("");
  };

  const handleSave = () => {
    onSave?.(value.trim());
  };

  return (
    <form onSubmit={handleAsk} className="p-3 md:p-4">
      <div className="flex items-center gap-2">
        <input
          value={value}
          onChange={(e) => setValue(e.target.value)}
          placeholder="Type your message..."
          className="flex-1 h-10 rounded-full border border-border bg-card px-4 text-sm outline-none focus:ring-2 focus:ring-primary"
        />
        <Button type="submit" variant="soft" size="sm" disabled={disabled || !value.trim()}>
          Ask
        </Button>
        <Button type="button" size="sm" onClick={handleSave} disabled={disabled}>
          Save
        </Button>
      </div>
    </form>
  );
}
