"use client";

import { useEffect, useState } from "react";
import { supabase, Plan } from "@/lib/supabase";
import PlanCard from "@/components/PlanCard";
import Link from "next/link";

export default function PlansPage() {
  const [plans, setPlans] = useState<Plan[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function fetchPlans() {
      const { data, error } = await supabase
        .from("study_plans")
        .select("*")
        .order("created_at", { ascending: false });

      if (error) {
        setError("Failed to load plans. Check your Supabase connection.");
      } else {
        setPlans(data || []);
      }
      setLoading(false);
    }

    fetchPlans();
  }, []);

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
            href="/"
            className="text-sm text-indigo-300 hover:text-white font-medium transition-colors border border-indigo-500/30 hover:border-indigo-400 px-4 py-2 rounded-lg"
          >
            ✨ New Plan
          </Link>
        </div>
      </header>

      <div className="max-w-3xl mx-auto px-6 py-12">
        <div className="mb-10">
          <h1 className="text-4xl font-black bg-gradient-to-r from-white via-indigo-200 to-purple-300 bg-clip-text text-transparent mb-2">
            Your Study Plans
          </h1>
          <p className="text-white/50">All your AI-generated study schedules in one place.</p>
        </div>

        {loading && (
          <div className="flex items-center justify-center py-20">
            <div className="flex items-center gap-3 text-indigo-300">
              <svg className="animate-spin h-6 w-6" viewBox="0 0 24 24" fill="none">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z" />
              </svg>
              Loading your plans...
            </div>
          </div>
        )}

        {error && (
          <div className="p-4 rounded-xl bg-red-500/20 border border-red-400/30 text-red-300 text-sm">
            {error}
          </div>
        )}

        {!loading && !error && plans.length === 0 && (
          <div className="text-center py-20">
            <div className="text-5xl mb-4">📭</div>
            <h3 className="text-xl font-bold text-white mb-2">No plans yet</h3>
            <p className="text-white/50 mb-6">Generate your first study plan to get started.</p>
            <Link
              href="/"
              className="inline-block px-6 py-3 rounded-xl font-bold bg-gradient-to-r from-indigo-500 to-purple-600 hover:from-indigo-400 hover:to-purple-500 transition-all"
            >
              ✨ Create a Plan
            </Link>
          </div>
        )}

        {!loading && plans.length > 0 && (
          <div className="space-y-5">
            {plans.map((plan) => (
              <PlanCard key={plan.id} plan={plan} />
            ))}
          </div>
        )}
      </div>
    </main>
  );
}
