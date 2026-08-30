import { useEffect, useRef, useState } from "react";
import MessageBubble from "@/components/MessageBubble";
import TypingIndicator from "@/components/TypingIndicator";
import ChatInput from "@/components/ChatInput";
import Header from "@/components/Header";
import WelcomeScreen from "@/components/WelcomeScreen";
import FeedbackModal from "@/components/FeedbackModal";

export default function ChatWindow({
  messages,
  isTyping,
  onSend,
  onSave,
  onFeedback,
  onMenuClick,
}) {
  const bottomRef = useRef(null);
  const [feedbackTarget, setFeedbackTarget] = useState(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isTyping]);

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
