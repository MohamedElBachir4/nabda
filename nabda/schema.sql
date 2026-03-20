-- 🚨 Nabda: FULL DATABASE RESET SCRIPT
-- WARNING: This will DELETE all existing data in your Supabase tables!

-- 1. DROP EVERYTHING
DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;
DROP FUNCTION IF EXISTS public.handle_new_user() CASCADE;
DROP TABLE IF EXISTS public.baby_care_logs CASCADE;
DROP TABLE IF EXISTS public.wellness_favorites CASCADE;
DROP TABLE IF EXISTS public.nursing_sessions CASCADE;
DROP TABLE IF EXISTS public.measurements CASCADE;
DROP TABLE IF EXISTS public.appointments CASCADE;
DROP TABLE IF EXISTS public.baby_letters CASCADE;
DROP TABLE IF EXISTS public.journal_entries CASCADE;
DROP TABLE IF EXISTS public.profiles CASCADE;

-- 2. CREATE TABLES

-- Profiles
CREATE TABLE public.profiles (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  name TEXT,
  lmp_date DATE NOT NULL DEFAULT CURRENT_DATE,
  edd DATE NOT NULL DEFAULT (CURRENT_DATE + INTERVAL '280 DAYS'),
  current_week INT NOT NULL DEFAULT 1,
  is_first_pregnancy BOOLEAN DEFAULT true,
  previous_pregnancies INT DEFAULT 0,
  weight NUMERIC,
  height NUMERIC,
  medical_conditions TEXT[] DEFAULT '{}',
  onboarding_completed BOOLEAN DEFAULT false,
  created_at TIMESTAMPTZ DEFAULT now()
);

-- Journal
CREATE TABLE public.journal_entries (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
  date TIMESTAMPTZ DEFAULT now(),
  week INT NOT NULL,
  text TEXT NOT NULL,
  mood TEXT CHECK (mood IN ('happy','sad','tired','anxious','loved')),
  image_url TEXT,
  voice_url TEXT,
  created_at TIMESTAMPTZ DEFAULT now()
);

-- Baby Letters
CREATE TABLE public.baby_letters (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
  date TIMESTAMPTZ DEFAULT now(),
  week INT NOT NULL,
  message TEXT NOT NULL,
  image_url TEXT,
  voice_url TEXT,
  created_at TIMESTAMPTZ DEFAULT now()
);

-- Appointments
CREATE TABLE public.appointments (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
  title TEXT NOT NULL,
  type TEXT CHECK (type in ('visit','test','medication','vaccine')),
  date TIMESTAMPTZ NOT NULL,
  description TEXT,
  completed BOOLEAN DEFAULT false,
  created_at TIMESTAMPTZ DEFAULT now()
);

-- Vitals
CREATE TABLE public.measurements (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
  type TEXT CHECK (type in ('blood_pressure','blood_sugar','weight')),
  date TIMESTAMPTZ DEFAULT now(),
  value_1 NUMERIC,
  value_2 NUMERIC,
  unit TEXT,
  week INT,
  created_at TIMESTAMPTZ DEFAULT now()
);

-- Postpartum / Nursing
CREATE TABLE public.nursing_sessions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
  started_at TIMESTAMPTZ NOT NULL,
  duration_minutes INT NOT NULL,
  side TEXT CHECK (side IN ('left','right','both')),
  created_at TIMESTAMPTZ DEFAULT now()
);

-- Wellness / Favorites
CREATE TABLE public.wellness_favorites (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
  item_id TEXT NOT NULL,
  item_type TEXT NOT NULL,
  created_at TIMESTAMPTZ DEFAULT now(),
  UNIQUE(user_id, item_id, item_type)
);

-- Baby Care
CREATE TABLE public.baby_care_logs (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
  type TEXT CHECK (type in ('diaper','bath','sleep','other')),
  note TEXT,
  occurred_at TIMESTAMPTZ DEFAULT now(),
  created_at TIMESTAMPTZ DEFAULT now()
);

-- 3. SECURITY (RLS)
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.journal_entries ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.baby_letters ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.appointments ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.measurements ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.nursing_sessions ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.wellness_favorites ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.baby_care_logs ENABLE ROW LEVEL SECURITY;

-- 4. POLICIES
CREATE POLICY "own_profile" ON public.profiles FOR ALL USING (auth.uid() = id);
CREATE POLICY "own_journal" ON public.journal_entries FOR ALL USING (auth.uid() = user_id);
CREATE POLICY "own_letters" ON public.baby_letters FOR ALL USING (auth.uid() = user_id);
CREATE POLICY "own_appointments" ON public.appointments FOR ALL USING (auth.uid() = user_id);
CREATE POLICY "own_measurements" ON public.measurements FOR ALL USING (auth.uid() = user_id);
CREATE POLICY "own_nursing" ON public.nursing_sessions FOR ALL USING (auth.uid() = user_id);
CREATE POLICY "own_favs" ON public.wellness_favorites FOR ALL USING (auth.uid() = user_id);
CREATE POLICY "own_babycare" ON public.baby_care_logs FOR ALL USING (auth.uid() = user_id);

-- 5. AUTH TRIGGER (Auto-create profile)
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS trigger AS $$
BEGIN
  INSERT INTO public.profiles (id)
  VALUES (new.id);
  RETURN new;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();
