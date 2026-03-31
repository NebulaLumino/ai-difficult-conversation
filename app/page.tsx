"use client";

import { useState } from "react";
import ReactMarkdown from "react-markdown";

export default function DifficultConversationPage() {
  const [form, setForm] = useState({
    conversationType: "",
    relationship: "",
    topic: "",
    desiredOutcome: "",
    concerns: "",
   对方的可能反应: "",
  });
  const [loading, setLoading] = useState(false);
  const [output, setOutput] = useState("");
  const [error, setError] = useState("");

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setOutput("");
    setError("");

    try {
      const res = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          input: `**Conversation Type:** ${form.conversationType || "Not specified"}
**Relationship to Other Person:** ${form.relationship || "Not specified"}
**Topic to Discuss:** ${form.topic || "Not specified"}
**Desired Outcome:** ${form.desiredOutcome || "Not specified"}
**Your Concerns:** ${form.concerns || "Not specified"}
**Anticipated Reactions:** ${form.对方的可能反应 || "Not specified"}`,
          options: {},
        }),
      });

      if (!res.ok) throw new Error("Generation failed");
      const data = await res.json();
      setOutput(data.output || "");
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "An error occurred. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className="min-h-screen text-white"
      style={{
        background: "linear-gradient(135deg, #0a0a0a 0%, #111111 50%, #0a0a0a 100%)",
      }}
    >
      <style jsx global>{`
        body { background: transparent; margin: 0; }
      `}</style>

      {/* Header */}
      <header
        className="border-b px-6 py-5"
        style={{ borderColor: "hsl(0, 70%, 55%, 0.3)", backgroundColor: "rgba(0,0,0,0.3)" }}
      >
        <div className="max-w-6xl mx-auto">
          <h1
            className="text-2xl font-bold"
            style={{ color: "hsl(0, 70%, 55%)" }}
          >
            🗣️ Difficult Conversation Planner
          </h1>
          <p className="text-gray-400 text-sm mt-1">
            Prepare for high-stakes conversations with a structured plan and talking points
          </p>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-6 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Left: Form */}
          <div>
            <form
              onSubmit={handleSubmit}
              className="space-y-5 p-6 rounded-2xl border"
              style={{
                backgroundColor: "rgba(15,15,15,0.8)",
                borderColor: "rgba(255,255,255,0.08)",
              }}
            >
              <div>
                <label className="block text-sm font-medium mb-1.5" style={{ color: "hsl(0, 70%, 55%)" }}>
                  Conversation Type *
                </label>
                <select
                  name="conversationType"
                  value={form.conversationType}
                  onChange={handleChange}
                  required
                  className="w-full bg-gray-900/70 border border-white/10 rounded-lg px-4 py-2.5 text-white text-sm focus:outline-none focus:border-red-500/60 focus:ring-1 focus:ring-red-500/30"
                >
                  <option value="">Select type</option>
                  <option value="feedback">Giving Critical Feedback</option>
                  <option value="boundary">Setting a Boundary</option>
                  <option value="apology">Apologizing / Making Amends</option>
                  <option value="confrontation">Confronting Harmful Behavior</option>
                  <option value="relationship">Ending a Relationship</option>
                  <option value="financial">Discussing Money / Finances</option>
                  <option value="family">Family Conflict</option>
                  <option value="other">Other</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium mb-1.5" style={{ color: "hsl(0, 70%, 55%)" }}>
                  Relationship to Other Person *
                </label>
                <input
                  type="text"
                  name="relationship"
                  value={form.relationship}
                  onChange={handleChange}
                  required
                  placeholder="e.g., Close friend, Manager, Romantic partner, Parent"
                  className="w-full bg-gray-900/70 border border-white/10 rounded-lg px-4 py-2.5 text-white text-sm placeholder-gray-500 focus:outline-none focus:border-red-500/60 focus:ring-1 focus:ring-red-500/30"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-1.5" style={{ color: "hsl(0, 70%, 55%)" }}>
                  Topic to Discuss *
                </label>
                <textarea
                  name="topic"
                  value={form.topic}
                  onChange={handleChange}
                  required
                  rows={3}
                  placeholder="What do you need to say? Be as specific as possible..."
                  className="w-full bg-gray-900/70 border border-white/10 rounded-lg px-4 py-2.5 text-white text-sm placeholder-gray-500 focus:outline-none focus:border-red-500/60 focus:ring-1 focus:ring-red-500/30 resize-none"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-1.5" style={{ color: "hsl(0, 70%, 55%)" }}>
                  Desired Outcome
                </label>
                <textarea
                  name="desiredOutcome"
                  value={form.desiredOutcome}
                  onChange={handleChange}
                  rows={2}
                  placeholder="What do you realistically hope to achieve?"
                  className="w-full bg-gray-900/70 border border-white/10 rounded-lg px-4 py-2.5 text-white text-sm placeholder-gray-500 focus:outline-none focus:border-red-500/60 focus:ring-1 focus:ring-red-500/30 resize-none"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-1.5" style={{ color: "hsl(0, 70%, 55%)" }}>
                  Your Concerns
                </label>
                <textarea
                  name="concerns"
                  value={form.concerns}
                  onChange={handleChange}
                  rows={2}
                  placeholder="What are you most worried about happening?"
                  className="w-full bg-gray-900/70 border border-white/10 rounded-lg px-4 py-2.5 text-white text-sm placeholder-gray-500 focus:outline-none focus:border-red-500/60 focus:ring-1 focus:ring-red-500/30 resize-none"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-1.5" style={{ color: "hsl(0, 70%, 55%)" }}>
                  Anticipated Reactions
                </label>
                <textarea
                  name="对方的可能反应"
                  value={form.对方的可能反应}
                  onChange={handleChange}
                  rows={2}
                  placeholder="How do you think they might respond?"
                  className="w-full bg-gray-900/70 border border-white/10 rounded-lg px-4 py-2.5 text-white text-sm placeholder-gray-500 focus:outline-none focus:border-red-500/60 focus:ring-1 focus:ring-red-500/30 resize-none"
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full py-3 px-6 rounded-lg font-semibold text-white transition-all disabled:opacity-50 disabled:cursor-not-allowed text-sm"
                style={{ backgroundColor: loading ? "hsl(0, 70%, 40%)" : "hsl(0, 70%, 55%)" }}
              >
                {loading ? "Generating Plan..." : "Generate Conversation Plan"}
              </button>
            </form>
          </div>

          {/* Right: Output */}
          <div>
            {error && (
              <div className="mb-6 p-4 bg-red-900/20 border border-red-500/40 rounded-xl text-red-300 text-sm">
                {error}
              </div>
            )}

            {output ? (
              <div
                className="p-6 rounded-2xl border"
                style={{
                  backgroundColor: "rgba(15,15,15,0.8)",
                  borderColor: "rgba(255,255,255,0.08)",
                }}
              >
                <h2
                  className="text-lg font-semibold mb-4"
                  style={{ color: "hsl(0, 70%, 55%)" }}
                >
                  Your Conversation Plan
                </h2>
                <div className="prose prose-invert prose-sm max-w-none text-gray-200">
                  <ReactMarkdown>{output}</ReactMarkdown>
                </div>
              </div>
            ) : (
              <div
                className="h-full flex items-center justify-center rounded-2xl border border-dashed border-white/10 p-12"
                style={{ backgroundColor: "rgba(15,15,15,0.4)" }}
              >
                <div className="text-center text-gray-500">
                  <div className="text-4xl mb-4">📋</div>
                  <p className="text-sm">Your conversation plan will appear here</p>
                </div>
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}
