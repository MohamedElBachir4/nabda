-- Pregnancy Monitoring Schema
-- Migration: 002_pregnancy_schema.sql

-- Enable UUID extension if not already enabled
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Pregnancies table
CREATE TABLE IF NOT EXISTS pregnancies (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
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

-- Pregnancy symptoms tracking
CREATE TABLE IF NOT EXISTS pregnancy_symptoms (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  pregnancy_id UUID REFERENCES pregnancies(id) ON DELETE CASCADE NOT NULL,
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
  date DATE NOT NULL DEFAULT CURRENT_DATE,
  symptoms JSONB, -- {nausea: true, fatigue: true, back_pain: false, etc.}
  severity INTEGER CHECK (severity BETWEEN 1 AND 5),
  notes TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Appointments tracking
CREATE TABLE IF NOT EXISTS appointments (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  pregnancy_id UUID REFERENCES pregnancies(id) ON DELETE CASCADE NOT NULL,
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
  appointment_date TIMESTAMPTZ NOT NULL,
  appointment_type TEXT, -- ultrasound, checkup, blood_test, etc.
  doctor_name TEXT,
  location TEXT,
  notes TEXT,
  completed BOOLEAN DEFAULT FALSE,
  reminder_sent BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Contractions tracking
CREATE TABLE IF NOT EXISTS contractions (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  pregnancy_id UUID REFERENCES pregnancies(id) ON DELETE CASCADE NOT NULL,
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
  start_time TIMESTAMPTZ NOT NULL,
  end_time TIMESTAMPTZ,
  duration_seconds INTEGER,
  intensity INTEGER CHECK (intensity BETWEEN 1 AND 10),
  notes TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Kick counts tracking
CREATE TABLE IF NOT EXISTS kick_counts (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  pregnancy_id UUID REFERENCES pregnancies(id) ON DELETE CASCADE NOT NULL,
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
  date DATE NOT NULL DEFAULT CURRENT_DATE,
  count INTEGER NOT NULL DEFAULT 0,
  time_to_ten_kicks INTEGER, -- minutes to reach 10 kicks
  start_time TIMESTAMPTZ,
  end_time TIMESTAMPTZ,
  notes TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Pregnancy weight tracking
CREATE TABLE IF NOT EXISTS pregnancy_weights (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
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
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  pregnancy_id UUID REFERENCES pregnancies(id) ON DELETE CASCADE NOT NULL,
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
  week INTEGER,
  insight_type TEXT CHECK (insight_type IN ('development', 'nutrition', 'exercise', 'warning', 'general')),
  content TEXT NOT NULL,
  priority TEXT DEFAULT 'normal' CHECK (priority IN ('low', 'normal', 'high', 'urgent')),
  read BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Fetal development milestones (reference data)
CREATE TABLE IF NOT EXISTS fetal_milestones (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  week INTEGER NOT NULL UNIQUE,
  size_comparison TEXT, -- "Size of a poppy seed", "Size of a lemon", etc.
  length_cm DECIMAL(5, 2),
  weight_grams DECIMAL(7, 2),
  development_highlights TEXT[], -- Array of development points
  mother_changes TEXT[], -- Array of changes mother might experience
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Indexes for performance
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

-- Row Level Security (RLS) Policies
ALTER TABLE pregnancies ENABLE ROW LEVEL SECURITY;
ALTER TABLE pregnancy_symptoms ENABLE ROW LEVEL SECURITY;
ALTER TABLE appointments ENABLE ROW LEVEL SECURITY;
ALTER TABLE contractions ENABLE ROW LEVEL SECURITY;
ALTER TABLE kick_counts ENABLE ROW LEVEL SECURITY;
ALTER TABLE pregnancy_weights ENABLE ROW LEVEL SECURITY;
ALTER TABLE pregnancy_insights ENABLE ROW LEVEL SECURITY;

-- Pregnancies policies
CREATE POLICY "Users can view own pregnancies" ON pregnancies
  FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own pregnancies" ON pregnancies
  FOR INSERT WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own pregnancies" ON pregnancies
  FOR UPDATE USING (auth.uid() = user_id);

CREATE POLICY "Users can delete own pregnancies" ON pregnancies
  FOR DELETE USING (auth.uid() = user_id);

-- Pregnancy symptoms policies
CREATE POLICY "Users can view own pregnancy symptoms" ON pregnancy_symptoms
  FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own pregnancy symptoms" ON pregnancy_symptoms
  FOR INSERT WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own pregnancy symptoms" ON pregnancy_symptoms
  FOR UPDATE USING (auth.uid() = user_id);

CREATE POLICY "Users can delete own pregnancy symptoms" ON pregnancy_symptoms
  FOR DELETE USING (auth.uid() = user_id);

-- Appointments policies
CREATE POLICY "Users can view own appointments" ON appointments
  FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own appointments" ON appointments
  FOR INSERT WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own appointments" ON appointments
  FOR UPDATE USING (auth.uid() = user_id);

CREATE POLICY "Users can delete own appointments" ON appointments
  FOR DELETE USING (auth.uid() = user_id);

-- Contractions policies
CREATE POLICY "Users can view own contractions" ON contractions
  FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own contractions" ON contractions
  FOR INSERT WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own contractions" ON contractions
  FOR UPDATE USING (auth.uid() = user_id);

CREATE POLICY "Users can delete own contractions" ON contractions
  FOR DELETE USING (auth.uid() = user_id);

-- Kick counts policies
CREATE POLICY "Users can view own kick counts" ON kick_counts
  FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own kick counts" ON kick_counts
  FOR INSERT WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own kick counts" ON kick_counts
  FOR UPDATE USING (auth.uid() = user_id);

CREATE POLICY "Users can delete own kick counts" ON kick_counts
  FOR DELETE USING (auth.uid() = user_id);

-- Pregnancy weights policies
CREATE POLICY "Users can view own pregnancy weights" ON pregnancy_weights
  FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own pregnancy weights" ON pregnancy_weights
  FOR INSERT WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own pregnancy weights" ON pregnancy_weights
  FOR UPDATE USING (auth.uid() = user_id);

CREATE POLICY "Users can delete own pregnancy weights" ON pregnancy_weights
  FOR DELETE USING (auth.uid() = user_id);

-- Pregnancy insights policies
CREATE POLICY "Users can view own pregnancy insights" ON pregnancy_insights
  FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own pregnancy insights" ON pregnancy_insights
  FOR INSERT WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own pregnancy insights" ON pregnancy_insights
  FOR UPDATE USING (auth.uid() = user_id);

CREATE POLICY "Users can delete own pregnancy insights" ON pregnancy_insights
  FOR DELETE USING (auth.uid() = user_id);

-- Fetal milestones is public read-only reference data
ALTER TABLE fetal_milestones ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can view fetal milestones" ON fetal_milestones
  FOR SELECT USING (true);

-- Triggers for updated_at
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER update_pregnancies_updated_at
  BEFORE UPDATE ON pregnancies
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_appointments_updated_at
  BEFORE UPDATE ON appointments
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();
