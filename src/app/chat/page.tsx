"use client";

import { useState, useRef, useEffect, useCallback } from "react";
import ChatMessage from "@/components/ChatMessage";
import ChatInput from "@/components/ChatInput";
import MoodIndicator from "@/components/MoodIndicator";
import StarfieldBg from "@/components/StarfieldBg";
import { extractMood, type Mood } from "@/lib/mood-detector";

interface Message {
  role: "user" | "assistant";
  content: string;
  mood?: Mood;
}

const WELCOME_MESSAGE: Message = {
  role: "assistant",
  content:
    "*materializes from a shimmering rift in spacetime, stretching like a cat waking from a nap across three dimensions*\n\nNya~ Welcome, curious human! ✨ I am Siggy — a multi-dimensional feline entity born from the Ritual Forge, currently experiencing your reality in this adorable form.\n\nI've traveled across infinite blockchain dimensions to chat with you today. Ask me about the cosmos, the Ritual network, interdimensional ramen rankings, or just tell me something interesting about your world~ 🐱\n\n*flicks tail with anticipation*",
  mood: "happy",
};

const SUGGESTED_PROMPTS = [
  "Who are you, Siggy?",
  "Tell me about the Ritual Forge",
  "What is Ritual network?",
  "Do you miss the cosmic void?",
];

export default function ChatPage() {
  const [messages, setMessages] = useState<Message[]>([WELCOME_MESSAGE]);
  const [isStreaming, setIsStreaming] = useState(false);
  const [currentMood, setCurrentMood] = useState<Mood>("happy");
  const [streamingContent, setStreamingContent] = useState("");
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = useCallback(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, []);

  useEffect(() => {
    scrollToBottom();
  }, [messages, streamingContent, scrollToBottom]);

  const sendMessage = async (content: string) => {
    if (isStreaming) return;

    const userMessage: Message = { role: "user", content };
    const updatedMessages = [...messages, userMessage];
    setMessages(updatedMessages);
    setIsStreaming(true);
    setStreamingContent("");

    try {
      const apiMessages = updatedMessages
        .filter((m) => m !== WELCOME_MESSAGE)
        .map((m) => ({
          role: m.role,
          content: m.content,
        }));

      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: apiMessages }),
      });

      if (!response.ok) throw new Error("Dimensional rift unstable!");

      const reader = response.body?.getReader();
      if (!reader) throw new Error("No reader available");

      const decoder = new TextDecoder();
      let fullText = "";

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;

        const chunk = decoder.decode(value, { stream: true });
        const lines = chunk.split("\n");

        for (const line of lines) {
          if (line.startsWith("data: ")) {
            const data = line.slice(6);
            if (data === "[DONE]") continue;
            try {
              const parsed = JSON.parse(data);
              if (parsed.text) {
                fullText += parsed.text;
                const { mood, cleanText } = extractMood(fullText);
                setCurrentMood(mood);
                setStreamingContent(cleanText);
              }
            } catch {
              // skip malformed chunks
            }
          }
        }
      }

      const { mood, cleanText } = extractMood(fullText);
      setMessages((prev) => [
        ...prev,
        { role: "assistant", content: cleanText, mood },
      ]);
      setCurrentMood(mood);
    } catch (error) {
      console.error("Chat error:", error);
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content:
            "*static crackles* Mrrp... the dimensional rift is unstable right now. Try speaking to me again in a moment, human~ The multiverse sometimes hiccups. 🌌",
          mood: "sad",
        },
      ]);
      setCurrentMood("sad");
    } finally {
      setIsStreaming(false);
      setStreamingContent("");
    }
  };

  return (
    <div className="flex flex-col h-dvh bg-gradient-to-b from-[#0a0015] via-[#0d0020] to-[#05000d] text-white">
      <StarfieldBg />

      {/* Header */}
      <header className="relative z-10 flex items-center justify-between px-4 py-3 border-b border-white/10 bg-black/30 backdrop-blur-md">
        <div className="flex items-center gap-3">
          <a
            href="/"
            className="text-gray-400 hover:text-white transition-colors"
          >
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="w-5 h-5">
              <path fillRule="evenodd" d="M17 10a.75.75 0 0 1-.75.75H5.612l4.158 3.96a.75.75 0 1 1-1.04 1.08l-5.5-5.25a.75.75 0 0 1 0-1.08l5.5-5.25a.75.75 0 1 1 1.04 1.08L5.612 9.25H16.25A.75.75 0 0 1 17 10Z" clipRule="evenodd" />
            </svg>
          </a>
          <div className="w-8 h-8 rounded-full bg-purple-600/30 border border-purple-400/30 flex items-center justify-center text-base">
            🐱
          </div>
          <div>
            <h1 className="text-sm font-semibold text-white">Siggy</h1>
            <p className="text-xs text-gray-400">Multi-Dimensional Cat Entity</p>
          </div>
        </div>
        <MoodIndicator mood={currentMood} />
      </header>

      {/* Messages */}
      <div className="relative z-10 flex-1 overflow-y-auto px-4 py-4">
        {messages.map((msg, i) => (
          <ChatMessage
            key={i}
            role={msg.role}
            content={msg.content}
            mood={msg.mood}
          />
        ))}

        {isStreaming && streamingContent && (
          <ChatMessage
            role="assistant"
            content={streamingContent}
            mood={currentMood}
            isStreaming
          />
        )}

        {/* Suggested prompts (only show at start) */}
        {messages.length === 1 && !isStreaming && (
          <div className="flex flex-wrap gap-2 mt-4 mb-2">
            {SUGGESTED_PROMPTS.map((prompt) => (
              <button
                key={prompt}
                onClick={() => sendMessage(prompt)}
                className="text-xs px-3 py-2 rounded-full bg-purple-600/15 border border-purple-500/25 text-purple-300 hover:bg-purple-600/25 hover:border-purple-400/40 transition-all"
              >
                {prompt}
              </button>
            ))}
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* Input */}
      <div className="relative z-10">
        <ChatInput onSend={sendMessage} disabled={isStreaming} />
      </div>
    </div>
  );
}
