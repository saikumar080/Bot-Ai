import BotAvatar from "@/components/BotAvatar";
import SuggestionCard from "@/components/SuggestionCard";

const SUGGESTIONS = [
  "Hi, what is the weather",
  "Hi, what is my location",
  "Hi, what is the temperature",
  "Hi, how are you",
];

export default function WelcomeScreen({ onPromptClick }) {
  return (
    <div className="flex-1 flex flex-col items-center justify-center px-4 md:px-10">
      <h2 className="font-heading font-medium text-lg md:text-xl mb-6 text-center">
        How Can I Help You Today?
      </h2>
      <BotAvatar size={56} />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-10 w-full max-w-2xl">
        {SUGGESTIONS.map((s) => (
          <SuggestionCard key={s} prompt={s} onClick={onPromptClick} />
        ))}
      </div>
    </div>
  );
}
