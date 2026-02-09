-- COMPLETE DATABASE SCHEMA FOR NABDA PREGNANCY APP
-- Run this entire script in Supabase SQL Editor

-- ============================================
-- PART 1: CUSTOM TYPES
-- ============================================

DO $$ BEGIN
  CREATE TYPE mood_type AS ENUM (
    'happy',
    'sad',
    'anxious',
    'irritable',
    'energetic',
    'tired',
    'calm',
    'stressed'
  );
EXCEPTION
  WHEN duplicate_object THEN null;
END $$;

DO $$ BEGIN
  CREATE TYPE symptom_type AS ENUM (
    'cramps',
    'headache',
    'bloating',
    'acne',
    'breast_tenderness',
    'fatigue',
    'nausea',
    'back_pain',
    'food_cravings',
    'insomnia',
    'dizziness',
    'hot_flashes'
  );
EXCEPTION
  WHEN duplicate_object THEN null;
END $$;

DO $$ BEGIN
  CREATE TYPE flow_intensity AS ENUM ('spotting', 'light', 'medium', 'heavy');
EXCEPTION
  WHEN duplicate_object THEN null;
END $$;

-- ============================================
-- PART 2: CORE TABLES (Period Tracking)
-- ============================================

-- User profiles table
CREATE TABLE IF NOT EXISTS profiles (
  id UUID REFERENCES auth.users(id) PRIMARY KEY,
  email TEXT,
  full_name TEXT,
  average_cycle_length INTEGER DEFAULT 28,
  average_period_length INTEGER DEFAULT 5,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Cycles table
CREATE TABLE IF NOT EXISTS cycles (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES profiles(id) ON DELETE CASCADE NOT NULL,
  start_date DATE NOT NULL,
  end_date DATE,
  cycle_length INTEGER,
  notes TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Period logs table
CREATE TABLE IF NOT EXISTS period_logs (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES profiles(id) ON DELETE CASCADE NOT NULL,
  cycle_id UUID REFERENCES cycles(id) ON DELETE CASCADE,
  log_date DATE NOT NULL,
  flow_intensity flow_intensity,
  notes TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(user_id, log_date)
);

-- Moods table
CREATE TABLE IF NOT EXISTS moods (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES profiles(id) ON DELETE CASCADE NOT NULL,
  date DATE NOT NULL,
  mood mood_type NOT NULL,
  intensity INTEGER CHECK (intensity BETWEEN 1 AND 5),
  notes TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Symptoms table
CREATE TABLE IF NOT EXISTS symptoms (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES profiles(id) ON DELETE CASCADE NOT NULL,
  date DATE NOT NULL,
  symptom symptom_type NOT NULL,
  severity INTEGER CHECK (severity BETWEEN 1 AND 5),
  notes TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- AI insights table
CREATE TABLE IF NOT EXISTS ai_insights (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES profiles(id) ON DELETE CASCADE NOT NULL,
  insight_type TEXT NOT NULL,
  content TEXT NOT NULL,
  metadata JSONB,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  expires_at TIMESTAMPTZ
);

-- Chat messages table
CREATE TABLE IF NOT EXISTS chat_messages (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES profiles(id) ON DELETE CASCADE NOT NULL,
  role TEXT NOT NULL,
  content TEXT NOT NULL,
  metadata JSONB,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- ============================================
-- PART 3: PREGNANCY TABLES
-- ============================================

-- Pregnancies table
CREATE TABLE IF NOT EXISTS pregnancies (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
  due_date DATE NOT NULL,
  conception_date DATE,
  current_week INTEGER,
  current_trimester INTEGER CHECK (current_trimester BETWEEN 1 AND 3),
  status TEXT DEFAULT 'active' CHECK (status IN ('active', 'completed', 'loss')),
  notes TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Pregnancy symptoms
CREATE TABLE IF NOT EXISTS pregnancy_symptoms (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  pregnancy_id UUID REFERENCES pregnancies(id) ON DELETE CASCADE NOT NULL,
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
  date DATE NOT NULL DEFAULT CURRENT_DATE,
  symptoms JSONB,
  severity INTEGER CHECK (severity BETWEEN 1 AND 5),
  notes TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Appointments
CREATE TABLE IF NOT EXISTS appointments (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  pregnancy_id UUID REFERENCES pregnancies(id) ON DELETE CASCADE NOT NULL,
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
  appointment_date TIMESTAMPTZ NOT NULL,
  appointment_type TEXT,
  doctor_name TEXT,
  location TEXT,
  notes TEXT,
  completed BOOLEAN DEFAULT FALSE,
  reminder_sent BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Contractions
CREATE TABLE IF NOT EXISTS contractions (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  pregnancy_id UUID REFERENCES pregnancies(id) ON DELETE CASCADE NOT NULL,
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
  start_time TIMESTAMPTZ NOT NULL,
  end_time TIMESTAMPTZ,
  duration_seconds INTEGER,
  intensity INTEGER CHECK (intensity BETWEEN 1 AND 10),
  notes TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Kick counts
CREATE TABLE IF NOT EXISTS kick_counts (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  pregnancy_id UUID REFERENCES pregnancies(id) ON DELETE CASCADE NOT NULL,
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
  date DATE NOT NULL DEFAULT CURRENT_DATE,
  count INTEGER NOT NULL DEFAULT 0,
  time_to_ten_kicks INTEGER,
  start_time TIMESTAMPTZ,
  end_time TIMESTAMPTZ,
  notes TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Pregnancy weights
CREATE TABLE IF NOT EXISTS pregnancy_weights (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  pregnancy_id UUID REFERENCES pregnancies(id) ON DELETE CASCADE NOT NULL,
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
  date DATE NOT NULL DEFAULT CURRENT_DATE,
  weight_kg DECIMAL(5, 2) NOT NULL,
  week INTEGER,
  notes TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Pregnancy AI insights
CREATE TABLE IF NOT EXISTS pregnancy_insights (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  pregnancy_id UUID REFERENCES pregnancies(id) ON DELETE CASCADE NOT NULL,
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
  week INTEGER,
  insight_type TEXT CHECK (insight_type IN ('development', 'nutrition', 'exercise', 'warning', 'general')),
  content TEXT NOT NULL,
  priority TEXT DEFAULT 'normal' CHECK (priority IN ('low', 'normal', 'high', 'urgent')),
  read BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Fetal milestones
CREATE TABLE IF NOT EXISTS fetal_milestones (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  week INTEGER NOT NULL UNIQUE,
  size_comparison TEXT,
  length_cm DECIMAL(5, 2),
  weight_grams DECIMAL(7, 2),
  development_highlights TEXT[],
  mother_changes TEXT[],
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- ============================================
-- PART 4: INDEXES
-- ============================================

CREATE INDEX IF NOT EXISTS idx_cycles_user_id ON cycles(user_id);
CREATE INDEX IF NOT EXISTS idx_cycles_start_date ON cycles(start_date);
CREATE INDEX IF NOT EXISTS idx_period_logs_user_id ON period_logs(user_id);
CREATE INDEX IF NOT EXISTS idx_period_logs_date ON period_logs(log_date);
CREATE INDEX IF NOT EXISTS idx_moods_user_id ON moods(user_id);
CREATE INDEX IF NOT EXISTS idx_moods_date ON moods(date);
CREATE INDEX IF NOT EXISTS idx_symptoms_user_id ON symptoms(user_id);
CREATE INDEX IF NOT EXISTS idx_symptoms_date ON symptoms(date);
CREATE INDEX IF NOT EXISTS idx_ai_insights_user_id ON ai_insights(user_id);
CREATE INDEX IF NOT EXISTS idx_chat_messages_user_id ON chat_messages(user_id);
CREATE INDEX IF NOT EXISTS idx_pregnancies_user_id ON pregnancies(user_id);
CREATE INDEX IF NOT EXISTS idx_pregnancies_status ON pregnancies(status);
CREATE INDEX IF NOT EXISTS idx_pregnancy_symptoms_pregnancy_id ON pregnancy_symptoms(pregnancy_id);
CREATE INDEX IF NOT EXISTS idx_pregnancy_symptoms_date ON pregnancy_symptoms(date);
CREATE INDEX IF NOT EXISTS idx_appointments_pregnancy_id ON appointments(pregnancy_id);
CREATE INDEX IF NOT EXISTS idx_appointments_date ON appointments(appointment_date);
CREATE INDEX IF NOT EXISTS idx_contractions_pregnancy_id ON contractions(pregnancy_id);
CREATE INDEX IF NOT EXISTS idx_contractions_start_time ON contractions(start_time);
CREATE INDEX IF NOT EXISTS idx_kick_counts_pregnancy_id ON kick_counts(pregnancy_id);
CREATE INDEX IF NOT EXISTS idx_kick_counts_date ON kick_counts(date);
CREATE INDEX IF NOT EXISTS idx_pregnancy_weights_pregnancy_id ON pregnancy_weights(pregnancy_id);
CREATE INDEX IF NOT EXISTS idx_pregnancy_insights_pregnancy_id ON pregnancy_insights(pregnancy_id);

-- ============================================
-- PART 5: ROW LEVEL SECURITY
-- ============================================

ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE cycles ENABLE ROW LEVEL SECURITY;
ALTER TABLE period_logs ENABLE ROW LEVEL SECURITY;
ALTER TABLE moods ENABLE ROW LEVEL SECURITY;
ALTER TABLE symptoms ENABLE ROW LEVEL SECURITY;
ALTER TABLE ai_insights ENABLE ROW LEVEL SECURITY;
ALTER TABLE chat_messages ENABLE ROW LEVEL SECURITY;
ALTER TABLE pregnancies ENABLE ROW LEVEL SECURITY;
ALTER TABLE pregnancy_symptoms ENABLE ROW LEVEL SECURITY;
ALTER TABLE appointments ENABLE ROW LEVEL SECURITY;
ALTER TABLE contractions ENABLE ROW LEVEL SECURITY;
ALTER TABLE kick_counts ENABLE ROW LEVEL SECURITY;
ALTER TABLE pregnancy_weights ENABLE ROW LEVEL SECURITY;
ALTER TABLE pregnancy_insights ENABLE ROW LEVEL SECURITY;
ALTER TABLE fetal_milestones ENABLE ROW LEVEL SECURITY;

-- Drop existing policies if they exist (to avoid conflicts)
DROP POLICY IF EXISTS "Users can view own profile" ON profiles;
DROP POLICY IF EXISTS "Users can update own profile" ON profiles;
DROP POLICY IF EXISTS "Users can insert own profile" ON profiles;
DROP POLICY IF EXISTS "Users can view own cycles" ON cycles;
DROP POLICY IF EXISTS "Users can insert own cycles" ON cycles;
DROP POLICY IF EXISTS "Users can update own cycles" ON cycles;
DROP POLICY IF EXISTS "Users can delete own cycles" ON cycles;
DROP POLICY IF EXISTS "Users can view own period logs" ON period_logs;
DROP POLICY IF EXISTS "Users can insert own period logs" ON period_logs;
DROP POLICY IF EXISTS "Users can update own period logs" ON period_logs;
DROP POLICY IF EXISTS "Users can delete own period logs" ON period_logs;
DROP POLICY IF EXISTS "Users can view own moods" ON moods;
DROP POLICY IF EXISTS "Users can insert own moods" ON moods;
DROP POLICY IF EXISTS "Users can delete own moods" ON moods;
DROP POLICY IF EXISTS "Users can view own symptoms" ON symptoms;
DROP POLICY IF EXISTS "Users can insert own symptoms" ON symptoms;
DROP POLICY IF EXISTS "Users can delete own symptoms" ON symptoms;
DROP POLICY IF EXISTS "Users can view own AI insights" ON ai_insights;
DROP POLICY IF EXISTS "Users can insert own AI insights" ON ai_insights;
DROP POLICY IF EXISTS "Users can delete own AI insights" ON ai_insights;
DROP POLICY IF EXISTS "Users can view own chat messages" ON chat_messages;
DROP POLICY IF EXISTS "Users can insert own chat messages" ON chat_messages;
DROP POLICY IF EXISTS "Users can delete own chat messages" ON chat_messages;
DROP POLICY IF EXISTS "Users can view own pregnancies" ON pregnancies;
DROP POLICY IF EXISTS "Users can insert own pregnancies" ON pregnancies;
DROP POLICY IF EXISTS "Users can update own pregnancies" ON pregnancies;
DROP POLICY IF EXISTS "Users can delete own pregnancies" ON pregnancies;
DROP POLICY IF EXISTS "Users can view own pregnancy symptoms" ON pregnancy_symptoms;
DROP POLICY IF EXISTS "Users can insert own pregnancy symptoms" ON pregnancy_symptoms;
DROP POLICY IF EXISTS "Users can update own pregnancy symptoms" ON pregnancy_symptoms;
DROP POLICY IF EXISTS "Users can delete own pregnancy symptoms" ON pregnancy_symptoms;
DROP POLICY IF EXISTS "Users can view own appointments" ON appointments;
DROP POLICY IF EXISTS "Users can insert own appointments" ON appointments;
DROP POLICY IF EXISTS "Users can update own appointments" ON appointments;
DROP POLICY IF EXISTS "Users can delete own appointments" ON appointments;
DROP POLICY IF EXISTS "Users can view own contractions" ON contractions;
DROP POLICY IF EXISTS "Users can insert own contractions" ON contractions;
DROP POLICY IF EXISTS "Users can update own contractions" ON contractions;
DROP POLICY IF EXISTS "Users can delete own contractions" ON contractions;
DROP POLICY IF EXISTS "Users can view own kick counts" ON kick_counts;
DROP POLICY IF EXISTS "Users can insert own kick counts" ON kick_counts;
DROP POLICY IF EXISTS "Users can update own kick counts" ON kick_counts;
DROP POLICY IF EXISTS "Users can delete own kick counts" ON kick_counts;
DROP POLICY IF EXISTS "Users can view own pregnancy weights" ON pregnancy_weights;
DROP POLICY IF EXISTS "Users can insert own pregnancy weights" ON pregnancy_weights;
DROP POLICY IF EXISTS "Users can update own pregnancy weights" ON pregnancy_weights;
DROP POLICY IF EXISTS "Users can delete own pregnancy weights" ON pregnancy_weights;
DROP POLICY IF EXISTS "Users can view own pregnancy insights" ON pregnancy_insights;
DROP POLICY IF EXISTS "Users can insert own pregnancy insights" ON pregnancy_insights;
DROP POLICY IF EXISTS "Users can update own pregnancy insights" ON pregnancy_insights;
DROP POLICY IF EXISTS "Users can delete own pregnancy insights" ON pregnancy_insights;
DROP POLICY IF EXISTS "Anyone can view fetal milestones" ON fetal_milestones;

-- Create all RLS policies
CREATE POLICY "Users can view own profile" ON profiles FOR SELECT USING (auth.uid() = id);
CREATE POLICY "Users can update own profile" ON profiles FOR UPDATE USING (auth.uid() = id);
CREATE POLICY "Users can insert own profile" ON profiles FOR INSERT WITH CHECK (auth.uid() = id);

CREATE POLICY "Users can view own cycles" ON cycles FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "Users can insert own cycles" ON cycles FOR INSERT WITH CHECK (auth.uid() = user_id);
CREATE POLICY "Users can update own cycles" ON cycles FOR UPDATE USING (auth.uid() = user_id);
CREATE POLICY "Users can delete own cycles" ON cycles FOR DELETE USING (auth.uid() = user_id);

CREATE POLICY "Users can view own period logs" ON period_logs FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "Users can insert own period logs" ON period_logs FOR INSERT WITH CHECK (auth.uid() = user_id);
CREATE POLICY "Users can update own period logs" ON period_logs FOR UPDATE USING (auth.uid() = user_id);
CREATE POLICY "Users can delete own period logs" ON period_logs FOR DELETE USING (auth.uid() = user_id);

CREATE POLICY "Users can view own moods" ON moods FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "Users can insert own moods" ON moods FOR INSERT WITH CHECK (auth.uid() = user_id);
CREATE POLICY "Users can delete own moods" ON moods FOR DELETE USING (auth.uid() = user_id);

CREATE POLICY "Users can view own symptoms" ON symptoms FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "Users can insert own symptoms" ON symptoms FOR INSERT WITH CHECK (auth.uid() = user_id);
CREATE POLICY "Users can delete own symptoms" ON symptoms FOR DELETE USING (auth.uid() = user_id);

CREATE POLICY "Users can view own AI insights" ON ai_insights FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "Users can insert own AI insights" ON ai_insights FOR INSERT WITH CHECK (auth.uid() = user_id);
CREATE POLICY "Users can delete own AI insights" ON ai_insights FOR DELETE USING (auth.uid() = user_id);

CREATE POLICY "Users can view own chat messages" ON chat_messages FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "Users can insert own chat messages" ON chat_messages FOR INSERT WITH CHECK (auth.uid() = user_id);
CREATE POLICY "Users can delete own chat messages" ON chat_messages FOR DELETE USING (auth.uid() = user_id);

CREATE POLICY "Users can view own pregnancies" ON pregnancies FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "Users can insert own pregnancies" ON pregnancies FOR INSERT WITH CHECK (auth.uid() = user_id);
CREATE POLICY "Users can update own pregnancies" ON pregnancies FOR UPDATE USING (auth.uid() = user_id);
CREATE POLICY "Users can delete own pregnancies" ON pregnancies FOR DELETE USING (auth.uid() = user_id);

CREATE POLICY "Users can view own pregnancy symptoms" ON pregnancy_symptoms FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "Users can insert own pregnancy symptoms" ON pregnancy_symptoms FOR INSERT WITH CHECK (auth.uid() = user_id);
CREATE POLICY "Users can update own pregnancy symptoms" ON pregnancy_symptoms FOR UPDATE USING (auth.uid() = user_id);
CREATE POLICY "Users can delete own pregnancy symptoms" ON pregnancy_symptoms FOR DELETE USING (auth.uid() = user_id);

CREATE POLICY "Users can view own appointments" ON appointments FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "Users can insert own appointments" ON appointments FOR INSERT WITH CHECK (auth.uid() = user_id);
CREATE POLICY "Users can update own appointments" ON appointments FOR UPDATE USING (auth.uid() = user_id);
CREATE POLICY "Users can delete own appointments" ON appointments FOR DELETE USING (auth.uid() = user_id);

CREATE POLICY "Users can view own contractions" ON contractions FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "Users can insert own contractions" ON contractions FOR INSERT WITH CHECK (auth.uid() = user_id);
CREATE POLICY "Users can update own contractions" ON contractions FOR UPDATE USING (auth.uid() = user_id);
CREATE POLICY "Users can delete own contractions" ON contractions FOR DELETE USING (auth.uid() = user_id);

CREATE POLICY "Users can view own kick counts" ON kick_counts FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "Users can insert own kick counts" ON kick_counts FOR INSERT WITH CHECK (auth.uid() = user_id);
CREATE POLICY "Users can update own kick counts" ON kick_counts FOR UPDATE USING (auth.uid() = user_id);
CREATE POLICY "Users can delete own kick counts" ON kick_counts FOR DELETE USING (auth.uid() = user_id);

CREATE POLICY "Users can view own pregnancy weights" ON pregnancy_weights FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "Users can insert own pregnancy weights" ON pregnancy_weights FOR INSERT WITH CHECK (auth.uid() = user_id);
CREATE POLICY "Users can update own pregnancy weights" ON pregnancy_weights FOR UPDATE USING (auth.uid() = user_id);
CREATE POLICY "Users can delete own pregnancy weights" ON pregnancy_weights FOR DELETE USING (auth.uid() = user_id);

CREATE POLICY "Users can view own pregnancy insights" ON pregnancy_insights FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "Users can insert own pregnancy insights" ON pregnancy_insights FOR INSERT WITH CHECK (auth.uid() = user_id);
CREATE POLICY "Users can update own pregnancy insights" ON pregnancy_insights FOR UPDATE USING (auth.uid() = user_id);
CREATE POLICY "Users can delete own pregnancy insights" ON pregnancy_insights FOR DELETE USING (auth.uid() = user_id);

CREATE POLICY "Anyone can view fetal milestones" ON fetal_milestones FOR SELECT USING (true);

-- ============================================
-- PART 6: FUNCTIONS & TRIGGERS
-- ============================================

CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

DROP TRIGGER IF EXISTS update_profiles_updated_at ON profiles;
DROP TRIGGER IF EXISTS update_cycles_updated_at ON cycles;
DROP TRIGGER IF EXISTS update_period_logs_updated_at ON period_logs;
DROP TRIGGER IF EXISTS update_pregnancies_updated_at ON pregnancies;
DROP TRIGGER IF EXISTS update_appointments_updated_at ON appointments;

CREATE TRIGGER update_profiles_updated_at BEFORE UPDATE ON profiles FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_cycles_updated_at BEFORE UPDATE ON cycles FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_period_logs_updated_at BEFORE UPDATE ON period_logs FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_pregnancies_updated_at BEFORE UPDATE ON pregnancies FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_appointments_updated_at BEFORE UPDATE ON appointments FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- Auto-create profile on user signup
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
  INSERT INTO public.profiles (id, email, full_name)
  VALUES (NEW.id, NEW.email, NEW.raw_user_meta_data->>'full_name')
  ON CONFLICT (id) DO NOTHING;
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW
  EXECUTE FUNCTION public.handle_new_user();
