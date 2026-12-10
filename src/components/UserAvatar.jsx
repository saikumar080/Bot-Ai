import { User } from "lucide-react";

export default function UserAvatar({ size = 36 }) {
  return (
    <div
      className="rounded-full bg-accent flex items-center justify-center shrink-0"
      style={{ width: size, height: size }}
    >
      <User size={size * 0.55} className="text-accent-foreground" />
    </div>
  );
}
