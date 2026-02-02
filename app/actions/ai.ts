"use server";

import { createClient } from "@/lib/supabase/server";
import { revalidatePath } from "next/cache";

// Simple AI logic using pattern matching (later can be replaced with actual AI API)
export async function generateInsight(
  userId: string,
  insightType: "pattern" | "prediction" | "suggestion",
) {
  const supabase = await createClient();

  // Fetch user data for context
  const { data: cycles } = await supabase
    .from("cycles")
    .select("*")
    .eq("user_id", userId)
    .order("start_date", { ascending: false })
    .limit(6);

  const { data: moods } = await supabase
    .from("moods")
    .select("*")
    .eq("user_id", userId)
    .order("log_date", { ascending: false })
    .limit(30);

  const { data: symptoms } = await supabase
    .from("symptoms")
    .select("*")
    .eq("user_id", userId)
    .order("log_date", { ascending: false })
    .limit(30);

  let content = "";
  const metadata: any = { generated_at: new Date().toISOString() };

  if (insightType === "pattern") {
    // Analyze patterns
    if (cycles && cycles.length >= 3) {
      const avgCycleLength =
        cycles
          .filter((c) => c.cycle_length)
          .reduce((sum, c) => sum + (c.cycle_length || 0), 0) / cycles.length;

      content = `Your average cycle length over the last ${cycles.length} cycles is ${Math.round(avgCycleLength)} days. This is considered ${avgCycleLength >= 21 && avgCycleLength <= 35 ? "regular and healthy" : "worth discussing with a healthcare provider"}.`;
      metadata.avg_cycle_length = avgCycleLength;
    } else {
      content =
        "Keep logging your cycles for a few more months to identify your personal patterns!";
    }
  } else if (insightType === "prediction") {
    // Make predictions
    if (cycles && cycles.length > 0 && cycles[0].cycle_length) {
      const lastCycle = cycles[0];
      const avgLength =
        cycles
          .filter((c) => c.cycle_length)
          .reduce((sum, c) => sum + (c.cycle_length || 0), 0) / cycles.length;

      const nextPeriodDate = new Date(lastCycle.start_date);
      nextPeriodDate.setDate(nextPeriodDate.getDate() + Math.round(avgLength));

      content = `Based on your cycle patterns, your next period is predicted to start around ${nextPeriodDate.toLocaleDateString()}. Remember, this is an estimate and variations are normal!`;
      metadata.prediction_date = nextPeriodDate.toISOString();
    } else {
      content =
        "Log a few more cycles to get accurate predictions about your next period!";
    }
  } else if (insightType === "suggestion") {
    // Provide suggestions
    const commonSymptoms = symptoms?.reduce((acc: any, s) => {
      acc[s.symptom] = (acc[s.symptom] || 0) + 1;
      return acc;
    }, {});

    const mostCommon =
      commonSymptoms && Object.keys(commonSymptoms).length > 0
        ? Object.entries(commonSymptoms).sort(
            ([, a]: any, [, b]: any) => b - a,
          )[0]
        : null;

    if (mostCommon) {
      const [symptom] = mostCommon;
      const suggestions: any = {
        cramps:
          "Try gentle exercise, heat therapy, or over-the-counter pain relief. Stay hydrated!",
        headache:
          "Ensure you're well-hydrated and getting enough sleep. Consider reducing caffeine intake.",
        bloating:
          "Reduce sodium intake, drink plenty of water, and try light exercise like walking.",
        fatigue:
          "Prioritize sleep, eat iron-rich foods, and listen to your body's need for rest.",
      };

      content = `You frequently experience ${symptom.replace("_", " ")}. ${suggestions[symptom] || "Consider discussing this with your healthcare provider for personalized advice."}`;
    } else {
      content =
        "Stay consistent with tracking! The more data you log, the better insights we can provide.";
    }
  }

  // Store insight
  await supabase.from("ai_insights").insert({
    user_id: userId,
    insight_type: insightType,
    content,
    metadata,
  });

  revalidatePath("/dashboard");
  return { content, metadata };
}

export async function sendChatMessage(message: string) {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return { error: "Not authenticated" };
  }

  // Store user message
  await supabase.from("chat_messages").insert({
    user_id: user.id,
    role: "user",
    content: message,
  });

  // Fetch user context
  const { data: profile } = await supabase
    .from("profiles")
    .select("*")
    .eq("id", user.id)
    .single();

  const { data: recentCycles } = await supabase
    .from("cycles")
    .select("*")
    .eq("user_id", user.id)
    .order("start_date", { ascending: false })
    .limit(3);

  const { data: recentMoods } = await supabase
    .from("moods")
    .select("*")
    .eq("user_id", user.id)
    .order("log_date", { ascending: false })
    .limit(7);

  // Generate AI response (simplified - replace with actual AI API call)
  let response = generateChatResponse(message, {
    profile,
    recentCycles,
    recentMoods,
  });

  // Store AI response
  await supabase.from("chat_messages").insert({
    user_id: user.id,
    role: "assistant",
    content: response,
    metadata: { context_used: true },
  });

  revalidatePath("/dashboard/chat");
  return { response };
}

function generateChatResponse(message: string, context: any): string {
  const lowerMessage = message.toLowerCase();

  // Pattern-based responses (replace with actual AI later)
  if (lowerMessage.includes("next period") || lowerMessage.includes("when")) {
    const { recentCycles } = context;
    if (recentCycles && recentCycles.length > 0) {
      const avgLength =
        recentCycles
          .filter((c: any) => c.cycle_length)
          .reduce((sum: number, c: any) => sum + (c.cycle_length || 0), 0) /
          recentCycles.length || 28;

      const lastStart = new Date(recentCycles[0].start_date);
      const nextPeriod = new Date(lastStart);
      nextPeriod.setDate(nextPeriod.getDate() + Math.round(avgLength));

      return `Based on your cycle history, I predict your next period will start around ${nextPeriod.toLocaleDateString()}. This is an estimate based on your ${Math.round(avgLength)}-day average cycle. Remember that variations are completely normal! 🌸`;
    }
    return "I need a bit more data to predict your next period accurately. Keep tracking your cycles for better predictions! 📅";
  }

  if (
    lowerMessage.includes("symptom") ||
    lowerMessage.includes("pain") ||
    lowerMessage.includes("cramps")
  ) {
    return "I understand symptoms can be challenging. For cramps, try heat therapy, gentle stretching, or over-the-counter pain relief. Staying hydrated and getting enough rest can also help. If symptoms are severe or affecting your daily life, please consult with a healthcare provider. 💜";
  }

  if (lowerMessage.includes("mood") || lowerMessage.includes("feeling")) {
    return "Mood changes throughout your cycle are completely normal due to hormonal fluctuations. Regular exercise, good sleep, and balanced nutrition can help. If you're experiencing persistent low moods, please reach out to a healthcare professional. I'm here to support you! 🌈";
  }

  if (
    lowerMessage.includes("cycle length") ||
    lowerMessage.includes("regular")
  ) {
    return "A typical menstrual cycle ranges from 21 to 35 days. Variations of a few days are completely normal. If you notice significant changes or irregularities, it's worth discussing with your healthcare provider. Keep tracking to understand your unique pattern! ✨";
  }

  // Default supportive response
  return "I'm here to help you understand your cycle and health patterns! Feel free to ask me about your next period prediction, symptoms, mood patterns, or cycle insights. Remember, I provide general information and support - always consult a healthcare provider for medical advice. How can I assist you today? 💕";
}
