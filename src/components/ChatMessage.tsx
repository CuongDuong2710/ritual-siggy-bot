"use client";

import { type Mood, MOOD_CONFIG } from "@/lib/mood-detector";

interface ChatMessageProps {
  role: "user" | "assistant";
  content: string;
  mood?: Mood;
  isStreaming?: boolean;
}

export default function ChatMessage({
  role,
  content,
  mood = "default",
  isStreaming = false,
}: ChatMessageProps) {
  const isUser = role === "user";
  const moodConfig = MOOD_CONFIG[mood];

  return (
    <div className={`flex gap-3 ${isUser ? "flex-row-reverse" : "flex-row"} mb-4`}>
      {/* Avatar */}
      <div
        className={`w-9 h-9 rounded-full flex items-center justify-center shrink-0 text-lg ${
          isUser
            ? "bg-purple-600/30 border border-purple-500/40"
            : "border border-purple-400/30"
        }`}
        style={!isUser ? { backgroundColor: moodConfig.bgGlow, borderColor: moodConfig.color + "40" } : {}}
      >
        {isUser ? "👤" : moodConfig.emoji}
      </div>

      {/* Message Bubble */}
      <div
        className={`max-w-[80%] rounded-2xl px-4 py-3 text-sm leading-relaxed ${
          isUser
            ? "bg-purple-600/20 border border-purple-500/30 text-purple-100"
            : "bg-white/5 border border-white/10 text-gray-200"
        }`}
        style={
          !isUser
            ? {
                borderColor: moodConfig.color + "20",
                boxShadow: `0 0 20px ${moodConfig.bgGlow}`,
              }
            : {}
        }
      >
        <div className="whitespace-pre-wrap break-words">
          {content}
          {isStreaming && (
            <span className="inline-block w-1.5 h-4 ml-0.5 bg-purple-400 animate-pulse rounded-sm" />
          )}
        </div>
      </div>
    </div>
  );
}
