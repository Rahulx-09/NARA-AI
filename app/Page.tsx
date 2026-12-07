
"use client";

import { useState } from "react";

type Message = {
  role: "user" | "assistant";
  content: string;
};

export default function Home() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);

  async function sendMessage() {
    const text = input.trim();
    if (!text || loading) return;

    const updated = [...messages, { role: "user" as const, content: text }];
    setMessages(updated);
    setInput("");
    setLoading(true);

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: updated }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "NARA could not respond.");
      }

      setMessages([
        ...updated,
        { role: "assistant", content: data.reply },
      ]);
    } catch (error) {
      setMessages([
        ...updated,
        {
          role: "assistant",
          content: error instanceof Error ? error.message : "Something went wrong.",
        },
      ]);
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="min-h-screen bg-slate-950 text-white p-4">
      <header className="max-w-3xl mx-auto py-6">
        <div className="text-cyan-400 text-sm tracking-[0.4em]">
          PERSONAL AI SYSTEM
        </div>
        <h1 className="text-5xl font-bold mt-3">NARA</h1>
        <p className="text-slate-400 mt-2">
          Your intelligent personal assistant
        </p>
        <div className="mt-5 inline-flex items-center gap-2 text-sm text-emerald-400">
          <span className="w-2 h-2 rounded-full bg-emerald-400" />
          SYSTEM READY
        </div>
      </header>

      <section className="max-w-3xl mx-auto bg-slate-900 border border-slate-800 rounded-2xl p-4 min-h-[380px]">
        <div className="space-y-4">
          {messages.length === 0 && (
            <div className="text-center py-20">
              <div className="text-5xl text-cyan-400">◉</div>
              <h2 className="text-xl mt-4">Hello, I'm NARA.</h2>
              <p className="text-slate-400 mt-2">
                How can I assist you today?
              </p>
            </div>
          )}

          {messages.map((message, index) => (
            <div
              key={index}
              className={`p-3 rounded-xl max-w-[90%] whitespace-pre-wrap ${
                message.role === "user"
                  ? "bg-cyan-900/50 ml-auto"
                  : "bg-slate-800 mr-auto"
              }`}
            >
              <div className="text-xs text-cyan-300 mb-1">
                {message.role === "user" ? "YOU" : "NARA"}
              </div>
              {message.content}
            </div>
          ))}

          {loading && (
            <p className="text-cyan-400 animate-pulse">NARA is thinking...</p>
          )}
        </div>
      </section>

      <div className="max-w-3xl mx-auto flex gap-2 mt-4">
        <input
          value={input}
          onChange={(event) => setInput(event.target.value)}
          onKeyDown={(event) => {
            if (event.key === "Enter") sendMessage();
          }}
          placeholder="Talk to NARA..."
          className="flex-1 min-w-0 bg-slate-900 border border-slate-700 rounded-xl p-4 outline-none focus:border-cyan-400"
        />
        <button
          onClick={sendMessage}
          disabled={loading || !input.trim()}
          className="bg-cyan-500 text-slate-950 font-bold px-5 rounded-xl disabled:opacity-40"
        >
          Send
        </button>
      </div>

      <footer className="text-center text-slate-500 text-xs mt-8">
        NARA AI · Approval-first assistant
      </footer>
    </main>
  );
          }

