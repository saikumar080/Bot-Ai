# Bot AI — UI

A chat-style assistant interface scaffolded with React + Vite + Tailwind CSS, using shadcn/ui-style components (Radix primitives under the hood). Currently wired to mock data so you can see the full flow before connecting a real backend.

## Getting started

```bash
npm install
npm run dev
```

Then open http://localhost:5173

## Structure

```
src/
  components/
    ui/            shadcn-style primitives (button, input, avatar, scroll-area)
    Sidebar.jsx     conversation list + new chat
    ChatWindow.jsx  message list + input composer
    MessageBubble.jsx
    ChatInput.jsx
    Header.jsx
    TypingIndicator.jsx
  data/
    mockData.js     mock conversations + messages — replace with API data
  App.jsx           top-level state (active conversation, messages, send handler)
```

## Wiring up a real backend

All the mock logic lives in `App.jsx`'s `handleSend` function. Replace the
`setTimeout` block with your actual API call (e.g. `fetch('/api/chat', ...)`)
and update `messages` state with the real response.

## Notes

- Add more shadcn/ui components as needed (e.g. dialog, dropdown-menu, tooltip) — copy component patterns from ui.shadcn.com, they'll drop straight into `src/components/ui`.
- Dark mode is wired via CSS variables in `src/index.css` and the `dark` class on `<html>` — toggle it however you like (a settings menu, system preference, etc).
- Once you share your Figma screens, colors/spacing/typography in `tailwind.config.js` and `index.css` can be adjusted to match exactly.
