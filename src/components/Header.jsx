import { Menu } from "lucide-react";

export default function Header({ onMenuClick }) {
  return (
    <header className="h-14 flex items-center gap-2 px-4 md:px-6 shrink-0">
      <button
        onClick={onMenuClick}
        className="md:hidden text-foreground"
        aria-label="Open menu"
      >
        <Menu className="h-5 w-5" />
      </button>
      <h1 className="font-heading font-medium text-lg text-primary">Bot AI</h1>
    </header>
  );
}
