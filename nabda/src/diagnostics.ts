import { supabase } from "./lib/supabase";

export async function runDiagnostics() {
  console.log("🔍 Starting Nabda Diagnostics...");
  
  const url = process.env.EXPO_PUBLIC_SUPABASE_URL;
  const key = process.env.EXPO_PUBLIC_SUPABASE_KEY || process.env.EXPO_PUBLIC_SUPABASE_ANON_KEY;
  
  console.log("📍 Supabase URL:", url ? "SET √" : "MISSING X");
  console.log("🔑 Supabase Key:", key ? "SET √" : "MISSING X");
  console.log("🌐 Origin:", typeof window !== "undefined" ? window.location.origin : "N/A");

  try {
    const { data, error } = await supabase.from("user_profiles").select("count").limit(1);
    if (error) {
      console.error("❌ Database Connection Failed:", error.message);
    } else {
      console.log("✅ Database Baseline OK! Profiles checked.");
    }

    // RAW FETCH TEST (To see why 404/406 happens)
    const rawResponse = await fetch(`${url}/rest/v1/user_profiles?select=id&limit=1`, {
      headers: {
        "apikey": key || "",
        "Authorization": `Bearer ${key}`,
        "Accept": "application/json"
      }
    });
    console.log("🌐 Raw API Status:", rawResponse.status);
    if (rawResponse.status === 406) {
      console.warn("⚠️ 406 CONFIRMED: Supabase API cache is out of sync.");
    }
  } catch (e: any) {
    console.error("❌ Unexpected Error:", e.message);
  }
}
