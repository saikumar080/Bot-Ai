import { useState } from "react";
import { Menu } from "lucide-react";
import Sidebar from "@/components/Sidebar";
import ChatWindow from "@/components/ChatWindow";
import ConversationHistory from "@/components/ConversationHistory";
import { initialMessages, historyGroups } from "@/data/mockData";

function formatTime() {
  return new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
}

const MOCK_REPLIES = [
  "Got it — let me pull that together for you.",
  "Here's what I found based on what you shared.",
  "That's a good question. Here's my take:",
  "As an AI Language Model, I don't have the details.",
];

export default function App() {
  const [view, setView] = useState("chat"); // "chat" | "history"
  const [messages, setMessages] = useState([]);
  const [isTyping, setIsTyping] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const handleSend = (text) => {
    setView("chat");
    const userMessage = {
      id: crypto.randomUUID(),
      role: "user",
      content: text,
      time: formatTime(),
    };
    setMessages((prev) => [...prev, userMessage]);
    setIsTyping(true);

    // Mock async bot reply — swap this with a real API call later.
    setTimeout(() => {
      const reply = {
        id: crypto.randomUUID(),
        role: "assistant",
        content: MOCK_REPLIES[Math.floor(Math.random() * MOCK_REPLIES.length)],
        time: formatTime(),
      };
      setMessages((prev) => [...prev, reply]);
      setIsTyping(false);
    }, 1200);
  };

  const handleSave = (text) => {
    // Placeholder for "Save" action — hook up to your persistence layer.
    console.log("Saved draft:", text);
  };

  const handleFeedback = (id, type, feedbackText) => {
    setMessages((prev) =>
      prev.map((m) =>
        m.id === id ? { ...m, feedback: type, feedbackText: feedbackText ?? m.feedbackText } : m
      )
    );
  };

  const handleNewChat = () => {
    setMessages([]);
    setView("chat");
    setSidebarOpen(false);
  };

  const handleShowHistory = () => {
    setView("history");
    setSidebarOpen(false);
  };

  return (
    <div className="flex h-screen w-full text-foreground overflow-hidden">
      <Sidebar
        onNewChat={handleNewChat}
        onShowHistory={handleShowHistory}
        open={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
      />

      {view === "history" ? (
        <div className="flex flex-col flex-1 min-w-0">
          <div className="h-14 flex items-center px-4 md:px-6 shrink-0">
            <button
              onClick={() => setSidebarOpen(true)}
              className="md:hidden mr-2"
              aria-label="Open menu"
            >
              <Menu className="h-5 w-5" />
            </button>
          </div>
          <ConversationHistory groups={historyGroups} />
        </div>
      ) : (
        <ChatWindow
          messages={messages}
          isTyping={isTyping}
          onSend={handleSend}
          onSave={handleSave}
          onFeedback={handleFeedback}
          onMenuClick={() => setSidebarOpen(true)}
        />
      )}
    </div>
  );
}
