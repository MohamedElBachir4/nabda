import { createClient } from "@/lib/supabase/server";
import { redirect } from "next/navigation";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { FETAL_MILESTONES } from "@/lib/types/database.types";
import PregnancySetup from "@/components/pregnancy/pregnancy-setup";
import WeeklyProgress from "@/components/pregnancy/weekly-progress";
import AppointmentList from "@/components/pregnancy/appointment-list";
import QuickActions from "@/components/pregnancy/quick-actions";

export default async function PregnancyPage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/auth/login");
  }

  // Fetch active pregnancy
  const { data: pregnancy } = await supabase
    .from("pregnancies")
    .select("*")
    .eq("user_id", user.id)
    .eq("status", "active")
    .order("created_at", { ascending: false })
    .limit(1)
    .single();

  // If no active pregnancy, show setup
  if (!pregnancy) {
    return (
      <div className="space-y-8">
        <div className="bg-gradient-to-r from-purple-50 to-pink-100 rounded-2xl p-8 border border-purple-200">
          <h1 className="text-4xl font-bold mb-2 text-gray-900">
            Pregnancy Tracking
          </h1>
          <p className="text-lg text-gray-600">
            Track your pregnancy journey week by week
          </p>
        </div>
        <PregnancySetup />
      </div>
    );
  }

  // Calculate days until due date
  const dueDate = new Date(pregnancy.due_date);
  const today = new Date();
  const daysUntilDue = Math.ceil(
    (dueDate.getTime() - today.getTime()) / (1000 * 60 * 60 * 24)
  );
  const weeksUntilDue = Math.floor(daysUntilDue / 7);

  // Get milestone data for current week
  const milestone = FETAL_MILESTONES[pregnancy.current_week || 4] || FETAL_MILESTONES[4];

  // Fetch appointments
  const { data: appointments } = await supabase
    .from("appointments")
    .select("*")
    .eq("pregnancy_id", pregnancy.id)
    .eq("completed", false)
    .order("appointment_date", { ascending: true })
    .limit(5);

  // Fetch recent kick counts
  const { data: kickCounts } = await supabase
    .from("kick_counts")
    .select("*")
    .eq("pregnancy_id", pregnancy.id)
    .order("created_at", { ascending: false })
    .limit(7);

  // Fetch weight history
  const { data: weights } = await supabase
    .from("pregnancy_weights")
    .select("*")
    .eq("pregnancy_id", pregnancy.id)
    .order("date", { ascending: false })
    .limit(5);

  const trimesterNames = ["First", "Second", "Third"];

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="bg-gradient-to-r from-purple-50 to-pink-100 rounded-2xl p-8 border border-purple-200">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <h1 className="text-4xl font-bold mb-2 text-gray-900">
              Week {pregnancy.current_week} of 40
            </h1>
            <p className="text-lg text-gray-600">
              {trimesterNames[(pregnancy.current_trimester || 1) - 1]} Trimester
              {" "}&bull;{" "}
              {daysUntilDue > 0
                ? `${weeksUntilDue} weeks, ${daysUntilDue % 7} days until due date`
                : "Due date reached!"}
            </p>
          </div>
          <div className="text-right">
            <p className="text-sm text-gray-600">Due Date</p>
            <p className="text-2xl font-bold text-purple-600">
              {dueDate.toLocaleDateString("en-US", {
                month: "long",
                day: "numeric",
                year: "numeric",
              })}
            </p>
          </div>
        </div>
      </div>

      {/* Baby Size Card */}
      <Card className="border-2 border-purple-100 bg-gradient-to-br from-white to-purple-50">
        <CardHeader>
          <CardTitle className="text-2xl text-gray-900 flex items-center gap-3">
            <span className="text-4xl">👶</span>
            Your Baby This Week
          </CardTitle>
          <CardDescription>
            Week {pregnancy.current_week} development
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="text-center p-4 bg-white rounded-xl shadow-sm">
              <p className="text-sm text-gray-600 mb-1">Size Comparison</p>
              <p className="text-2xl font-bold text-purple-600">{milestone.size}</p>
            </div>
            <div className="text-center p-4 bg-white rounded-xl shadow-sm">
              <p className="text-sm text-gray-600 mb-1">Length</p>
              <p className="text-2xl font-bold text-purple-600">{milestone.length}</p>
            </div>
            <div className="text-center p-4 bg-white rounded-xl shadow-sm">
              <p className="text-sm text-gray-600 mb-1">Weight</p>
              <p className="text-2xl font-bold text-purple-600">{milestone.weight}</p>
            </div>
          </div>
          <div className="mt-6 grid md:grid-cols-2 gap-6">
            <div>
              <h4 className="font-semibold text-gray-900 mb-3">Development Highlights</h4>
              <ul className="space-y-2">
                {milestone.highlights.map((highlight, i) => (
                  <li key={i} className="flex items-start gap-2 text-sm text-gray-700">
                    <span className="text-purple-500 mt-0.5">✓</span>
                    {highlight}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-gray-900 mb-3">What You May Experience</h4>
              <ul className="space-y-2">
                {milestone.motherChanges.map((change, i) => (
                  <li key={i} className="flex items-start gap-2 text-sm text-gray-700">
                    <span className="text-pink-500 mt-0.5">•</span>
                    {change}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Stats Grid */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        <Card className="border-2 border-purple-100 hover:border-purple-300 hover:shadow-lg transition-all">
          <CardHeader className="pb-3">
            <CardDescription className="text-gray-600">Current Week</CardDescription>
            <CardTitle className="text-4xl font-bold text-purple-600">
              {pregnancy.current_week}
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-gray-600">of 40 weeks</p>
          </CardContent>
        </Card>

        <Card className="border-2 border-purple-100 hover:border-purple-300 hover:shadow-lg transition-all">
          <CardHeader className="pb-3">
            <CardDescription className="text-gray-600">Trimester</CardDescription>
            <CardTitle className="text-4xl font-bold text-purple-600">
              {pregnancy.current_trimester}
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-gray-600">
              {trimesterNames[(pregnancy.current_trimester || 1) - 1]}
            </p>
          </CardContent>
        </Card>

        <Card className="border-2 border-purple-100 hover:border-purple-300 hover:shadow-lg transition-all">
          <CardHeader className="pb-3">
            <CardDescription className="text-gray-600">Kick Counts</CardDescription>
            <CardTitle className="text-4xl font-bold text-purple-600">
              {kickCounts?.reduce((sum, k) => sum + k.count, 0) || 0}
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-gray-600">This week</p>
          </CardContent>
        </Card>

        <Card className="border-2 border-purple-100 hover:border-purple-300 hover:shadow-lg transition-all">
          <CardHeader className="pb-3">
            <CardDescription className="text-gray-600">Appointments</CardDescription>
            <CardTitle className="text-4xl font-bold text-purple-600">
              {appointments?.length || 0}
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-gray-600">Upcoming</p>
          </CardContent>
        </Card>
      </div>

      {/* Quick Actions */}
      <QuickActions pregnancyId={pregnancy.id} />

      {/* Weekly Progress & Appointments */}
      <div className="grid gap-6 lg:grid-cols-2">
        <WeeklyProgress currentWeek={pregnancy.current_week || 4} />
        <AppointmentList
          appointments={appointments || []}
          pregnancyId={pregnancy.id}
        />
      </div>

      {/* Weight History */}
      {weights && weights.length > 0 && (
        <Card className="border-2 border-purple-100">
          <CardHeader>
            <CardTitle className="text-2xl text-gray-900">Weight Tracking</CardTitle>
            <CardDescription>Your pregnancy weight history</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {weights.map((w) => (
                <div
                  key={w.id}
                  className="flex items-center justify-between p-3 bg-purple-50 rounded-lg"
                >
                  <div>
                    <p className="font-medium text-gray-900">{w.weight_kg} kg</p>
                    <p className="text-sm text-gray-600">
                      {new Date(w.date).toLocaleDateString("en-US", {
                        month: "short",
                        day: "numeric",
                      })}
                      {w.week && ` - Week ${w.week}`}
                    </p>
                  </div>
                </div>
              ))}
            </div>
            <Button asChild variant="outline" className="w-full mt-4 border-purple-200">
              <Link href="/dashboard/pregnancy/weight">View All & Add New</Link>
            </Button>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
