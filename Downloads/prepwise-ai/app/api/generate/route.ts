import { NextRequest, NextResponse } from "next/server";
import Groq from "groq-sdk";
import { supabase } from "@/lib/supabase";

const groq = new Groq({ apiKey: process.env.GROQ_API_KEY });

export async function POST(req: NextRequest) {
  try {
    const { subject, topics, examDate } = await req.json();

    if (!subject || !topics || !examDate) {
      return NextResponse.json(
        { error: "Subject, topics, and exam date are required." },
        { status: 400 }
      );
    }

    const today = new Date().toISOString().split("T")[0];
    const daysUntilExam = Math.max(
      1,
      Math.ceil(
        (new Date(examDate).getTime() - new Date(today).getTime()) /
          (1000 * 60 * 60 * 24)
      )
    );

    const prompt = `You are an expert study planner. Create a detailed, day-by-day study schedule for a student.

Subject: ${subject}
Topics to cover: ${topics}
Exam Date: ${examDate}
Days available: ${daysUntilExam} days (starting from today: ${today})

Create a structured study plan that:
1. Breaks the topics into daily manageable chunks
2. Includes revision days
3. Suggests specific study techniques for each topic
4. Allocates more time to complex topics
5. Includes short breaks and self-assessment

Format the response as a clear, readable study schedule with:
- Day number and date
- Topics to study that day
- Recommended study duration
- Study technique to use
- Quick tip for that session

Keep it practical and motivating!`;

    const completion = await groq.chat.completions.create({
      messages: [{ role: "user", content: prompt }],
      model: "llama-3.3-70b-versatile",
      max_tokens: 2000,
    });

    const plan = completion.choices[0]?.message?.content || "No plan generated.";

    // Save to Supabase
    const { data, error } = await supabase
      .from("study_plans")
      .insert({ subject, topics, exam_date: examDate, plan })
      .select()
      .single();

    if (error) {
      console.error("Supabase error:", error);
      // Still return the plan even if saving fails
      return NextResponse.json({ plan, saved: false });
    }

    return NextResponse.json({ plan, saved: true, id: data.id });
  } catch (err) {
    console.error("Generate error:", err);
    return NextResponse.json(
      { error: "Failed to generate study plan. Please try again." },
      { status: 500 }
    );
  }
}
