import { createClient } from "@/lib/supabase/server";
import { streamAIResponse, UserHealthContext } from "@/lib/ai";

export const runtime = "nodejs";

async function getUserHealthContext(
  supabase: Awaited<ReturnType<typeof createClient>>,
  userId: string
): Promise<UserHealthContext> {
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

export async function POST(request: Request) {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return new Response("Unauthorized", { status: 401 });
  }

  const { message } = await request.json();

  if (!message || typeof message !== "string") {
    return new Response("Message is required", { status: 400 });
  }

  // Store user message
  await supabase.from("chat_messages").insert({
    user_id: user.id,
    role: "user",
    content: message,
  });

  // Get user health context
  const context = await getUserHealthContext(supabase, user.id);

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

  // Get streaming response
  const stream = await streamAIResponse(message, context, conversationHistory);

  // Collect full response for storing
  let fullResponse = "";
  const transformStream = new TransformStream({
    transform(chunk, controller) {
      fullResponse += chunk;
      controller.enqueue(new TextEncoder().encode(chunk));
    },
    async flush() {
      // Store the complete AI response
      await supabase.from("chat_messages").insert({
        user_id: user.id,
        role: "assistant",
        content: fullResponse,
        metadata: {
          ai_powered: !!process.env.OPENAI_API_KEY,
          pregnancy_context: !!context.pregnancy,
          streamed: true,
        },
      });
    },
  });

  const readableStream = stream.pipeThrough(transformStream);

  return new Response(readableStream, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Transfer-Encoding": "chunked",
    },
  });
}
