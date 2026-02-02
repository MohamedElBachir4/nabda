import { createClient } from "@/lib/supabase/server";
import { redirect } from "next/navigation";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import CycleChart from "@/components/analytics/cycle-chart";
import MoodChart from "@/components/analytics/mood-chart";
import SymptomChart from "@/components/analytics/symptom-chart";

export default async function AnalyticsPage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/auth/login");
  }

  // Fetch all cycles
  const { data: cycles } = await supabase
    .from("cycles")
    .select("*")
    .eq("user_id", user.id)
    .order("start_date", { ascending: true });

  // Fetch all moods (last 30 days)
  const thirtyDaysAgo = new Date();
  thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);

  const { data: moods } = await supabase
    .from("moods")
    .select("*")
    .eq("user_id", user.id)
    .gte("log_date", thirtyDaysAgo.toISOString().split("T")[0])
    .order("log_date", { ascending: true });

  // Fetch all symptoms (last 30 days)
  const { data: symptoms } = await supabase
    .from("symptoms")
    .select("*")
    .eq("user_id", user.id)
    .gte("log_date", thirtyDaysAgo.toISOString().split("T")[0])
    .order("log_date", { ascending: true });

  // Fetch period logs (last 90 days)
  const ninetyDaysAgo = new Date();
  ninetyDaysAgo.setDate(ninetyDaysAgo.getDate() - 90);

  const { data: periodLogs } = await supabase
    .from("period_logs")
    .select("*")
    .eq("user_id", user.id)
    .gte("log_date", ninetyDaysAgo.toISOString().split("T")[0])
    .order("log_date", { ascending: true });

  // Calculate statistics
  const completedCycles = (cycles || []).filter((c) => c.cycle_length);
  const avgCycleLength =
    completedCycles.length > 0
      ? Math.round(
          completedCycles.reduce((sum, c) => sum + (c.cycle_length || 0), 0) /
            completedCycles.length
        )
      : null;

  const cycleLengths = completedCycles.map((c) => c.cycle_length || 0);
  const minCycle = cycleLengths.length > 0 ? Math.min(...cycleLengths) : null;
  const maxCycle = cycleLengths.length > 0 ? Math.max(...cycleLengths) : null;

  // Count moods
  const moodCounts: Record<string, number> = {};
  (moods || []).forEach((m) => {
    moodCounts[m.mood] = (moodCounts[m.mood] || 0) + 1;
  });

  // Count symptoms
  const symptomCounts: Record<string, number> = {};
  (symptoms || []).forEach((s) => {
    symptomCounts[s.symptom] = (symptomCounts[s.symptom] || 0) + 1;
  });

  return (
    <div className="space-y-8">
      <div className="bg-gradient-to-r from-blue-50 to-purple-100 rounded-2xl p-8 border border-blue-200">
        <h1 className="text-4xl font-bold mb-2 text-gray-900">Analytics</h1>
        <p className="text-lg text-gray-600">
          Insights and patterns from your health data
        </p>
      </div>

      {/* Overview Stats */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        <Card className="border-2 border-blue-100">
          <CardHeader className="pb-3">
            <CardDescription>Average Cycle</CardDescription>
            <CardTitle className="text-4xl font-bold text-blue-600">
              {avgCycleLength ? `${avgCycleLength}` : "—"}
              {avgCycleLength && <span className="text-xl ml-1">days</span>}
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-gray-600">
              {completedCycles.length} cycles tracked
            </p>
          </CardContent>
        </Card>

        <Card className="border-2 border-purple-100">
          <CardHeader className="pb-3">
            <CardDescription>Cycle Range</CardDescription>
            <CardTitle className="text-4xl font-bold text-purple-600">
              {minCycle && maxCycle ? `${minCycle}-${maxCycle}` : "—"}
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-gray-600">Min to max days</p>
          </CardContent>
        </Card>

        <Card className="border-2 border-pink-100">
          <CardHeader className="pb-3">
            <CardDescription>Mood Entries</CardDescription>
            <CardTitle className="text-4xl font-bold text-pink-600">
              {moods?.length || 0}
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-gray-600">Last 30 days</p>
          </CardContent>
        </Card>

        <Card className="border-2 border-green-100">
          <CardHeader className="pb-3">
            <CardDescription>Symptom Logs</CardDescription>
            <CardTitle className="text-4xl font-bold text-green-600">
              {symptoms?.length || 0}
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-gray-600">Last 30 days</p>
          </CardContent>
        </Card>
      </div>

      {/* Charts */}
      <div className="grid gap-6 lg:grid-cols-2">
        <CycleChart cycles={cycles || []} />
        <MoodChart moods={moods || []} moodCounts={moodCounts} />
      </div>

      <SymptomChart symptoms={symptoms || []} symptomCounts={symptomCounts} />

      {/* Period Pattern */}
      {periodLogs && periodLogs.length > 0 && (
        <Card className="border-2 border-pink-100">
          <CardHeader>
            <CardTitle className="text-xl text-gray-900">Flow Pattern</CardTitle>
            <CardDescription>Your period flow over time</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex flex-wrap gap-1">
              {periodLogs.map((log) => {
                const intensity =
                  log.flow_intensity === "heavy"
                    ? "bg-pink-600"
                    : log.flow_intensity === "medium"
                      ? "bg-pink-400"
                      : log.flow_intensity === "light"
                        ? "bg-pink-200"
                        : "bg-pink-100";

                return (
                  <div
                    key={log.id}
                    className={`w-8 h-8 rounded ${intensity} flex items-center justify-center`}
                    title={`${log.log_date}: ${log.flow_intensity}`}
                  >
                    <span className="text-xs text-white font-medium">
                      {new Date(log.log_date).getDate()}
                    </span>
                  </div>
                );
              })}
            </div>
            <div className="flex items-center gap-4 mt-4 text-sm">
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 rounded bg-pink-100" />
                <span className="text-gray-600">Spotting</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 rounded bg-pink-200" />
                <span className="text-gray-600">Light</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 rounded bg-pink-400" />
                <span className="text-gray-600">Medium</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 rounded bg-pink-600" />
                <span className="text-gray-600">Heavy</span>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {/* No Data State */}
      {!cycles?.length && !moods?.length && !symptoms?.length && (
        <Card className="border-2 border-gray-100">
          <CardContent className="text-center py-12">
            <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="text-2xl">📊</span>
            </div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">
              No Data Yet
            </h3>
            <p className="text-gray-600 max-w-md mx-auto">
              Start tracking your cycle, moods, and symptoms to see your health
              patterns and insights here.
            </p>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
