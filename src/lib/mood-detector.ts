export type Mood = "happy" | "sad" | "shocked" | "shy" | "angry" | "default";

export const MOOD_CONFIG: Record<
  Mood,
  { emoji: string; label: string; color: string; bgGlow: string }
> = {
  happy: {
    emoji: "😸",
    label: "Happy",
    color: "#FFD700",
    bgGlow: "rgba(255, 215, 0, 0.15)",
  },
  sad: {
    emoji: "😿",
    label: "Sad",
    color: "#6B8DD6",
    bgGlow: "rgba(107, 141, 214, 0.15)",
  },
  shocked: {
    emoji: "🙀",
    label: "Shocked",
    color: "#FF6B6B",
    bgGlow: "rgba(255, 107, 107, 0.15)",
  },
  shy: {
    emoji: "🙈",
    label: "Shy",
    color: "#FF9ECE",
    bgGlow: "rgba(255, 158, 206, 0.15)",
  },
  angry: {
    emoji: "😾",
    label: "Angry",
    color: "#FF4444",
    bgGlow: "rgba(255, 68, 68, 0.15)",
  },
  default: {
    emoji: "🐱",
    label: "Mysterious",
    color: "#B388FF",
    bgGlow: "rgba(179, 136, 255, 0.15)",
  },
};

export function extractMood(text: string): { mood: Mood; cleanText: string } {
  const moodMatch = text.match(/\[MOOD:(\w+)\]/i);
  let mood: Mood = "default";

  if (moodMatch) {
    const detected = moodMatch[1].toLowerCase();
    if (detected in MOOD_CONFIG) {
      mood = detected as Mood;
    }
  }

  const cleanText = text.replace(/\[MOOD:\w+\]\s*/i, "").trim();
  return { mood, cleanText };
}
