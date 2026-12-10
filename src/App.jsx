import { useEffect, useMemo, useState } from "react";
import { Menu } from "lucide-react";
import Sidebar from "@/components/Sidebar";
import ChatWindow from "@/components/ChatWindow";
import ConversationHistory from "@/components/ConversationHistory";

const STORAGE_KEY = "bot-ai-conversations";
const REST_REPLY = "RESTful APIs are designed around the REST (Representational State Transfer) architecture, which uses HTTP requests to access and manipulate data. They follow a stateless, client-server, cacheable communications protocol.";
const UNKNOWN_REPLY = "Sorry, Did not understand your query!";

function formatTime() {
  return new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
}
function createId() {
  return globalThis.crypto?.randomUUID?.() || `${Date.now()}-${Math.random().toString(16).slice(2)}`;
}
function getReply(text) {
  const query = text.toLowerCase();
  if (/restful\s+apis?|rest api/.test(query)) return REST_REPLY;
  if (/^(hi|hello|hey)\b/.test(query)) return "Hi There. How can I assist you today?";
  if (/how are you/.test(query)) return "I'm doing well, thank you for asking! How can I help you today?";
  return UNKNOWN_REPLY;
}
function readSaved() {
  try { return JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]"); }
  catch { return []; }
}

export default function App() {
  const [view, setView] = useState(window.location.pathname === "/history" ? "history" : "chat");
  const [messages, setMessages] = useState([]);
  const [isTyping, setIsTyping] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [savedConversations, setSavedConversations] = useState(readSaved);
  const [rating, setRating] = useState(0);
  const [conversationFeedback, setConversationFeedback] = useState("");

  useEffect(() => {
    const onPopState = () => setView(window.location.pathname === "/history" ? "history" : "chat");
    window.addEventListener("popstate", onPopState);
    return () => window.removeEventListener("popstate", onPopState);
  }, []);

  const navigate = (path) => {
    if (window.location.pathname !== path) window.history.pushState({}, "", path);
    setView(path === "/history" ? "history" : "chat");
    setSidebarOpen(false);
  };

  const handleSend = (text) => {
    navigate("/");
    const userMessage = { id: createId(), role: "user", content: text, time: formatTime() };
    setMessages((prev) => [...prev, userMessage]);
    setIsTyping(true);
    window.setTimeout(() => {
      const reply = { id: createId(), role: "assistant", content: getReply(text), time: formatTime() };
      setMessages((prev) => [...prev, reply]);
      setIsTyping(false);
    }, 250);
  };

  const persistConversation = (nextMessages, nextRating = rating, nextFeedback = conversationFeedback) => {
    if (!nextMessages?.some((message) => message.role === "user")) return;
    const firstUser = nextMessages.find((message) => message.role === "user");
    const record = {
      id: nextMessages[0]?.id || createId(),
      title: firstUser?.content?.slice(0, 55) || "Conversation",
      messages: nextMessages,
      time: new Date().toISOString(),
      rating: nextRating,
      feedback: nextFeedback,
    };
    setSavedConversations((previous) => {
      const updated = [record, ...previous.filter((item) => item.id !== record.id)];
      localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
      return updated;
    });
  };

  const handleSave = () => persistConversation(messages);
  const handleFeedback = (id, type, feedbackText) => {
    const updated = messages.map((message) => message.id === id
      ? { ...message, feedback: type, feedbackText: feedbackText ?? message.feedbackText }
      : message);
    setMessages(updated);
    if (savedConversations.some((conversation) => conversation.id === updated[0]?.id)) {
      persistConversation(updated);
    }
  };
  const handleRate = (nextRating, feedbackText) => {
    setRating(nextRating);
    setConversationFeedback(feedbackText);
    persistConversation(messages, nextRating, feedbackText);
  };
  const handleNewChat = () => {
    setMessages([]); setRating(0); setConversationFeedback(""); navigate("/");
  };

  const historyGroups = useMemo(() => savedConversations.length ? [{
    label: "Saved Conversations",
    chats: savedConversations,
  }] : [], [savedConversations]);

  return (
    <div className="flex h-screen w-full text-foreground overflow-hidden">
      <Sidebar onNewChat={handleNewChat} onShowHistory={() => navigate("/history")} open={sidebarOpen} onClose={() => setSidebarOpen(false)} />
      {view === "history" ? (
        <div className="flex flex-col flex-1 min-w-0">
          <div className="h-14 flex items-center px-4 md:px-6 shrink-0">
            <button onClick={() => setSidebarOpen(true)} className="md:hidden mr-2" aria-label="Open menu"><Menu className="h-5 w-5" /></button>
            <h1 className="font-heading font-medium text-lg text-primary">Bot AI</h1>
          </div>
          <ConversationHistory groups={historyGroups} />
        </div>
      ) : (
        <ChatWindow messages={messages} isTyping={isTyping} onSend={handleSend} onSave={handleSave}
          onFeedback={handleFeedback} onMenuClick={() => setSidebarOpen(true)} onRate={handleRate} rating={rating} />
      )}
    </div>
  );
}
