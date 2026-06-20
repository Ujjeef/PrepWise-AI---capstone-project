# PrepWise AI – Smart Study Planner

AI-powered study planner built with Next.js, Groq AI, Supabase, and Tailwind CSS.

## ⚡ Quick Setup

### 1. Install dependencies
```bash
npm install
```

### 2. Create Supabase table
Go to your Supabase project → **SQL Editor** → Run this:

```sql
CREATE TABLE study_plans (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  subject TEXT NOT NULL,
  topics TEXT NOT NULL,
  exam_date DATE NOT NULL,
  plan TEXT NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);
```

### 3. Set environment variables
Create a `.env.local` file:

```env
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key-here
GROQ_API_KEY=gsk_your_groq_key_here
```

Get Supabase values from: **Project Settings → API**

### 4. Run the app
```bash
npm run dev
```

Open http://localhost:3000

---

## 🚀 Deploy to Vercel

1. Push to GitHub
2. Go to vercel.com → Import project
3. Add the 3 environment variables in Vercel settings
4. Deploy!

---

## Tech Stack
- **Next.js 15** (App Router)
- **Tailwind CSS** (styling)
- **Supabase** (database)
- **Groq API** (AI study plan generation)
- **Vercel** (deployment)

## Features
- Enter subject, topics, and exam date
- AI generates a personalized day-by-day study schedule
- Plans are automatically saved to Supabase
- View all saved plans at /plans
