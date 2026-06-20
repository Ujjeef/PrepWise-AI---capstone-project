"use client";

import { useState } from "react";
import StudyForm from "@/components/StudyForm";
import Link from "next/link";

export default function Home() {
  const [generatedPlan, setGeneratedPlan] = useState<string | null>(null);

  return (
    <main className="min-h-screen bg-gradient-to-br from-[#0f0c29] via-[#302b63] to-[#24243e] text-white">
      {/* Header */}
      <header className="border-b border-white/10 bg-black/20 backdrop-blur-sm sticky top-0 z-10">
        <div className="max-w-5xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span className="text-2xl">🧠</span>
            <span className="text-xl font-bold bg-gradient-to-r from-indigo-400 to-purple-400 bg-clip-text text-transparent">
              PrepWise AI
            </span>
          </div>
          <Link
            href="/plans"
            className="text-sm text-indigo-300 hover:text-white font-medium transition-colors border border-indigo-500/30 hover:border-indigo-400 px-4 py-2 rounded-lg"
          >
            📚 Saved Plans
          </Link>
        </div>
      </header>

      <div className="max-w-3xl mx-auto px-6 py-12">
        {/* Hero */}
        <div className="text-center mb-12">
          <h1 className="text-5xl font-black mb-4 bg-gradient-to-r from-white via-indigo-200 to-purple-300 bg-clip-text text-transparent leading-tight">
            Smart Study Planner
          </h1>
          <p className="text-lg text-white/60 max-w-xl mx-auto">
            Enter your subject, topics, and exam date. Get a personalized AI-generated study schedule in seconds.
          </p>
        </div>

        {/* Form Card */}
        <div className="bg-white/5 border border-white/10 rounded-3xl p-8 backdrop-blur-sm shadow-2xl mb-8">
          <h2 className="text-lg font-bold text-white mb-6 flex items-center gap-2">
            <span>✏️</span> Create Your Study Plan
          </h2>
          <StudyForm onPlanGenerated={setGeneratedPlan} />
        </div>

        {/* Generated Plan Output */}
        {generatedPlan && (
          <div className="bg-gradient-to-br from-indigo-900/40 to-purple-900/40 border border-indigo-500/30 rounded-3xl p-8 shadow-2xl">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-lg font-bold text-white flex items-center gap-2">
                <span>📋</span> Your Study Plan
              </h2>
              <div className="flex items-center gap-2">
                <span className="text-xs text-green-400 font-semibold bg-green-500/10 border border-green-500/20 px-3 py-1 rounded-full">
                  ✓ Saved to library
                </span>
                <Link
                  href="/plans"
                  className="text-xs text-indigo-300 hover:text-white border border-indigo-500/30 hover:border-indigo-400 px-3 py-1 rounded-full transition-colors"
                >
                  View all →
                </Link>
              </div>
            </div>
            <pre className="text-white/85 text-sm whitespace-pre-wrap font-sans leading-relaxed">
              {generatedPlan}
            </pre>
            <button
              onClick={() => setGeneratedPlan(null)}
              className="mt-6 text-sm text-white/40 hover:text-white/70 transition-colors"
            >
              ← Generate another plan
            </button>
          </div>
        )}

        {/* Features */}
        {!generatedPlan && (
          <div className="grid grid-cols-3 gap-4 mt-4">
            {[
              { icon: "⚡", title: "Instant Plans", desc: "AI generates your schedule in seconds" },
              { icon: "📅", title: "Day-by-Day", desc: "Detailed schedule until your exam" },
              { icon: "💾", title: "Auto-Saved", desc: "Plans saved to your library" },
            ].map((f) => (
              <div key={f.title} className="bg-white/5 border border-white/10 rounded-2xl p-4 text-center">
                <div className="text-2xl mb-2">{f.icon}</div>
                <div className="text-sm font-bold text-white">{f.title}</div>
                <div className="text-xs text-white/50 mt-1">{f.desc}</div>
              </div>
            ))}
          </div>
        )}
      </div>
    </main>
  );
}
