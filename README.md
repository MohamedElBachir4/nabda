# Nabda - Women's Cycle & Health Tracking App

AI-powered cycle tracking and health insights application built with Next.js, TypeScript, Tailwind CSS, shadcn/ui, and Supabase.

## Features

- 🔐 **Authentication**: Email/password + Google OAuth via Supabase Auth
- 📅 **Cycle Tracking**: Log periods, flow intensity, and track cycle patterns
- 😊 **Mood Tracking**: Record daily moods with intensity ratings
- 💊 **Symptom Logging**: Track 12+ common symptoms with severity levels
- 🤖 **AI Chatbot**: Conversational assistant for health questions and support
- 📊 **AI Insights**: Pattern analysis, cycle predictions, and personalized suggestions
- 🔒 **Privacy-First**: Row-level security ensures data isolation
- 📱 **Responsive Design**: Mobile-first UI with beautiful gradients

## Tech Stack

- **Frontend**: Next.js 15 (App Router), TypeScript, Tailwind CSS
- **UI Components**: shadcn/ui
- **Backend**: Supabase (Auth, PostgreSQL, Row Level Security)
- **AI**: Pattern-based insights (expandable to AI APIs)
- **Deployment**: Vercel (recommended)

## Getting Started

### Prerequisites

- Node.js 18+ and npm
- Supabase account (free tier)
- Vercel account (free tier, optional)

### Installation

1. **Clone the repository**

   ```bash
   git clone <your-repo-url>
   cd beat
   npm install
   ```

2. **Set up Supabase**
   - Create a new project at [supabase.com](https://supabase.com)
   - Go to Project Settings → API to get your credentials
   - Run the database migration:
     - Navigate to SQL Editor in Supabase dashboard
     - Copy contents of `supabase/migrations/001_initial_schema.sql`
     - Execute the SQL

3. **Configure environment variables**
   - Copy `.env.example` to `.env.local`
   - Fill in your Supabase credentials:
     ```
     NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
     NEXT_PUBLIC_SUPABASE_ANON_KEY=your_anon_key
     SUPABASE_SERVICE_ROLE_KEY=your_service_role_key
     NEXT_PUBLIC_APP_URL=http://localhost:3000
     ```

4. **Enable Google OAuth (Optional)**
   - In Supabase Dashboard → Authentication → Providers
   - Enable Google provider
   - Add your Google OAuth credentials
   - Set redirect URL to: `http://localhost:3000/auth/callback`

5. **Run development server**
   ```bash
   npm run dev
   ```
   Open [http://localhost:3000](http://localhost:3000)

## Project Structure

```
/app
  /actions          # Server Actions for mutations
  /auth             # Authentication pages
  /dashboard        # Protected app pages
/components
  /ui               # shadcn/ui components
  /dashboard        # Dashboard-specific components
  /tracking         # Tracking form components
/lib
  /supabase         # Supabase client utilities
  /types            # TypeScript type definitions
/supabase
  /migrations       # Database schema migrations
```

## Database Schema

- **profiles**: User profiles (auto-created on signup)
- **cycles**: Menstrual cycle records
- **period_logs**: Daily period flow tracking
- **moods**: Mood logs with intensity
- **symptoms**: Symptom tracking with severity
- **ai_insights**: Generated AI insights
- **chat_messages**: Chatbot conversation history

All tables use Row Level Security (RLS) for data isolation.

## Deployment

### Deploy to Vercel

1. Push your code to GitHub
2. Import project in [Vercel](https://vercel.com)
3. Add environment variables in Vercel project settings
4. Update `NEXT_PUBLIC_APP_URL` to your production URL
5. Deploy!

### Post-Deployment

- Update Supabase Auth redirect URLs to include your production domain
- Update Google OAuth redirect URLs if using OAuth

## Extending AI Features

The current AI implementation uses pattern-based logic. To integrate real AI:

1. **Option 1: Supabase Edge Functions**
   - Create Edge Function for AI API calls (OpenAI, Anthropic, etc.)
   - Update `/app/actions/ai.ts` to call Edge Function

2. **Option 2: API Routes**
   - Create API routes in `/app/api/ai/`
   - Call external AI services server-side

3. **Option 3: Third-party AI Platforms**
   - Integrate services like Vercel AI SDK
   - Replace pattern logic with AI model responses

## Security Notes

- Never commit `.env.local` to version control
- Use service role key only in Server Actions/Components
- All database queries use RLS policies
- User data is isolated by `auth.uid()`

## Support & Disclaimer

Nabda provides supportive health tracking and insights, not medical diagnoses. Users should always consult healthcare professionals for medical advice.

## License

MIT License - Feel free to use and modify for your projects!

# beat
