import { createClient } from "@/lib/supabase/server";
import { redirect } from "next/navigation";
import HealthCalendar from "@/components/calendar/health-calendar";

export default async function CalendarPage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/auth/login");
  }

  // Get data for the last 90 days
  const ninetyDaysAgo = new Date();
  ninetyDaysAgo.setDate(ninetyDaysAgo.getDate() - 90);
  const startDate = ninetyDaysAgo.toISOString().split("T")[0];

  // Fetch all relevant data in parallel
  const [
    { data: cycles },
    { data: periodLogs },
    { data: moods },
    { data: symptoms },
    { data: pregnancy },
    { data: appointments },
    { data: kickCounts },
  ] = await Promise.all([
    supabase
      .from("cycles")
      .select("*")
      .eq("user_id", user.id)
      .order("start_date", { ascending: false }),
    supabase
      .from("period_logs")
      .select("*")
      .eq("user_id", user.id)
      .gte("log_date", startDate)
      .order("log_date", { ascending: true }),
    supabase
      .from("moods")
      .select("*")
      .eq("user_id", user.id)
      .gte("log_date", startDate)
      .order("log_date", { ascending: true }),
    supabase
      .from("symptoms")
      .select("*")
      .eq("user_id", user.id)
      .gte("log_date", startDate)
      .order("log_date", { ascending: true }),
    supabase
      .from("pregnancies")
      .select("*")
      .eq("user_id", user.id)
      .eq("status", "active")
      .limit(1)
      .single(),
    supabase
      .from("appointments")
      .select("*")
      .eq("user_id", user.id)
      .order("appointment_date", { ascending: true }),
    supabase
      .from("kick_counts")
      .select("*")
      .eq("user_id", user.id)
      .gte("date", startDate)
      .order("date", { ascending: true }),
  ]);

  return (
    <div className="space-y-8">
      <div className="bg-gradient-to-r from-pink-50 to-purple-100 rounded-2xl p-8 border border-pink-200">
        <h1 className="text-4xl font-bold mb-2 text-gray-900">Calendar</h1>
        <p className="text-lg text-gray-600">
          View all your health data at a glance
        </p>
      </div>

      <HealthCalendar
        cycles={cycles || []}
        periodLogs={periodLogs || []}
        moods={moods || []}
        symptoms={symptoms || []}
        pregnancy={pregnancy}
        appointments={appointments || []}
        kickCounts={kickCounts || []}
      />
    </div>
  );
}
