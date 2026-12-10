export default function BotAvatar({ size = 36 }) {
  return (
    <div
      className="rounded-full bg-white border border-border flex items-center justify-center shrink-0 overflow-hidden"
      style={{ width: size, height: size }}
    >
      <svg viewBox="0 0 24 24" width={size * 0.62} height={size * 0.62}>
        {[0, 1, 2, 3].map((row) =>
          [0, 1, 2, 3].map((col) => {
            const on = (row + col * 2) % 3 !== 0;
            return on ? (
              <rect
                key={`${row}-${col}`}
                x={row * 6}
                y={col * 6}
                width="5"
                height="5"
                rx="1"
                fill={(row + col) % 2 === 0 ? "hsl(var(--primary))" : "hsl(var(--foreground))"}
              />
            ) : null;
          })
        )}
      </svg>
    </div>
  );
}
