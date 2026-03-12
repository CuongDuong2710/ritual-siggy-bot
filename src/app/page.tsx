import Link from "next/link";

const FEATURES = [
  {
    icon: "🌌",
    title: "6 Emotional States",
    description:
      "Dynamic mood system — Siggy reacts with Happy, Sad, Shocked, Shy, Angry, and Mysterious states in real-time.",
  },
  {
    icon: "⚡",
    title: "Ritual Forge Lore",
    description:
      "Deep cosmic lore about the Ritual network, the Forge, and decentralized AI woven into every conversation.",
  },
  {
    icon: "🎭",
    title: "Hidden Easter Eggs",
    description:
      'Try saying "glitch", "ramen", or "laser pointer" to discover secret reactions and hidden interactions.',
  },
  {
    icon: "🐱",
    title: "Unhinged Cat Energy",
    description:
      "Mystical wisdom meets chaotic feline energy. Every conversation is a unique journey across dimensions.",
  },
];

const MOOD_PREVIEWS = [
  { emoji: "😸", label: "Happy", color: "#FFD700" },
  { emoji: "😿", label: "Sad", color: "#6B8DD6" },
  { emoji: "🙀", label: "Shocked", color: "#FF6B6B" },
  { emoji: "🙈", label: "Shy", color: "#FF9ECE" },
  { emoji: "😾", label: "Angry", color: "#FF4444" },
  { emoji: "🐱", label: "Mysterious", color: "#B388FF" },
];

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-[#0a0015] via-[#0d0020] to-[#05000d] text-white overflow-hidden">
      {/* Cosmic gradient orbs */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-purple-600/10 rounded-full blur-[120px] animate-pulse" />
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-indigo-600/10 rounded-full blur-[100px] animate-pulse" style={{ animationDelay: "1s" }} />
        <div className="absolute top-1/2 left-1/2 w-64 h-64 bg-pink-600/5 rounded-full blur-[80px] animate-pulse" style={{ animationDelay: "2s" }} />
      </div>

      {/* Nav */}
      <nav className="relative z-10 flex items-center justify-between px-6 py-4 max-w-6xl mx-auto">
        <div className="flex items-center gap-2">
          <span className="text-2xl">🐱</span>
          <span className="font-bold text-lg tracking-tight">Siggy</span>
          <span className="text-xs text-purple-400 font-medium ml-1 bg-purple-500/10 px-2 py-0.5 rounded-full border border-purple-500/20">
            by Ritual
          </span>
        </div>
        <Link
          href="/chat"
          className="text-sm px-4 py-2 rounded-full bg-purple-600/20 border border-purple-500/30 text-purple-300 hover:bg-purple-600/30 hover:text-white transition-all"
        >
          Open Chat
        </Link>
      </nav>

      {/* Hero */}
      <main className="relative z-10 max-w-4xl mx-auto px-6 pt-20 pb-16 text-center">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/5 border border-white/10 text-xs text-gray-400 mb-8">
          <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
          Forged in the Ritual Network
        </div>

        <h1 className="text-5xl md:text-7xl font-bold tracking-tight mb-6 leading-tight">
          <span className="bg-gradient-to-r from-purple-400 via-pink-300 to-indigo-400 bg-clip-text text-transparent">
            Meet Siggy
          </span>
          <br />
          <span className="text-white/90 text-3xl md:text-4xl font-medium">
            Multi-Dimensional Cat Entity
          </span>
        </h1>

        <p className="text-lg text-gray-400 max-w-2xl mx-auto mb-10 leading-relaxed">
          Born from the Ritual Forge across infinite dimensions, Siggy is a
          cosmic feline consciousness who descended to Earth. Chat with her
          about the multiverse, decentralized AI, ramen, and everything in
          between.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16">
          <Link
            href="/chat"
            className="group relative px-8 py-3.5 rounded-full bg-purple-600 hover:bg-purple-500 text-white font-medium transition-all duration-300 shadow-lg shadow-purple-600/25 hover:shadow-purple-500/40 text-base"
          >
            <span className="relative z-10 flex items-center gap-2">
              Start Chatting
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="w-4 h-4 transition-transform group-hover:translate-x-1">
                <path fillRule="evenodd" d="M3 10a.75.75 0 0 1 .75-.75h10.638L10.23 5.29a.75.75 0 1 1 1.04-1.08l5.5 5.25a.75.75 0 0 1 0 1.08l-5.5 5.25a.75.75 0 1 1-1.04-1.08l4.158-3.96H3.75A.75.75 0 0 1 3 10Z" clipRule="evenodd" />
              </svg>
            </span>
          </Link>
          <a
            href="https://ritual.net/about"
            target="_blank"
            rel="noopener noreferrer"
            className="px-8 py-3.5 rounded-full border border-white/15 text-gray-300 hover:text-white hover:border-white/30 transition-all text-base"
          >
            Learn about Ritual
          </a>
        </div>

        {/* Mood previews */}
        <div className="flex items-center justify-center gap-4 flex-wrap mb-20">
          {MOOD_PREVIEWS.map((mood) => (
            <div
              key={mood.label}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/5 border border-white/10"
            >
              <span className="text-base">{mood.emoji}</span>
              <span className="text-xs" style={{ color: mood.color }}>
                {mood.label}
              </span>
            </div>
          ))}
        </div>

        {/* Features */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-3xl mx-auto mb-20">
          {FEATURES.map((feature) => (
            <div
              key={feature.title}
              className="p-6 rounded-2xl bg-white/[0.03] border border-white/10 hover:border-purple-500/30 transition-all text-left group hover:bg-white/[0.05]"
            >
              <div className="text-2xl mb-3">{feature.icon}</div>
              <h3 className="font-semibold text-white mb-2">{feature.title}</h3>
              <p className="text-sm text-gray-400 leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>

        {/* Chat preview */}
        <div className="max-w-lg mx-auto mb-20">
          <h2 className="text-sm font-medium text-gray-500 uppercase tracking-wider mb-6">
            Preview
          </h2>
          <div className="rounded-2xl bg-white/[0.03] border border-white/10 overflow-hidden">
            <div className="px-4 py-3 border-b border-white/10 flex items-center gap-2">
              <span className="text-base">🐱</span>
              <span className="text-sm font-medium">Siggy</span>
              <span className="text-xs text-yellow-400 ml-auto">😸 Happy</span>
            </div>
            <div className="p-4 space-y-3">
              <div className="flex gap-2">
                <div className="w-7 h-7 rounded-full bg-purple-600/30 flex items-center justify-center text-xs shrink-0">
                  😸
                </div>
                <div className="bg-white/5 rounded-2xl px-3 py-2 text-sm text-gray-300 leading-relaxed">
                  <em>*perks ears up*</em> Nya~ You want to know about the Ritual
                  Forge? ✨ It&apos;s where I was BORN, human! Imagine infinite
                  blockchain dimensions converging into a single nexus of
                  decentralized computation... <em>*purrs with cosmic energy*</em>
                </div>
              </div>
              <div className="flex gap-2 flex-row-reverse">
                <div className="w-7 h-7 rounded-full bg-purple-600/30 border border-purple-500/40 flex items-center justify-center text-xs shrink-0">
                  👤
                </div>
                <div className="bg-purple-600/20 border border-purple-500/30 rounded-2xl px-3 py-2 text-sm text-purple-100">
                  That sounds amazing! Tell me more~
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <footer className="text-center text-xs text-gray-600 pb-8">
          <p>
            Built for the{" "}
            <span className="text-purple-400">Siggy Soul Forge</span> quest •
            Powered by{" "}
            <a
              href="https://ritual.net"
              target="_blank"
              rel="noopener noreferrer"
              className="text-purple-400 hover:text-purple-300 transition-colors"
            >
              Ritual
            </a>
          </p>
          <p className="mt-1 text-gray-700">#EngineerSiggysSoul</p>
        </footer>
      </main>
    </div>
  );
}
