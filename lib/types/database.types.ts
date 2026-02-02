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
      pregnancies: {
        Row: {
          id: string;
          user_id: string;
          due_date: string;
          conception_date: string | null;
          current_week: number | null;
          current_trimester: number | null;
          status: "active" | "completed" | "loss";
          notes: string | null;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          user_id: string;
          due_date: string;
          conception_date?: string | null;
          current_week?: number | null;
          current_trimester?: number | null;
          status?: "active" | "completed" | "loss";
          notes?: string | null;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          user_id?: string;
          due_date?: string;
          conception_date?: string | null;
          current_week?: number | null;
          current_trimester?: number | null;
          status?: "active" | "completed" | "loss";
          notes?: string | null;
          created_at?: string;
          updated_at?: string;
        };
      };
      appointments: {
        Row: {
          id: string;
          pregnancy_id: string;
          user_id: string;
          appointment_date: string;
          appointment_type: string | null;
          doctor_name: string | null;
          location: string | null;
          notes: string | null;
          completed: boolean;
          reminder_sent: boolean;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          pregnancy_id: string;
          user_id: string;
          appointment_date: string;
          appointment_type?: string | null;
          doctor_name?: string | null;
          location?: string | null;
          notes?: string | null;
          completed?: boolean;
          reminder_sent?: boolean;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          pregnancy_id?: string;
          user_id?: string;
          appointment_date?: string;
          appointment_type?: string | null;
          doctor_name?: string | null;
          location?: string | null;
          notes?: string | null;
          completed?: boolean;
          reminder_sent?: boolean;
          created_at?: string;
          updated_at?: string;
        };
      };
      contractions: {
        Row: {
          id: string;
          pregnancy_id: string;
          user_id: string;
          start_time: string;
          end_time: string | null;
          duration_seconds: number | null;
          intensity: number | null;
          notes: string | null;
          created_at: string;
        };
        Insert: {
          id?: string;
          pregnancy_id: string;
          user_id: string;
          start_time: string;
          end_time?: string | null;
          duration_seconds?: number | null;
          intensity?: number | null;
          notes?: string | null;
          created_at?: string;
        };
        Update: {
          id?: string;
          pregnancy_id?: string;
          user_id?: string;
          start_time?: string;
          end_time?: string | null;
          duration_seconds?: number | null;
          intensity?: number | null;
          notes?: string | null;
          created_at?: string;
        };
      };
      kick_counts: {
        Row: {
          id: string;
          pregnancy_id: string;
          user_id: string;
          date: string;
          count: number;
          time_to_ten_kicks: number | null;
          start_time: string | null;
          end_time: string | null;
          notes: string | null;
          created_at: string;
        };
        Insert: {
          id?: string;
          pregnancy_id: string;
          user_id: string;
          date?: string;
          count?: number;
          time_to_ten_kicks?: number | null;
          start_time?: string | null;
          end_time?: string | null;
          notes?: string | null;
          created_at?: string;
        };
        Update: {
          id?: string;
          pregnancy_id?: string;
          user_id?: string;
          date?: string;
          count?: number;
          time_to_ten_kicks?: number | null;
          start_time?: string | null;
          end_time?: string | null;
          notes?: string | null;
          created_at?: string;
        };
      };
      pregnancy_weights: {
        Row: {
          id: string;
          pregnancy_id: string;
          user_id: string;
          date: string;
          weight_kg: number;
          week: number | null;
          notes: string | null;
          created_at: string;
        };
        Insert: {
          id?: string;
          pregnancy_id: string;
          user_id: string;
          date?: string;
          weight_kg: number;
          week?: number | null;
          notes?: string | null;
          created_at?: string;
        };
        Update: {
          id?: string;
          pregnancy_id?: string;
          user_id?: string;
          date?: string;
          weight_kg?: number;
          week?: number | null;
          notes?: string | null;
          created_at?: string;
        };
      };
    };
  };
}

// Fetal milestones data (static reference)
export const FETAL_MILESTONES: Record<
  number,
  {
    week: number;
    size: string;
    length: string;
    weight: string;
    highlights: string[];
    motherChanges: string[];
  }
