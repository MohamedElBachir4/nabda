"use server";

import { createClient } from "@/lib/supabase/server";
import { revalidatePath } from "next/cache";
import {
  generateAIResponse,
  generateInsightWithAI,
  UserHealthContext,
} from "@/lib/ai";

async function getUserHealthContext(userId: string): Promise<UserHealthContext> {
  const supabase = await createClient();

  const [
    { data: profile },
    { data: cycles },
    { data: moods },
    { data: symptoms },
    { data: pregnancy },
    { data: periodLogs },
  ] = await Promise.all([
    supabase.from("profiles").select("*").eq("id", userId).single(),
    supabase
      .from("cycles")
      .select("*")
      .eq("user_id", userId)
      .order("start_date", { ascending: false })
      .limit(6),
    supabase
      .from("moods")
      .select("*")
      .eq("user_id", userId)
      .order("log_date", { ascending: false })
      .limit(30),
    supabase
      .from("symptoms")
      .select("*")
      .eq("user_id", userId)
      .order("log_date", { ascending: false })
      .limit(30),
    supabase
      .from("pregnancies")
      .select("*")
      .eq("user_id", userId)
      .eq("status", "active")
      .limit(1)
      .single(),
    supabase
      .from("period_logs")
      .select("*")
      .eq("user_id", userId)
      .order("log_date", { ascending: false })
      .limit(30),
  ]);

  return {
    profile: profile || undefined,
    cycles: cycles || undefined,
    moods: moods || undefined,
    symptoms: symptoms || undefined,
    pregnancy: pregnancy || null,
    periodLogs: periodLogs || undefined,
  };
}

export async function generateInsight(
  userId: string,
  insightType: "pattern" | "prediction" | "suggestion" | "pregnancy"
) {
  const supabase = await createClient();

  // Get user health context
  const context = await getUserHealthContext(userId);

  // Generate AI insight
  const content = await generateInsightWithAI(insightType, context);

  // Store insight
  await supabase.from("ai_insights").insert({
    user_id: userId,
    insight_type: insightType,
    content,
    metadata: {
      generated_at: new Date().toISOString(),
      ai_powered: !!process.env.OPENAI_API_KEY,
    },
  });

  revalidatePath("/dashboard");
  revalidatePath("/dashboard/insights");
  return { content };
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

  // Get user health context
  const context = await getUserHealthContext(user.id);

  // Get conversation history
  const { data: history } = await supabase
    .from("chat_messages")
    .select("role, content")
    .eq("user_id", user.id)
    .order("created_at", { ascending: true })
    .limit(20);

  const conversationHistory = (history || []).map((h) => ({
    role: h.role as "user" | "assistant",
    content: h.content,
  }));

  // Generate AI response
  const response = await generateAIResponse(message, context, conversationHistory);

  // Store AI response
  await supabase.from("chat_messages").insert({
    user_id: user.id,
    role: "assistant",
    content: response,
    metadata: {
      ai_powered: !!process.env.OPENAI_API_KEY,
      pregnancy_context: !!context.pregnancy,
    },
  });

  revalidatePath("/dashboard/chat");
  return { response };
}

export async function clearChatHistory() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return { error: "Not authenticated" };
  }

  await supabase.from("chat_messages").delete().eq("user_id", user.id);

  revalidatePath("/dashboard/chat");
  return { success: true };
}

export async function getQuickSuggestions() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return { suggestions: [] };
  }

  const context = await getUserHealthContext(user.id);

  const suggestions: string[] = [];

  // Personalized suggestions based on context
  if (context.pregnancy) {
    suggestions.push(`What should I expect in week ${context.pregnancy.current_week}?`);
    suggestions.push("What are safe exercises during pregnancy?");
    suggestions.push("When should I call my doctor?");
  } else {
    suggestions.push("When is my next period?");
    suggestions.push("What patterns do you see in my data?");
    if (context.symptoms && context.symptoms.length > 0) {
      const topSymptom = context.symptoms[0].symptom.replace("_", " ");
      suggestions.push(`Tips for managing ${topSymptom}?`);
    } else {
      suggestions.push("Tips for managing cramps?");
    }
  }

  return { suggestions };
}
