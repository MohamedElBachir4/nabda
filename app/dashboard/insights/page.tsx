import { createClient } from "@/lib/supabase/server";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { generateInsight } from "@/app/actions/ai";

export default async function InsightsPage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  const { data: insights } = await supabase
    .from("ai_insights")
    .select("*")
    .eq("user_id", user!.id)
    .order("created_at", { ascending: false });

  const { data: cycles } = await supabase
    .from("cycles")
    .select("*")
    .eq("user_id", user!.id)
    .order("start_date", { ascending: false })
    .limit(6);

  const hasEnoughData = cycles && cycles.length >= 2;

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div>
        <h1 className="text-3xl font-bold mb-2">Your Insights</h1>
        <p className="text-muted-foreground">
          AI-powered analysis of your cycle patterns and health trends
        </p>
      </div>

      {!hasEnoughData && (
        <Card className="border-yellow-200 bg-yellow-50">
          <CardHeader>
            <CardTitle className="text-yellow-900">Keep Tracking!</CardTitle>
            <CardDescription className="text-yellow-700">
              We need at least 2-3 cycles of data to generate meaningful
              insights. Keep logging your periods, moods, and symptoms!
            </CardDescription>
          </CardHeader>
        </Card>
      )}

      <div className="grid gap-6 md:grid-cols-3">
        <Card>
          <CardHeader>
            <CardTitle className="text-sm">📊 Pattern Analysis</CardTitle>
            <CardDescription className="text-xs">
              Discover trends in your cycle
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form
              action={async () => {
                "use server";
                await generateInsight(user!.id, "pattern");
              }}
            >
              <Button
                type="submit"
                className="w-full"
                size="sm"
                disabled={!hasEnoughData}
              >
                Generate Pattern Insight
              </Button>
            </form>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-sm">🔮 Predictions</CardTitle>
            <CardDescription className="text-xs">
              Forecast your next period
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form
              action={async () => {
                "use server";
                await generateInsight(user!.id, "prediction");
              }}
            >
              <Button
                type="submit"
                className="w-full"
                size="sm"
                disabled={!hasEnoughData}
              >
                Generate Prediction
              </Button>
            </form>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-sm">💡 Suggestions</CardTitle>
            <CardDescription className="text-xs">
              Get personalized tips
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form
              action={async () => {
                "use server";
                await generateInsight(user!.id, "suggestion");
              }}
            >
              <Button
                type="submit"
                className="w-full"
                size="sm"
                disabled={!hasEnoughData}
              >
                Generate Suggestion
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>

      {insights && insights.length > 0 && (
        <div className="space-y-4">
          <h2 className="text-xl font-semibold">Recent Insights</h2>
          <div className="space-y-3">
            {insights.map((insight) => (
              <Card key={insight.id}>
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div>
                      <CardTitle className="text-sm capitalize">
                        {insight.insight_type === "pattern" && "📊 Pattern"}
                        {insight.insight_type === "prediction" &&
                          "🔮 Prediction"}
                        {insight.insight_type === "suggestion" &&
                          "💡 Suggestion"}
                      </CardTitle>
                      <CardDescription className="text-xs">
                        {new Date(insight.created_at).toLocaleDateString()}
                      </CardDescription>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-sm">{insight.content}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