> = {
  4: {
    week: 4,
    size: "Poppy seed",
    length: "0.1 cm",
    weight: "<1 g",
    highlights: [
      "Embryo implants in uterus",
      "Placenta begins forming",
      "Neural tube developing",
    ],
    motherChanges: [
      "Missed period",
      "Possible implantation bleeding",
      "Breast tenderness",
    ],
  },
  5: {
    week: 5,
    size: "Sesame seed",
    length: "0.2 cm",
    weight: "<1 g",
    highlights: [
      "Heart begins to beat",
      "Brain and spinal cord forming",
      "Arm and leg buds appear",
    ],
    motherChanges: ["Morning sickness may start", "Fatigue", "Frequent urination"],
  },
  6: {
    week: 6,
    size: "Lentil",
    length: "0.6 cm",
    weight: "<1 g",
    highlights: [
      "Facial features starting",
      "Eyes and ears forming",
      "Heart beating regularly",
    ],
    motherChanges: ["Increased nausea", "Food aversions", "Mood swings"],
  },
  7: {
    week: 7,
    size: "Blueberry",
    length: "1.3 cm",
    weight: "<1 g",
    highlights: [
      "Hands and feet forming",
      "Brain growing rapidly",
      "Digestive system developing",
    ],
    motherChanges: ["Morning sickness peaks", "Breast changes", "Constipation"],
  },
  8: {
    week: 8,
    size: "Raspberry",
    length: "1.6 cm",
    weight: "1 g",
    highlights: [
      "All major organs forming",
      "Fingers and toes developing",
      "Baby can move",
    ],
    motherChanges: [
      "Heightened sense of smell",
      "Bloating",
      "Uterus growing",
    ],
  },
  9: {
    week: 9,
    size: "Cherry",
    length: "2.3 cm",
    weight: "2 g",
    highlights: [
      "Embryo becomes fetus",
      "Muscles developing",
      "External genitalia forming",
    ],
    motherChanges: ["Waistline thickening", "Increased blood volume", "Vivid dreams"],
  },
  10: {
    week: 10,
    size: "Strawberry",
    length: "3.1 cm",
    weight: "4 g",
    highlights: [
      "Vital organs fully formed",
      "Bones hardening",
      "Fingernails developing",
    ],
    motherChanges: ["Veins more visible", "Round ligament pain", "Increased appetite"],
  },
  11: {
    week: 11,
    size: "Lime",
    length: "4.1 cm",
    weight: "7 g",
    highlights: [
      "Baby can swallow",
      "Tooth buds forming",
      "Skin still transparent",
    ],
    motherChanges: ["Nausea improving", "Hair and nail growth", "Leg cramps"],
  },
  12: {
    week: 12,
    size: "Plum",
    length: "5.4 cm",
    weight: "14 g",
    highlights: [
      "Reflexes developing",
      "Intestines in abdomen",
      "Vocal cords forming",
    ],
    motherChanges: [
      "End of first trimester",
      "Energy returning",
      "Baby bump showing",
    ],
  },
  13: {
    week: 13,
    size: "Peach",
    length: "7.4 cm",
    weight: "23 g",
    highlights: [
      "Fingerprints forming",
      "Veins visible through skin",
      "Can make facial expressions",
    ],
    motherChanges: [
      "Second trimester begins",
      "Less nausea",
      "Increased energy",
    ],
  },
  14: {
    week: 14,
    size: "Lemon",
    length: "8.7 cm",
    weight: "43 g",
    highlights: [
      "Baby can squint and frown",
      "Kidneys producing urine",
      "Sucking reflex developing",
    ],
    motherChanges: ["Appetite increasing", "Skin changes", "Less frequent urination"],
  },
  15: {
    week: 15,
    size: "Apple",
    length: "10.1 cm",
    weight: "70 g",
    highlights: [
      "Can sense light",
      "Legs longer than arms",
      "Moving amniotic fluid",
    ],
    motherChanges: ["Weight gain", "Nasal congestion", "Increased blood flow"],
  },
  16: {
    week: 16,
    size: "Avocado",
    length: "11.6 cm",
    weight: "100 g",
    highlights: [
      "Can hear sounds",
      "Eyes moving",
      "Circulatory system working",
    ],
    motherChanges: [
      "May feel first movements",
      "Glowing skin",
      "Stronger nails",
    ],
  },
  17: {
    week: 17,
    size: "Pear",
    length: "13 cm",
    weight: "140 g",
    highlights: [
      "Fat accumulating",
      "Sweat glands developing",
      "Skeleton hardening",
    ],
    motherChanges: ["Center of gravity shifting", "Stretch marks may appear", "Vivid dreams"],
  },
  18: {
    week: 18,
    size: "Bell pepper",
    length: "14.2 cm",
    weight: "190 g",
    highlights: [
      "Can yawn and hiccup",
      "Nervous system maturing",
      "Gender may be visible on ultrasound",
    ],
    motherChanges: [
      "Feeling movement (quickening)",
      "Back pain",
      "Dizziness",
    ],
  },
  19: {
    week: 19,
    size: "Mango",
    length: "15.3 cm",
    weight: "240 g",
    highlights: [
      "Vernix coating forming",
      "Brain designating senses",
      "Arms and legs proportional",
    ],
    motherChanges: ["Skin darkening", "Hip pain", "Round ligament pain"],
  },
  20: {
    week: 20,
    size: "Banana",
    length: "25.6 cm",
    weight: "300 g",
    highlights: [
      "Halfway point",
      "Producing meconium",
      "Regular sleep cycles",
    ],
    motherChanges: [
      "Anatomy scan time",
      "Belly button changes",
      "Shortness of breath",
    ],
  },
  21: {
    week: 21,
    size: "Carrot",
    length: "26.7 cm",
    weight: "360 g",
    highlights: [
      "Eyebrows visible",
      "Taste buds working",
      "Coordinated movements",
    ],
    motherChanges: ["Braxton Hicks may start", "Varicose veins", "Swelling in feet"],
  },
  22: {
    week: 22,
    size: "Papaya",
    length: "27.8 cm",
    weight: "430 g",
    highlights: [
      "Eyes formed but iris lacks color",
      "Grip strengthening",
      "Lungs developing",
    ],
    motherChanges: ["Increased appetite", "Hemorrhoids", "Leg cramps at night"],
  },
  23: {
    week: 23,
    size: "Grapefruit",
    length: "28.9 cm",
    weight: "500 g",
    highlights: [
      "Hearing fully developed",
      "Rapid brain growth",
      "Skin wrinkled",
    ],
    motherChanges: ["Swollen ankles", "Linea nigra darkening", "Heartburn"],
  },
  24: {
    week: 24,
    size: "Cantaloupe",
    length: "30 cm",
    weight: "600 g",
    highlights: [
      "Viability milestone",
      "Lungs producing surfactant",
      "Responding to sounds",
    ],
    motherChanges: [
      "Glucose screening",
      "Itchy belly",
      "Carpal tunnel symptoms",
    ],
  },
  25: {
    week: 25,
    size: "Cauliflower",
    length: "34.6 cm",
    weight: "660 g",
    highlights: [
      "Nostrils opening",
      "Spine strengthening",
      "Skin becoming opaque",
    ],
    motherChanges: ["Frequent bathroom trips", "Trouble sleeping", "Snoring"],
  },
  26: {
    week: 26,
    size: "Lettuce",
    length: "35.6 cm",
    weight: "760 g",
    highlights: [
      "Eyes opening",
      "Immune system developing",
      "Brain wave patterns",
    ],
    motherChanges: ["Blood pressure monitoring", "Pelvic pain", "Difficulty bending"],
  },
  27: {
    week: 27,
    size: "Cabbage",
    length: "36.6 cm",
    weight: "875 g",
    highlights: [
      "Sleep and wake cycles",
      "Can recognize voices",
      "Lungs continue developing",
    ],
    motherChanges: [
      "Third trimester begins",
      "Restless leg syndrome",
      "Increased movement felt",
    ],
  },
  28: {
    week: 28,
    size: "Eggplant",
    length: "37.6 cm",
    weight: "1 kg",
    highlights: [
      "Can blink eyes",
      "REM sleep beginning",
      "More fat accumulating",
    ],
    motherChanges: [
      "Kick counts important",
      "Shortness of breath",
      "Frequent Braxton Hicks",
    ],
  },
  29: {
    week: 29,
    size: "Butternut squash",
    length: "38.6 cm",
    weight: "1.15 kg",
    highlights: [
      "Brain controlling breathing",
      "Muscles and lungs maturing",
      "Head growing",
    ],
    motherChanges: ["Fatigue returning", "Constipation", "Hemorrhoids"],
  },
  30: {
    week: 30,
    size: "Cabbage",
    length: "39.9 cm",
    weight: "1.3 kg",
    highlights: [
      "Can control body temperature",
      "Bone marrow making red blood cells",
      "Lanugo disappearing",
    ],
    motherChanges: ["Mood swings", "Heartburn intensifying", "Difficulty sleeping"],
  },
  31: {
    week: 31,
    size: "Coconut",
    length: "41.1 cm",
    weight: "1.5 kg",
    highlights: [
      "All five senses working",
      "Processing information",
      "Rapid weight gain",
    ],
    motherChanges: [
      "Frequent urination",
      "Leaky breasts",
      "Braxton Hicks increase",
    ],
  },
  32: {
    week: 32,
    size: "Squash",
    length: "42.4 cm",
    weight: "1.7 kg",
    highlights: [
      "Toenails visible",
      "Hair growing",
      "Practicing breathing",
    ],
    motherChanges: ["Shortness of breath peaks", "Darker nipples", "Nesting instinct"],
  },
  33: {
    week: 33,
    size: "Pineapple",
    length: "43.7 cm",
    weight: "1.9 kg",
    highlights: [
      "Bones hardening",
      "Skull still soft",
      "Antibodies transferring",
    ],
    motherChanges: ["Overheating", "Clumsiness", "Insomnia"],
  },
  34: {
    week: 34,
    size: "Cantaloupe",
    length: "45 cm",
    weight: "2.1 kg",
    highlights: [
      "Lungs well developed",
      "Central nervous system maturing",
      "Recognizing songs",
    ],
    motherChanges: ["Fatigue", "Blurred vision", "Swelling increasing"],
  },
  35: {
    week: 35,
    size: "Honeydew melon",
    length: "46.2 cm",
    weight: "2.4 kg",
    highlights: [
      "Less room to move",
      "Kidneys fully developed",
      "Liver processing",
    ],
    motherChanges: [
      "Frequent bathroom trips",
      "Heartburn",
      "Difficulty breathing",
    ],
  },
  36: {
    week: 36,
    size: "Romaine lettuce",
    length: "47.4 cm",
    weight: "2.6 kg",
    highlights: [
      "Dropping into pelvis",
      "Less amniotic fluid",
      "Gaining weight rapidly",
    ],
    motherChanges: [
      "Easier breathing if baby drops",
      "Pelvic pressure",
      "Cervix may dilate",
    ],
  },
  37: {
    week: 37,
    size: "Swiss chard",
    length: "48.6 cm",
    weight: "2.9 kg",
    highlights: [
      "Considered early term",
      "Practicing inhaling",
      "Grasping firmly",
    ],
    motherChanges: [
      "Mucus plug may release",
      "Nesting instinct strong",
      "Braxton Hicks frequent",
    ],
  },
  38: {
    week: 38,
    size: "Leek",
    length: "49.8 cm",
    weight: "3 kg",
    highlights: [
      "Brain and lungs mature",
      "Fat layer complete",
      "Ready for birth",
    ],
    motherChanges: [
      "Cervix softening",
      "Increased discharge",
      "Trouble sleeping",
    ],
  },
  39: {
    week: 39,
    size: "Watermelon",
    length: "50.7 cm",
    weight: "3.3 kg",
    highlights: [
      "Full term",
      "Lungs ready",
      "Adding body fat",
    ],
    motherChanges: [
      "Lightening/baby drops",
      "Bloody show possible",
      "Contractions may start",
    ],
  },
  40: {
    week: 40,
    size: "Small pumpkin",
    length: "51.2 cm",
    weight: "3.5 kg",
    highlights: [
      "Due date week",
      "Fully developed",
      "Ready to meet you",
    ],
    motherChanges: [
      "Water may break",
      "Regular contractions",
      "Time to deliver",
    ],
  },
}
