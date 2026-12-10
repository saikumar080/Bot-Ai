import { useEffect, useRef, useState } from "react";
import MessageBubble from "@/components/MessageBubble";
import TypingIndicator from "@/components/TypingIndicator";
import ChatInput from "@/components/ChatInput";
import Header from "@/components/Header";
import WelcomeScreen from "@/components/WelcomeScreen";
import FeedbackModal from "@/components/FeedbackModal";
import { Star } from "lucide-react";

export default function ChatWindow({
  messages,
  isTyping,
  onSend,
  onSave,
  onFeedback,
  onMenuClick,
  onRate,
  rating = 0,
}) {
  const bottomRef = useRef(null);
  const [feedbackTarget, setFeedbackTarget] = useState(null);
  const [selectedRating, setSelectedRating] = useState(rating || 0);
  const [ratingText, setRatingText] = useState("");

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isTyping]);

  useEffect(() => {
    setSelectedRating(rating || 0);
  }, [rating]);

  const started = messages.length > 0;

  const handleFeedback = (id, type) => {
    onFeedback(id, type);
    if (type === "down") setFeedbackTarget(id);
  };

  const handleSubmitFeedback = (text) => {
    onFeedback(feedbackTarget, "down", text);
    setFeedbackTarget(null);
  };

  return (
    <div className="flex flex-col flex-1 h-full min-w-0">
      <Header onMenuClick={onMenuClick} />

      {!started ? (
        <WelcomeScreen onPromptClick={onSend} />
      ) : (
        <div className="flex-1 overflow-y-auto custom-scroll">
          <div className="flex flex-col gap-3 p-4 md:p-6 max-w-2xl mx-auto">
            {messages.map((m) => (
              <MessageBubble key={m.id} message={m} onFeedback={handleFeedback} />
            ))}
            {isTyping && <TypingIndicator />}
            {!isTyping && messages.some((message) => message.role === "assistant") && (
              <section className="mt-3 rounded-xl border border-border bg-card p-4" aria-label="Rate this conversation">
                <p className="text-sm font-medium mb-2">Rate your experience</p>
                <div className="flex gap-2 mb-3">
                  {[1, 2, 3, 4, 5].map((value) => (
                    <button type="button" key={value} aria-label={`Rate ${value} out of 5`} onClick={() => setSelectedRating(value)} className="text-primary">
                      <Star className={`h-5 w-5 ${value <= selectedRating ? "fill-current" : ""}`} />
                    </button>
                  ))}
                </div>
                <textarea value={ratingText} onChange={(event) => setRatingText(event.target.value)} placeholder="Share your feedback (optional)" rows={2} className="w-full rounded-lg border border-border bg-background p-2 text-sm" />
                <button type="button" onClick={() => onRate?.(selectedRating, ratingText)} disabled={!selectedRating} className="mt-2 rounded-full bg-primary px-4 py-2 text-xs font-medium text-primary-foreground disabled:opacity-50">Submit feedback</button>
              </section>
            )}
            <div ref={bottomRef} />
          </div>
        </div>
      )}

      <div className="max-w-2xl mx-auto w-full">
        <ChatInput onSend={onSend} onSave={onSave} disabled={isTyping} />
      </div>

      <FeedbackModal
        open={!!feedbackTarget}
        onClose={() => setFeedbackTarget(null)}
        onSubmit={handleSubmitFeedback}
      />
    </div>
  );
}
