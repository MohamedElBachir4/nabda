import { supabase } from "./lib/supabase";

export async function runDiagnostics() {
  console.log("🔍 Starting Nabda Diagnostics...");
  
  const url = process.env.EXPO_PUBLIC_SUPABASE_URL;
  const key = process.env.EXPO_PUBLIC_SUPABASE_KEY || process.env.EXPO_PUBLIC_SUPABASE_ANON_KEY;
  
  console.log("📍 Supabase URL:", url ? "SET √" : "MISSING X");
  console.log("🔑 Supabase Key:", key ? "SET √" : "MISSING X");
  console.log("🌐 Origin:", typeof window !== "undefined" ? window.location.origin : "N/A");

  try {
    const { data, error } = await supabase.from("profiles").select("count").limit(1);
    if (error) {
      console.error("❌ Database Connection Failed:", error.message);
      console.error("Error Code:", error.code);
    } else {
      console.log("✅ Database Connection Successful! Profiles found:", data);
    }
  } catch (e: any) {
    console.error("❌ Unexpected Error:", e.message);
  }
}
