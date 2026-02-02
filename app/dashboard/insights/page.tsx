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
import { generateInsight } from "@/app/actions/ai";

export default async function InsightsPage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/auth/login");
  }

  const [{ data: insights }, { data: cycles }, { data: pregnancy }] =
    await Promise.all([
      supabase
        .from("ai_insights")
        .select("*")
        .eq("user_id", user.id)
        .order("created_at", { ascending: false })
        .limit(10),
      supabase
        .from("cycles")
        .select("*")
        .eq("user_id", user.id)
        .order("start_date", { ascending: false })
        .limit(6),
      supabase
        .from("pregnancies")
        .select("*")
        .eq("user_id", user.id)
        .eq("status", "active")
        .limit(1)
        .single(),
    ]);

  const hasEnoughData = cycles && cycles.length >= 2;
  const isPregnant = !!pregnancy;

  return (
    <div className="space-y-8">
      <div className="bg-gradient-to-r from-purple-50 to-blue-100 rounded-2xl p-8 border border-purple-200">
        <h1 className="text-4xl font-bold mb-2 text-gray-900">AI Insights</h1>
        <p className="text-lg text-gray-600">
          Personalized analysis powered by AI based on your health data
        </p>
      </div>

      {!hasEnoughData && !isPregnant && (
        <Card className="border-2 border-yellow-200 bg-yellow-50">
          <CardHeader>
            <CardTitle className="text-yellow-900">Keep Tracking!</CardTitle>
            <CardDescription className="text-yellow-700">
              We need at least 2-3 cycles of data to generate meaningful
              insights. Keep logging your periods, moods, and symptoms!
            </CardDescription>
          </CardHeader>
        </Card>
      )}

      {/* Insight Generation Cards */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        <Card className="border-2 border-blue-100 hover:border-blue-300 transition-all">
          <CardHeader>
            <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center mb-3">
              <span className="text-2xl">📊</span>
            </div>
            <CardTitle className="text-lg">Pattern Analysis</CardTitle>
            <CardDescription>
              Discover trends in your cycle, moods, and symptoms
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form
              action={async () => {
                "use server";
                await generateInsight(user.id, "pattern");
              }}
            >
              <Button
                type="submit"
                className="w-full bg-blue-600 hover:bg-blue-700 text-white"
                disabled={!hasEnoughData && !isPregnant}
              >
                Analyze Patterns
              </Button>
            </form>
          </CardContent>
        </Card>

        <Card className="border-2 border-purple-100 hover:border-purple-300 transition-all">
          <CardHeader>
            <div className="w-12 h-12 bg-purple-100 rounded-xl flex items-center justify-center mb-3">
              <span className="text-2xl">🔮</span>
            </div>
            <CardTitle className="text-lg">Predictions</CardTitle>
            <CardDescription>
              Forecast your next period and what to expect
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form
              action={async () => {
                "use server";
                await generateInsight(user.id, "prediction");
              }}
            >
              <Button
                type="submit"
                className="w-full bg-purple-600 hover:bg-purple-700 text-white"
                disabled={!hasEnoughData}
              >
                Get Prediction
              </Button>
            </form>
          </CardContent>
        </Card>

        <Card className="border-2 border-green-100 hover:border-green-300 transition-all">
          <CardHeader>
            <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center mb-3">
              <span className="text-2xl">💡</span>
            </div>
            <CardTitle className="text-lg">Suggestions</CardTitle>
            <CardDescription>
              Get personalized tips based on your symptoms
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form
              action={async () => {
                "use server";
                await generateInsight(user.id, "suggestion");
              }}
            >
              <Button
                type="submit"
                className="w-full bg-green-600 hover:bg-green-700 text-white"
                disabled={!hasEnoughData && !isPregnant}
              >
                Get Suggestions
              </Button>
            </form>
          </CardContent>
        </Card>

        {isPregnant && (
          <Card className="border-2 border-pink-100 hover:border-pink-300 transition-all">
            <CardHeader>
              <div className="w-12 h-12 bg-pink-100 rounded-xl flex items-center justify-center mb-3">
                <span className="text-2xl">🤰</span>
              </div>
              <CardTitle className="text-lg">Pregnancy Insights</CardTitle>
              <CardDescription>
                Week {pregnancy.current_week} guidance and tips
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form
                action={async () => {
                  "use server";
                  await generateInsight(user.id, "pregnancy");
                }}
              >
                <Button
                  type="submit"
                  className="w-full bg-pink-600 hover:bg-pink-700 text-white"
                >
                  Get Pregnancy Tips
                </Button>
              </form>
            </CardContent>
          </Card>
        )}
      </div>

      {/* AI Status */}
      <Card className="border-2 border-gray-100 bg-gray-50">
        <CardContent className="pt-6">
          <div className="flex items-center gap-3">
            <div
              className={`w-3 h-3 rounded-full ${
                process.env.OPENAI_API_KEY ? "bg-green-500" : "bg-yellow-500"
              }`}
            />
            <span className="text-sm text-gray-600">
              {process.env.OPENAI_API_KEY
                ? "AI-powered insights enabled (GPT-4)"
                : "Using basic analysis (Add OPENAI_API_KEY for AI-powered insights)"}
            </span>
          </div>
        </CardContent>
      </Card>

      {/* Recent Insights */}
      {insights && insights.length > 0 && (
        <div className="space-y-4">
          <h2 className="text-2xl font-bold text-gray-900">Recent Insights</h2>
          <div className="grid gap-4 md:grid-cols-2">
            {insights.map((insight) => (
              <Card
                key={insight.id}
                className="border-2 border-gray-100 hover:shadow-lg transition-all"
              >
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div className="flex items-center gap-2">
                      <span className="text-xl">
                        {insight.insight_type === "pattern" && "📊"}
                        {insight.insight_type === "prediction" && "🔮"}
                        {insight.insight_type === "suggestion" && "💡"}
                        {insight.insight_type === "pregnancy" && "🤰"}
                      </span>
                      <div>
                        <CardTitle className="text-sm capitalize">
                          {insight.insight_type === "pattern" && "Pattern Analysis"}
                          {insight.insight_type === "prediction" && "Prediction"}
                          {insight.insight_type === "suggestion" && "Suggestion"}
                          {insight.insight_type === "pregnancy" && "Pregnancy Insight"}
                        </CardTitle>
                        <CardDescription className="text-xs">
                          {new Date(insight.created_at).toLocaleDateString("en-US", {
                            month: "short",
                            day: "numeric",
                            year: "numeric",
                            hour: "numeric",
                            minute: "2-digit",
                          })}
                        </CardDescription>
                      </div>
                    </div>
                    {insight.metadata?.ai_powered && (
                      <span className="text-xs bg-purple-100 text-purple-700 px-2 py-1 rounded-full">
                        AI
                      </span>
                    )}
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-gray-700 leading-relaxed whitespace-pre-wrap">
                    {insight.content}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      )}

      {/* Empty State */}
      {(!insights || insights.length === 0) && (
        <Card className="border-2 border-gray-100">
          <CardContent className="text-center py-12">
            <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="text-2xl">✨</span>
            </div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">
              No Insights Yet
            </h3>
            <p className="text-gray-600 max-w-md mx-auto">
              Click one of the buttons above to generate your first AI-powered
              insight based on your health data.
            </p>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
