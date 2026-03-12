"use client";

import { type Mood, MOOD_CONFIG } from "@/lib/mood-detector";

interface MoodIndicatorProps {
  mood: Mood;
}

export default function MoodIndicator({ mood }: MoodIndicatorProps) {
  const config = MOOD_CONFIG[mood];

  return (
    <div className="flex items-center gap-2 transition-all duration-500">
      <span
        className="text-lg animate-bounce-subtle"
        style={{ animationDuration: "2s" }}
      >
        {config.emoji}
      </span>
      <span
        className="text-xs font-medium tracking-wider uppercase"
        style={{ color: config.color }}
      >
        {config.label}
      </span>
      <span
        className="w-2 h-2 rounded-full animate-pulse"
        style={{ backgroundColor: config.color }}
      />
    </div>
  );
}
