export default function SuggestionCard({ prompt, onClick }) {
  return (
    <button
      onClick={() => onClick(prompt)}
      className="text-left bg-card border border-border rounded-xl px-5 py-4 hover:border-primary hover:shadow-sm transition-all"
    >
      <p className="font-heading font-medium text-sm mb-1">{prompt}</p>
      <p className="text-xs text-muted-foreground">Get immediate AI generated response</p>
    </button>
  );
}
