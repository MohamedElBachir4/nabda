import { createClient } from "@/lib/supabase/server";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import Link from "next/link";
import { Button } from "@/components/ui/button";

export default async function DashboardPage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  // Fetch recent data
  const { data: recentCycles } = await supabase
    .from("cycles")
    .select("*")
    .eq("user_id", user!.id)
    .order("start_date", { ascending: false })
    .limit(1);

  const { data: insights } = await supabase
    .from("ai_insights")
    .select("*")
    .eq("user_id", user!.id)
    .order("created_at", { ascending: false })
    .limit(3);

  const { data: moods } = await supabase
    .from("moods")
    .select("*")
    .eq("user_id", user!.id)
    .order("date", { ascending: false })
    .limit(7);

  // Calculate cycle day if we have cycle data
  let cycleDay = null;
  if (recentCycles && recentCycles.length > 0) {
    const startDate = new Date(recentCycles[0].start_date);
    const today = new Date();
    const diffTime = Math.abs(today.getTime() - startDate.getTime());
    cycleDay = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  }

  return (
    <div className="space-y-8">
      {/* Welcome Header */}
      <div className="bg-gradient-to-r from-pink-50 to-pink-100 rounded-2xl p-8 border border-pink-200">
        <h1 className="text-4xl font-bold mb-2 text-gray-900">
          Welcome back,{" "}
          {user?.user_metadata?.full_name?.split(" ")[0] || "there"}! 👋
        </h1>
        <p className="text-lg text-gray-600">
          Track your wellness journey with personalized insights and care
        </p>
      </div>

      {/* Stats Overview */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        <Card className="border-2 border-pink-100 hover:border-pink-300 hover:shadow-lg transition-all">
          <CardHeader className="pb-3">
            <CardDescription className="text-gray-600">
              Current Cycle Day
            </CardDescription>
            <CardTitle className="text-4xl font-bold text-pink-600">
              {cycleDay ? `Day ${cycleDay}` : "—"}
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-gray-600">
              {recentCycles && recentCycles.length > 0
                ? "Track your progress"
                : "Start tracking today"}
            </p>
          </CardContent>
        </Card>

        <Card className="border-2 border-pink-100 hover:border-pink-300 hover:shadow-lg transition-all">
          <CardHeader className="pb-3">
            <CardDescription className="text-gray-600">
              Cycle Length
            </CardDescription>
            <CardTitle className="text-4xl font-bold text-pink-600">
              {recentCycles?.[0]?.cycle_length || "—"}
              {recentCycles?.[0]?.cycle_length && (
                <span className="text-xl ml-1">days</span>
              )}
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-gray-600">Average cycle duration</p>
          </CardContent>
        </Card>

        <Card className="border-2 border-pink-100 hover:border-pink-300 hover:shadow-lg transition-all">
          <CardHeader className="pb-3">
            <CardDescription className="text-gray-600">
              Mood Logs
            </CardDescription>
            <CardTitle className="text-4xl font-bold text-pink-600">
              {moods?.length || 0}
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-gray-600">This week</p>
          </CardContent>
        </Card>

        <Card className="border-2 border-pink-100 hover:border-pink-300 hover:shadow-lg transition-all">
          <CardHeader className="pb-3">
            <CardDescription className="text-gray-600">
              AI Insights
            </CardDescription>
            <CardTitle className="text-4xl font-bold text-pink-600">
              {insights?.length || 0}
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-gray-600">Personalized tips</p>
          </CardContent>
        </Card>
      </div>

      {/* Quick Actions */}
      <div>
        <h2 className="text-2xl font-bold mb-4 text-gray-900">Quick Actions</h2>
        <div className="grid gap-4 md:grid-cols-3 lg:grid-cols-6">
          <Link href="/dashboard/track">
            <Card className="border-2 border-pink-100 hover:border-pink-600 hover:shadow-xl transition-all cursor-pointer group h-full">
              <CardHeader>
                <div className="w-14 h-14 bg-pink-100 rounded-xl flex items-center justify-center mb-3 group-hover:bg-pink-200 transition-colors">
                  <svg
                    className="w-7 h-7 text-pink-600"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
                    />
                  </svg>
                </div>
                <CardTitle className="text-xl text-gray-900">
                  Log Period
                </CardTitle>
                <CardDescription className="text-gray-600">
                  Track your cycle and flow intensity
                </CardDescription>
              </CardHeader>
            </Card>
          </Link>

          <Link href="/dashboard/track?tab=mood">
            <Card className="border-2 border-pink-100 hover:border-pink-600 hover:shadow-xl transition-all cursor-pointer group h-full">
              <CardHeader>
                <div className="w-14 h-14 bg-pink-100 rounded-xl flex items-center justify-center mb-3 group-hover:bg-pink-200 transition-colors">
                  <svg
                    className="w-7 h-7 text-pink-600"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M14.828 14.828a4 4 0 01-5.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                    />
                  </svg>
                </div>
                <CardTitle className="text-xl text-gray-900">
                  Log Mood
                </CardTitle>
                <CardDescription className="text-gray-600">
                  Record how you&apos;re feeling today
                </CardDescription>
              </CardHeader>
            </Card>
          </Link>

          <Link href="/dashboard/track?tab=symptoms">
            <Card className="border-2 border-pink-100 hover:border-pink-600 hover:shadow-xl transition-all cursor-pointer group h-full">
              <CardHeader>
                <div className="w-14 h-14 bg-pink-100 rounded-xl flex items-center justify-center mb-3 group-hover:bg-pink-200 transition-colors">
                  <svg
                    className="w-7 h-7 text-pink-600"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                    />
                  </svg>
                </div>
                <CardTitle className="text-xl text-gray-900">
                  Log Symptoms
                </CardTitle>
                <CardDescription className="text-gray-600">
                  Track any symptoms you&apos;re experiencing
                </CardDescription>
              </CardHeader>
            </Card>
          </Link>

          <Link href="/dashboard/pregnancy">
            <Card className="border-2 border-purple-100 hover:border-purple-600 hover:shadow-xl transition-all cursor-pointer group h-full">
              <CardHeader>
                <div className="w-14 h-14 bg-purple-100 rounded-xl flex items-center justify-center mb-3 group-hover:bg-purple-200 transition-colors">
                  <span className="text-3xl">🤰</span>
                </div>
                <CardTitle className="text-xl text-gray-900">
                  Pregnancy
                </CardTitle>
                <CardDescription className="text-gray-600">
                  Track your pregnancy journey
                </CardDescription>
              </CardHeader>
            </Card>
          </Link>

          <Link href="/dashboard/calendar">
            <Card className="border-2 border-blue-100 hover:border-blue-600 hover:shadow-xl transition-all cursor-pointer group h-full">
              <CardHeader>
                <div className="w-14 h-14 bg-blue-100 rounded-xl flex items-center justify-center mb-3 group-hover:bg-blue-200 transition-colors">
                  <span className="text-3xl">📅</span>
                </div>
                <CardTitle className="text-xl text-gray-900">
                  Calendar
                </CardTitle>
                <CardDescription className="text-gray-600">
                  View all your health data
                </CardDescription>
              </CardHeader>
            </Card>
          </Link>

          <Link href="/dashboard/analytics">
            <Card className="border-2 border-green-100 hover:border-green-600 hover:shadow-xl transition-all cursor-pointer group h-full">
              <CardHeader>
                <div className="w-14 h-14 bg-green-100 rounded-xl flex items-center justify-center mb-3 group-hover:bg-green-200 transition-colors">
                  <span className="text-3xl">📊</span>
                </div>
                <CardTitle className="text-xl text-gray-900">
                  Analytics
                </CardTitle>
                <CardDescription className="text-gray-600">
                  Insights and patterns
                </CardDescription>
              </CardHeader>
            </Card>
          </Link>
        </div>
      </div>

      {/* Cycle Overview & Insights */}
      <div className="grid gap-6 lg:grid-cols-2">
        {/* Cycle Overview */}
        <Card className="border-2 border-pink-100">
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle className="text-2xl text-gray-900">
                  Cycle Overview
                </CardTitle>
                <CardDescription className="text-gray-600">
                  Your most recent cycle information
                </CardDescription>
              </div>
              <div className="w-12 h-12 bg-pink-100 rounded-xl flex items-center justify-center">
                <svg
                  className="w-6 h-6 text-pink-600"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"
                  />
                </svg>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            {recentCycles && recentCycles.length > 0 ? (
              <div className="space-y-4">
                <div className="bg-pink-50 p-4 rounded-lg">
                  <p className="text-sm text-gray-600 mb-1">
                    Last Period Started
                  </p>
                  <p className="text-lg font-semibold text-gray-900">
                    {new Date(recentCycles[0].start_date).toLocaleDateString(
                      "en-US",
                      {
                        weekday: "long",
                        year: "numeric",
                        month: "long",
                        day: "numeric",
                      },
                    )}
                  </p>
                </div>
                {recentCycles[0].cycle_length && (
                  <div className="bg-pink-50 p-4 rounded-lg">
                    <p className="text-sm text-gray-600 mb-1">Cycle Length</p>
                    <p className="text-lg font-semibold text-gray-900">
                      {recentCycles[0].cycle_length} days
                    </p>
                  </div>
                )}
                <Button
                  asChild
                  className="w-full bg-pink-600 hover:bg-pink-700 text-white"
                >
                  <Link href="/dashboard/track">Update Cycle Data</Link>
                </Button>
              </div>
            ) : (
              <div className="text-center py-12">
                <div className="w-16 h-16 bg-pink-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg
                    className="w-8 h-8 text-pink-600"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
                    />
                  </svg>
                </div>
                <p className="text-gray-600 mb-4">No cycle data yet</p>
                <p className="text-sm text-gray-500 mb-6">
                  Start tracking your cycle to get personalized insights
                </p>
                <Button
                  asChild
                  className="bg-pink-600 hover:bg-pink-700 text-white"
                >
                  <Link href="/dashboard/track">Log Your First Period</Link>
                </Button>
              </div>
            )}
          </CardContent>
        </Card>

        {/* AI Insights */}
        <Card className="border-2 border-pink-100">
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle className="text-2xl text-gray-900">
                  AI Insights
                </CardTitle>
                <CardDescription className="text-gray-600">
                  Personalized insights based on your data
                </CardDescription>
              </div>
              <div className="w-12 h-12 bg-pink-100 rounded-xl flex items-center justify-center">
                <svg
                  className="w-6 h-6 text-pink-600"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z"
                  />
                </svg>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            {insights && insights.length > 0 ? (
              <div className="space-y-3">
                {insights.map((insight) => (
                  <div
                    key={insight.id}
                    className="bg-pink-50 p-4 rounded-lg border border-pink-100"
                  >
                    <p className="text-sm text-gray-900 leading-relaxed">
                      {insight.content}
                    </p>
                    <p className="text-xs text-gray-500 mt-2">
                      {new Date(insight.created_at).toLocaleDateString(
                        "en-US",
                        {
                          month: "short",
                          day: "numeric",
                          year: "numeric",
                        },
                      )}
                    </p>
                  </div>
                ))}
                <Button
                  asChild
                  variant="outline"
                  className="w-full border-pink-200 text-pink-700 hover:bg-pink-50"
                >
                  <Link href="/dashboard/chat">Get More Insights</Link>
                </Button>
              </div>
            ) : (
              <div className="text-center py-12">
                <div className="w-16 h-16 bg-pink-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg
                    className="w-8 h-8 text-pink-600"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z"
                    />
                  </svg>
                </div>
                <p className="text-gray-600 mb-4">No insights yet</p>
                <p className="text-sm text-gray-500 mb-6">
                  Track your cycle to receive personalized AI insights
                </p>
                <Button
                  asChild
                  className="bg-pink-600 hover:bg-pink-700 text-white"
                >
                  <Link href="/dashboard/chat">Chat with AI</Link>
                </Button>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
