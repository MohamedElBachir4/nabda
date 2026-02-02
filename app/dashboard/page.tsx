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

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold mb-2">
          Welcome back,{" "}
          {user?.user_metadata?.full_name?.split(" ")[0] || "there"}!
        </h1>
        <p className="text-muted-foreground">
          Track your cycle, log symptoms, and get personalized insights
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        <Card className="hover:shadow-lg transition-shadow cursor-pointer">
          <Link href="/dashboard/track">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <span className="text-2xl">📅</span>
                Log Period
              </CardTitle>
              <CardDescription>
                Track your cycle and flow intensity
              </CardDescription>
            </CardHeader>
          </Link>
        </Card>

        <Card className="hover:shadow-lg transition-shadow cursor-pointer">
          <Link href="/dashboard/track?tab=mood">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <span className="text-2xl">😊</span>
                Log Mood
              </CardTitle>
              <CardDescription>
                Record how you&apos;re feeling today
              </CardDescription>
            </CardHeader>
          </Link>
        </Card>

        <Card className="hover:shadow-lg transition-shadow cursor-pointer">
          <Link href="/dashboard/track?tab=symptoms">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <span className="text-2xl">💊</span>
                Log Symptoms
              </CardTitle>
              <CardDescription>
                Track any symptoms you&apos;re experiencing
              </CardDescription>
            </CardHeader>
          </Link>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Cycle Overview</CardTitle>
          <CardDescription>Your most recent cycle information</CardDescription>
        </CardHeader>
        <CardContent>
          {recentCycles && recentCycles.length > 0 ? (
            <div className="space-y-2">
              <p className="text-sm">
                <span className="font-medium">Last period started:</span>{" "}
                {new Date(recentCycles[0].start_date).toLocaleDateString()}
              </p>
              {recentCycles[0].cycle_length && (
                <p className="text-sm">
                  <span className="font-medium">Cycle length:</span>{" "}
                  {recentCycles[0].cycle_length} days
                </p>
              )}
            </div>
          ) : (
            <div className="text-center py-8">
              <p className="text-muted-foreground mb-4">No cycle data yet</p>
              <Button asChild>
                <Link href="/dashboard/track">Log your first period</Link>
              </Button>
            </div>
          )}
        </CardContent>
      </Card>

      {insights && insights.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle>AI Insights</CardTitle>
            <CardDescription>
              Personalized insights based on your data
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {insights.map((insight) => (
                <div key={insight.id} className="p-3 bg-purple-50 rounded-lg">
                  <p className="text-sm">{insight.content}</p>
                  <p className="text-xs text-muted-foreground mt-1">
                    {new Date(insight.created_at).toLocaleDateString()}
                  </p>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
