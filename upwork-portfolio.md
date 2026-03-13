# Upwork Portfolio Entry — Nabda

---

## 1. Project Title

Nabda — AI-Powered Pregnancy & Cycle Tracking Web App | Next.js, Supabase, OpenAI

---

## 2. Your Role

Full-Stack Engineer

---

## 3. Project Description

Nabda is a full-stack health-tech SaaS built to help women track their menstrual cycles and pregnancy journeys with the support of a personalized AI assistant. It replaces fragmented, ad-heavy period apps with a clean, private, data-driven platform that learns from the user's own health data. The app stands out through real-time streaming AI chat, week-by-week pregnancy tracking, and a fully serverless architecture deployed on Vercel with zero-configuration scaling.

---

## 4. Skills & Deliverables

Next.js 16, React 19, TypeScript, Tailwind CSS 4, Supabase (Auth, PostgreSQL, RLS), OpenAI API, Vercel AI SDK, Row Level Security, Server Components, Server Actions, Streaming API responses, Radix UI, shadcn/ui, React Hook Form, Zod, date-fns, React Day Picker, Lucide React, Expo (React Native), Vercel deployment, REST API design, health data modeling, responsive UI/UX

---

## 5. Project URL

Private — available upon request

---

## 6. Add Content — Recommended Screenshots to Upload

1. **Landing page hero** — the marketing homepage showing the headline, CTA buttons, and feature grid
2. **Dashboard overview** — the authenticated dashboard with stats cards (cycle day, cycle length, mood logs, AI insights count) and quick action tiles
3. **AI Chat interface** — the streaming AI health assistant in action, showing a user message and a real-time streamed response with the animated cursor
4. **Analytics dashboard** — the cycle chart, mood chart, and symptom frequency charts side by side
5. **Pregnancy tracking page** — the week-by-week pregnancy view with kick counter or contraction timer active

---

## 7. Text Block — Title

Nabda: AI Pregnancy & Cycle Tracker

---

## 8. Text Block — Detailed Project Description

I designed and built Nabda from the ground up as a full-stack health-tech platform targeting women who want privacy-first, AI-assisted tracking of their menstrual cycles and pregnancy journeys. The product ships as both a Next.js 16 web app and a companion React Native (Expo) mobile app, sharing the same Supabase backend.

On the frontend I used Next.js App Router with React 19 Server Components for fast, SEO-friendly page loads and Server Actions for secure form handling without exposing API keys client-side. The UI is built with Tailwind CSS 4, Radix UI primitives, and a custom component library — styled in a clean pink-and-white health aesthetic. All forms are validated end-to-end with React Hook Form and Zod.

The backend runs entirely on Supabase: PostgreSQL for structured health data (cycles, moods, symptoms, kick counts, contractions, weight logs, pregnancy records, AI insights, chat messages), Supabase Auth for email and OAuth sign-in, and Row Level Security policies on every table so no user can ever access another's data.

The AI layer integrates the OpenAI API via the Vercel AI SDK, implementing a streaming chat endpoint so responses appear token-by-token in the browser — giving users a conversational experience with a health assistant that has context about their own cycle and pregnancy data. A separate server action generates batched AI health insights stored in the database and surfaced on the dashboard.

Key features I shipped: period and cycle logging with flow intensity, mood and symptom tracking with daily logs, a full pregnancy module (week-by-week development milestones, kick counter, contraction timer, weight tracker), a health calendar, an analytics dashboard with cycle/mood/symptom charts, personalized AI chat, and AI-generated insights. The entire platform is deployed serverlessly on Vercel with automatic preview environments on every commit. Security is handled at the database layer through RLS, and all sensitive data is encrypted at rest by Supabase.

The business goal was a freemium health companion — a free-forever tier with a premium tier planned — positioning Nabda against incumbents like Clue and Flo with a more transparent, AI-first product.
