export const conversations = [
  { id: "c1", title: "Weekly report summary", lastMessage: "Here's your Q3 summary...", time: "2m ago" },
  { id: "c2", title: "Bug in checkout flow", lastMessage: "Try clearing the cache first.", time: "1h ago" },
  { id: "c3", title: "Marketing copy ideas", lastMessage: "Here are 5 taglines...", time: "Yesterday" },
  { id: "c4", title: "Trip planning: Tokyo", lastMessage: "Day 3 itinerary looks good.", time: "2d ago" },
];

export const historyGroups = [
  {
    label: "Today's Chats",
    chats: [
      {
        id: "h1",
        userMessage: "Hi!",
        botReply: "Hi There. How can I assist you today?",
        time: "10:33 AM",
        rating: 1,
        feedback: "Not a good experience",
      },
      {
        id: "h2",
        userMessage: "Hi! Can you help me out here",
        botReply: "As a AI Language Model, I cannot help you out!",
        time: "10:31 AM",
        rating: null,
        feedback: null,
      },
    ],
  },
];

export const initialMessages = [
  {
    id: "m1",
    role: "assistant",
    content: "Hi! I'm your Bot AI assistant. What are we working on today?",
    time: "9:00 AM",
  },
  {
    id: "m2",
    role: "user",
    content: "Can you summarize last week's sales numbers?",
    time: "9:01 AM",
  },
  {
    id: "m3",
    role: "assistant",
    content:
      "Sure — revenue was up 12% week over week, driven mostly by the new pricing tier. Want the full breakdown by region?",
    time: "9:01 AM",
  },
];
