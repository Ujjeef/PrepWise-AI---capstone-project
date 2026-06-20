import { Plan } from "@/lib/supabase";

interface PlanCardProps {
  plan: Plan;
}

export default function PlanCard({ plan }: PlanCardProps) {
  const formattedDate = new Date(plan.exam_date).toLocaleDateString("en-US", {
    weekday: "short",
    year: "numeric",
    month: "short",
    day: "numeric",
  });

  const savedDate = new Date(plan.created_at).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });

  return (
    <div className="bg-white/5 border border-white/10 rounded-2xl p-6 hover:bg-white/8 transition-all duration-200">
      <div className="flex flex-wrap items-start justify-between gap-3 mb-4">
        <div>
          <h3 className="text-xl font-bold text-white">{plan.subject}</h3>
          <p className="text-indigo-300 text-sm mt-0.5">Saved on {savedDate}</p>
        </div>
        <span className="px-3 py-1 rounded-full bg-indigo-500/20 border border-indigo-400/30 text-indigo-300 text-xs font-semibold">
          📅 Exam: {formattedDate}
        </span>
      </div>

      <div className="mb-4">
        <p className="text-xs font-semibold text-white/50 uppercase tracking-wider mb-1">Topics</p>
        <p className="text-white/80 text-sm">{plan.topics}</p>
      </div>

      <details className="group">
        <summary className="cursor-pointer text-indigo-400 hover:text-indigo-300 font-semibold text-sm flex items-center gap-2 transition-colors select-none">
          <span className="group-open:rotate-90 transition-transform inline-block">▶</span>
          View Study Plan
        </summary>
        <div className="mt-4 pt-4 border-t border-white/10">
          <pre className="text-white/80 text-sm whitespace-pre-wrap font-sans leading-relaxed">
            {plan.plan}
          </pre>
        </div>
      </details>
    </div>
  );
}
