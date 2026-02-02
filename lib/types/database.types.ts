// Database Types (Auto-generated from Supabase)

export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[];

export interface Database {
  public: {
    Tables: {
      profiles: {
        Row: {
          id: string;
          email: string | null;
          full_name: string | null;
          average_cycle_length: number;
          average_period_length: number;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id: string;
          email?: string | null;
          full_name?: string | null;
          average_cycle_length?: number;
          average_period_length?: number;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          email?: string | null;
          full_name?: string | null;
          average_cycle_length?: number;
          average_period_length?: number;
          created_at?: string;
          updated_at?: string;
        };
      };
      cycles: {
        Row: {
          id: string;
          user_id: string;
          start_date: string;
          end_date: string | null;
          cycle_length: number | null;
          notes: string | null;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          user_id: string;
          start_date: string;
          end_date?: string | null;
          cycle_length?: number | null;
          notes?: string | null;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          user_id?: string;
          start_date?: string;
          end_date?: string | null;
          cycle_length?: number | null;
          notes?: string | null;
          created_at?: string;
          updated_at?: string;
        };
      };
      period_logs: {
        Row: {
          id: string;
          user_id: string;
          cycle_id: string | null;
          log_date: string;
          flow_intensity: "spotting" | "light" | "medium" | "heavy" | null;
          notes: string | null;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          user_id: string;
          cycle_id?: string | null;
          log_date: string;
          flow_intensity?: "spotting" | "light" | "medium" | "heavy" | null;
          notes?: string | null;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          user_id?: string;
          cycle_id?: string | null;
          log_date?: string;
          flow_intensity?: "spotting" | "light" | "medium" | "heavy" | null;
          notes?: string | null;
          created_at?: string;
          updated_at?: string;
        };
      };
      moods: {
        Row: {
          id: string;
          user_id: string;
          log_date: string;
          mood:
            | "happy"
            | "sad"
            | "anxious"
            | "irritable"
            | "energetic"
            | "tired"
            | "calm"
            | "stressed";
          intensity: number;
          notes: string | null;
          created_at: string;
        };
        Insert: {
          id?: string;
          user_id: string;
          log_date: string;
          mood:
            | "happy"
            | "sad"
            | "anxious"
            | "irritable"
            | "energetic"
            | "tired"
            | "calm"
            | "stressed";
          intensity: number;
          notes?: string | null;
          created_at?: string;
        };
        Update: {
          id?: string;
          user_id?: string;
          log_date?: string;
          mood?:
            | "happy"
            | "sad"
            | "anxious"
            | "irritable"
            | "energetic"
            | "tired"
            | "calm"
            | "stressed";
          intensity?: number;
          notes?: string | null;
          created_at?: string;
        };
      };
      symptoms: {
        Row: {
          id: string;
          user_id: string;
          log_date: string;
          symptom:
            | "cramps"
            | "headache"
            | "bloating"
            | "acne"
            | "breast_tenderness"
            | "fatigue"
            | "nausea"
            | "back_pain"
            | "food_cravings"
            | "insomnia"
            | "dizziness"
            | "hot_flashes";
          severity: number;
          notes: string | null;
          created_at: string;
        };
        Insert: {
          id?: string;
          user_id: string;
          log_date: string;
          symptom:
            | "cramps"
            | "headache"
            | "bloating"
            | "acne"
            | "breast_tenderness"
            | "fatigue"
            | "nausea"
            | "back_pain"
            | "food_cravings"
            | "insomnia"
            | "dizziness"
            | "hot_flashes";
          severity: number;
          notes?: string | null;
          created_at?: string;
        };
        Update: {
          id?: string;
          user_id?: string;
          log_date?: string;
          symptom?:
            | "cramps"
            | "headache"
            | "bloating"
            | "acne"
            | "breast_tenderness"
            | "fatigue"
            | "nausea"
            | "back_pain"
            | "food_cravings"
            | "insomnia"
            | "dizziness"
            | "hot_flashes";
          severity?: number;
          notes?: string | null;
          created_at?: string;
        };
      };
      ai_insights: {
        Row: {
          id: string;
          user_id: string;
          insight_type: string;
          content: string;
          metadata: Json | null;
          created_at: string;
          expires_at: string | null;
        };
        Insert: {
          id?: string;
          user_id: string;
          insight_type: string;
          content: string;
          metadata?: Json | null;
          created_at?: string;
          expires_at?: string | null;
        };
        Update: {
          id?: string;
          user_id?: string;
          insight_type?: string;
          content?: string;
          metadata?: Json | null;
          created_at?: string;
          expires_at?: string | null;
        };
      };
      chat_messages: {
        Row: {
          id: string;
          user_id: string;
          role: string;
          content: string;
          metadata: Json | null;
          created_at: string;
        };
        Insert: {
          id?: string;
          user_id: string;
          role: string;
          content: string;
          metadata?: Json | null;
          created_at?: string;
        };
        Update: {
          id?: string;
          user_id?: string;
          role?: string;
          content?: string;
          metadata?: Json | null;
          created_at?: string;
        };
      };
    };
  };
}
