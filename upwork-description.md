# Nabda — AI-Powered Pregnancy & Cycle Tracking Platform

---

## Overview

Nabda is a full-stack health-tech SaaS I built solo, combining a Next.js 16 web app and a React Native (Expo) mobile app on a shared Supabase backend. The platform gives women a private, AI-assisted space to track menstrual cycles, pregnancy milestones, mood, and symptoms — replacing fragmented consumer apps with a clean, data-driven experience powered by the OpenAI API.

---

## What I Built

- **Marketing landing page** with features section, pricing tiers, FAQ, how-it-works flow, and full legal pages (privacy, terms, cookies, security)
- **Authentication system** using Supabase Auth with email/password and OAuth, plus SSR-safe session management via `@supabase/ssr`
- **Period & cycle tracking** — log cycle start dates, flow intensity, and cycle length; dashboard surfaces current cycle day and predicted next period
- **Mood logging** — daily mood entries with 7-day history shown on the dashboard
- **Symptom tracking** — log and review recurring symptoms tied to cycle phase
- **Pregnancy module** — week-by-week development milestones, fetal size comparisons, and dedicated sub-pages for:
  - Kick counter with session logging
  - Contraction timer with duration and interval tracking
  - Pregnancy weight log
- **Health calendar** — unified calendar view of all logged health events
- **Analytics dashboard** — interactive cycle length chart, 30-day mood trend chart, and symptom frequency breakdown
- **AI chat assistant** — streaming chat interface (token-by-token) backed by OpenAI API, with conversation history stored in Supabase and context-aware quick-suggestion prompts
- **AI insights engine** — server-side action that generates personalized health insights from user data and persists them for dashboard display
- **Settings page** — profile and account management
- **React Native (Expo) companion app** — same feature set scaffolded for iOS/Android with React Navigation

---

## Tech Stack

**Frontend:** Next.js 16 (App Router, Server Components, Server Actions), React 19, TypeScript, Tailwind CSS 4, Radix UI, shadcn/ui component library, Lucide React, React Day Picker, React Hook Form, Zod

**Backend:** Next.js API Routes, Vercel AI SDK, OpenAI API (streaming completions), Supabase Edge Functions

**Database & Auth:** Supabase (PostgreSQL), Supabase Auth (email + OAuth), Row Level Security policies on all tables

**Mobile:** React Native, Expo

**Deployment:** Vercel (serverless, preview environments per commit)

**Integrations:** OpenAI API, Supabase (auth + database + storage), Vercel AI SDK (streaming)

---

## Outcome / Impact

Nabda shipped as a production-ready, freemium SaaS with a fully functional free tier and a premium tier roadmap. The database schema covers the full user health lifecycle — from pre-conception cycle tracking through postpartum — with RLS guaranteeing data isolation between users. The streaming AI chat delivers sub-second first-token latency, and the serverless Vercel deployment scales to any number of concurrent users at zero infrastructure overhead.
