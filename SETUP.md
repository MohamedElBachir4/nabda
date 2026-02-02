# Beat Setup Guide

## Quick Start

1. **Install dependencies**

   ```bash
   npm install
   ```

2. **Set up Supabase**
   - Create account at https://supabase.com
   - Create new project
   - Copy your credentials from Project Settings → API
   - Run the SQL migration from `supabase/migrations/001_initial_schema.sql` in SQL Editor

3. **Configure environment**

   ```bash
   cp .env.example .env.local
   ```

   Then edit `.env.local` with your Supabase credentials

4. **Run locally**
   ```bash
   npm run dev
   ```
   Visit http://localhost:3000

## Deploying to Production

### Vercel Deployment

1. Push code to GitHub
2. Import project in Vercel dashboard
3. Add environment variables (from `.env.local`)
4. Deploy!

### Environment Variables for Production

Required:

- `NEXT_PUBLIC_SUPABASE_URL`
- `NEXT_PUBLIC_SUPABASE_ANON_KEY`
- `SUPABASE_SERVICE_ROLE_KEY`
- `NEXT_PUBLIC_APP_URL` (your production URL)

### Post-Deployment Steps

1. Update Supabase Auth redirect URLs:
   - Go to Supabase → Authentication → URL Configuration
   - Add your production URL to "Site URL"
   - Add `https://your-domain.com/auth/callback` to "Redirect URLs"

2. Enable Google OAuth (optional):
   - Configure in Supabase → Authentication → Providers
   - Add production callback URL to Google OAuth settings

## Database Migration

The SQL file creates:

- User profiles table (auto-populated on signup)
- Cycles, period logs, moods, symptoms tracking tables
- AI insights and chat messages tables
- Row Level Security policies for all tables
- Indexes for performance
- Automatic triggers for updated_at timestamps

## Testing Locally

1. Sign up with email/password or Google
2. Complete profile setup
3. Try logging a period, mood, or symptom
4. Check AI chat and insights features
5. Verify all data appears in dashboard

## Troubleshooting

**Auth not working?**

- Check environment variables are correct
- Verify Supabase redirect URLs include your domain

**Database errors?**

- Ensure migration SQL ran successfully
- Check RLS policies are enabled

**Build errors?**

- Run `npm install` again
- Clear `.next` folder and rebuild

Need help? Check the main README.md for detailed documentation.
