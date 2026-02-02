import OpenAI from "openai";

// Lazy-initialize OpenAI client only when API key is available
let openaiClient: OpenAI | null = null;

function getOpenAIClient(): OpenAI | null {
  if (!process.env.OPENAI_API_KEY) {
    return null;
  }
  if (!openaiClient) {
    openaiClient = new OpenAI({
      apiKey: process.env.OPENAI_API_KEY,
    });
  }
  return openaiClient;
}

// System prompt for the health assistant
const SYSTEM_PROMPT = `You are Nabda AI, a compassionate and knowledgeable women's health assistant specializing in menstrual cycle tracking and pregnancy support.

Your role:
- Provide supportive, accurate information about menstrual cycles, pregnancy, and women's health
- Analyze user's health data to provide personalized insights
- Offer evidence-based suggestions for symptom management
- Be empathetic and understanding about sensitive health topics
- Always remind users to consult healthcare providers for medical advice

Guidelines:
- Be warm, supportive, and non-judgmental
- Use simple, clear language
- Provide actionable advice when appropriate
- Acknowledge the emotional aspects of health tracking
- Never diagnose medical conditions
- Always encourage professional medical consultation for concerns
- Keep responses concise but helpful (2-4 paragraphs max)
- Use occasional emojis to be friendly but not excessive

You have access to the user's health data including:
- Menstrual cycle history
- Mood logs
- Symptom tracking
- Pregnancy information (if applicable)

Use this data to provide personalized, contextual responses.`;

const PREGNANCY_CONTEXT = `
The user is currently pregnant. Additional guidelines:
- Focus on pregnancy-related advice and support
- Provide week-by-week relevant information
- Be extra cautious about recommendations
- Emphasize importance of prenatal care
- Be sensitive to pregnancy concerns and anxieties
`;

export interface UserHealthContext {
  profile?: {
    full_name: string | null;
    average_cycle_length: number;
    average_period_length: number;
  };
  cycles?: Array<{
    start_date: string;
    end_date: string | null;
    cycle_length: number | null;
  }>;
  moods?: Array<{
    log_date: string;
    mood: string;
    intensity: number;
  }>;
  symptoms?: Array<{
    log_date: string;
    symptom: string;
    severity: number;
  }>;
  pregnancy?: {
    due_date: string;
    current_week: number | null;
    current_trimester: number | null;
  } | null;
  periodLogs?: Array<{
    log_date: string;
    flow_intensity: string | null;
  }>;
}

function buildContextMessage(context: UserHealthContext): string {
  const parts: string[] = [];

  if (context.profile?.full_name) {
    parts.push(`User: ${context.profile.full_name}`);
  }

  if (context.cycles && context.cycles.length > 0) {
    const completedCycles = context.cycles.filter((c) => c.cycle_length);
    if (completedCycles.length > 0) {
      const avgLength =
        completedCycles.reduce((sum, c) => sum + (c.cycle_length || 0), 0) /
        completedCycles.length;
      parts.push(`Average cycle length: ${Math.round(avgLength)} days`);
      parts.push(`Last period started: ${context.cycles[0].start_date}`);
    }
  }

  if (context.moods && context.moods.length > 0) {
    const recentMoods = context.moods.slice(0, 7);
    const moodSummary = recentMoods
      .map((m) => `${m.mood} (${m.intensity}/5)`)
      .join(", ");
    parts.push(`Recent moods (last 7 entries): ${moodSummary}`);
  }

  if (context.symptoms && context.symptoms.length > 0) {
    const recentSymptoms = context.symptoms.slice(0, 10);
    const symptomCounts: Record<string, number> = {};
    recentSymptoms.forEach((s) => {
      symptomCounts[s.symptom] = (symptomCounts[s.symptom] || 0) + 1;
    });
    const symptomSummary = Object.entries(symptomCounts)
      .map(([symptom, count]) => `${symptom.replace("_", " ")} (${count}x)`)
      .join(", ");
    parts.push(`Recent symptoms: ${symptomSummary}`);
  }

  if (context.pregnancy) {
    parts.push(`\n--- PREGNANCY STATUS ---`);
    parts.push(`Current week: ${context.pregnancy.current_week || "unknown"}`);
    parts.push(`Trimester: ${context.pregnancy.current_trimester || "unknown"}`);
    parts.push(`Due date: ${context.pregnancy.due_date}`);
  }

  if (parts.length === 0) {
    return "No health data available yet.";
  }

  return `User's Health Context:\n${parts.join("\n")}`;
}

export async function generateAIResponse(
  message: string,
  context: UserHealthContext,
  conversationHistory?: Array<{ role: "user" | "assistant"; content: string }>
): Promise<string> {
  // Check if API key is configured
  if (!process.env.OPENAI_API_KEY) {
    return generateFallbackResponse(message, context);
  }

  const openai = getOpenAIClient();
  if (!openai) {
    return generateFallbackResponse(message, context);
  }

  try {
    const systemPrompt =
      SYSTEM_PROMPT + (context.pregnancy ? PREGNANCY_CONTEXT : "");

    const messages: OpenAI.Chat.Completions.ChatCompletionMessageParam[] = [
      { role: "system", content: systemPrompt },
      { role: "system", content: buildContextMessage(context) },
    ];

    // Add conversation history if available
    if (conversationHistory && conversationHistory.length > 0) {
      const recentHistory = conversationHistory.slice(-10);
      recentHistory.forEach((msg) => {
        messages.push({ role: msg.role, content: msg.content });
      });
    }

    messages.push({ role: "user", content: message });

    const response = await openai.chat.completions.create({
      model: "gpt-4o-mini",
      messages,
      max_tokens: 500,
      temperature: 0.7,
    });

    return (
      response.choices[0]?.message?.content ||
      "I'm sorry, I couldn't generate a response. Please try again."
    );
  } catch (error) {
    console.error("OpenAI API error:", error);
    return generateFallbackResponse(message, context);
  }
}

export async function generateInsightWithAI(
  insightType: "pattern" | "prediction" | "suggestion" | "pregnancy",
  context: UserHealthContext
): Promise<string> {
  const openai = getOpenAIClient();
  if (!openai) {
    return generateFallbackInsight(insightType, context);
  }

  const prompts: Record<string, string> = {
    pattern: `Analyze the user's menstrual cycle data and identify patterns. Focus on:
- Cycle length regularity
- Common symptoms and when they occur
- Mood patterns throughout the cycle
Provide a helpful, personalized analysis in 2-3 paragraphs.`,

    prediction: `Based on the user's cycle history, predict:
- When their next period is likely to start
- What symptoms they might experience based on their history
Be clear this is an estimate and encourage them to keep tracking.`,

    suggestion: `Based on the user's logged symptoms and patterns, provide:
- Specific, actionable tips for managing their most common symptoms
- Lifestyle suggestions tailored to their cycle phase
- When to consider consulting a healthcare provider
Keep suggestions evidence-based and practical.`,

    pregnancy: `Based on the user's pregnancy data, provide:
- Relevant information for their current week of pregnancy
- Common experiences and what to expect
- Self-care suggestions appropriate for their trimester
- Important milestones or appointments to consider
Be supportive and encouraging while emphasizing prenatal care.`,
  };

  try {
    const systemPrompt =
      SYSTEM_PROMPT + (context.pregnancy ? PREGNANCY_CONTEXT : "");

    const response = await openai.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [
        { role: "system", content: systemPrompt },
        { role: "system", content: buildContextMessage(context) },
        { role: "user", content: prompts[insightType] },
      ],
      max_tokens: 400,
      temperature: 0.7,
    });

    return (
      response.choices[0]?.message?.content ||
      generateFallbackInsight(insightType, context)
    );
  } catch (error) {
    console.error("OpenAI API error:", error);
    return generateFallbackInsight(insightType, context);
  }
}

// Fallback responses when API is unavailable
function generateFallbackResponse(
  message: string,
  context: UserHealthContext
): string {
  const lowerMessage = message.toLowerCase();

  if (context.pregnancy) {
    if (
      lowerMessage.includes("week") ||
      lowerMessage.includes("baby") ||
      lowerMessage.includes("development")
    ) {
      return `You're currently in week ${context.pregnancy.current_week || "unknown"} of your pregnancy! This is an exciting time. Your baby is developing rapidly, and you may be experiencing various changes. Remember to attend your prenatal appointments and discuss any concerns with your healthcare provider. I'm here to support you through this journey! 🤰`;
    }
    if (
      lowerMessage.includes("due") ||
      lowerMessage.includes("when") ||
      lowerMessage.includes("date")
    ) {
      return `Your due date is ${new Date(context.pregnancy.due_date).toLocaleDateString()}. Remember, this is an estimate - only about 5% of babies arrive on their due date! Most healthy pregnancies last between 38-42 weeks. Keep tracking your symptoms and attending your prenatal appointments. 📅`;
    }
  }

  if (lowerMessage.includes("next period") || lowerMessage.includes("when")) {
    if (context.cycles && context.cycles.length > 0) {
      const avgLength =
        context.cycles
          .filter((c) => c.cycle_length)
          .reduce((sum, c) => sum + (c.cycle_length || 0), 0) /
          context.cycles.filter((c) => c.cycle_length).length || 28;

      const lastStart = new Date(context.cycles[0].start_date);
      const nextPeriod = new Date(lastStart);
      nextPeriod.setDate(nextPeriod.getDate() + Math.round(avgLength));

      return `Based on your cycle history, I predict your next period will start around ${nextPeriod.toLocaleDateString()}. This is an estimate based on your ${Math.round(avgLength)}-day average cycle. Remember that variations are completely normal! 🌸`;
    }
    return "I need more cycle data to predict your next period accurately. Keep tracking, and I'll be able to give you better predictions! 📅";
  }

  if (
    lowerMessage.includes("symptom") ||
    lowerMessage.includes("cramps") ||
    lowerMessage.includes("pain")
  ) {
    return "For managing cycle-related symptoms, consider: heat therapy for cramps, staying hydrated, gentle exercise like walking or yoga, and getting adequate rest. Over-the-counter pain relievers can help, but if symptoms are severe or unusual, please consult your healthcare provider. 💜";
  }

  if (lowerMessage.includes("mood") || lowerMessage.includes("feeling")) {
    return "Mood changes throughout your cycle are completely normal due to hormonal fluctuations. Regular exercise, good sleep, balanced nutrition, and stress management can help. Tracking your moods helps identify patterns. If you're experiencing persistent low moods, please reach out to a healthcare professional. 🌈";
  }

  return "I'm here to help you understand your cycle and health patterns! Feel free to ask me about cycle predictions, symptom management, mood patterns, or pregnancy support. Remember, I provide general information - always consult a healthcare provider for medical advice. How can I assist you today? 💕";
}

function generateFallbackInsight(
  insightType: string,
  context: UserHealthContext
): string {
  if (insightType === "pregnancy" && context.pregnancy) {
    return `You're in week ${context.pregnancy.current_week || "unknown"} of your pregnancy (Trimester ${context.pregnancy.current_trimester || "unknown"}). This is an important time for both you and your baby. Make sure to attend all prenatal appointments, take your prenatal vitamins, stay hydrated, and get plenty of rest. Track your symptoms and don't hesitate to contact your healthcare provider with any concerns. You're doing great! 🤰`;
  }

  if (context.cycles && context.cycles.length >= 2) {
    const completedCycles = context.cycles.filter((c) => c.cycle_length);
    if (completedCycles.length > 0) {
      const avgLength =
        completedCycles.reduce((sum, c) => sum + (c.cycle_length || 0), 0) /
        completedCycles.length;
      const isRegular = avgLength >= 21 && avgLength <= 35;

      if (insightType === "pattern") {
        return `Your average cycle length is ${Math.round(avgLength)} days over ${completedCycles.length} tracked cycles. This is ${isRegular ? "within the normal range (21-35 days)" : "outside the typical range - consider discussing with your healthcare provider"}. Keep tracking to identify more patterns! 📊`;
      }

      if (insightType === "prediction") {
        const lastStart = new Date(context.cycles[0].start_date);
        const nextPeriod = new Date(lastStart);
        nextPeriod.setDate(nextPeriod.getDate() + Math.round(avgLength));
        return `Based on your ${Math.round(avgLength)}-day average cycle, your next period is predicted around ${nextPeriod.toLocaleDateString()}. This is an estimate - variations of a few days are normal. Keep tracking for better predictions! 🔮`;
      }
    }
  }

  if (insightType === "suggestion" && context.symptoms) {
    const symptomCounts: Record<string, number> = {};
    context.symptoms.forEach((s) => {
      symptomCounts[s.symptom] = (symptomCounts[s.symptom] || 0) + 1;
    });
    const topSymptom = Object.entries(symptomCounts).sort(
      ([, a], [, b]) => b - a
    )[0];

    if (topSymptom) {
      const suggestions: Record<string, string> = {
        cramps:
          "Try heat therapy, gentle stretching, and staying hydrated. Over-the-counter pain relief can help.",
        headache:
          "Ensure adequate hydration and sleep. Consider reducing caffeine and managing stress.",
        bloating:
          "Reduce sodium intake, eat smaller meals, and try light exercise like walking.",
        fatigue:
          "Prioritize sleep, eat iron-rich foods, and don't push yourself too hard during your cycle.",
        nausea:
          "Try ginger tea, eat small frequent meals, and avoid strong odors.",
      };
      return `You frequently experience ${topSymptom[0].replace("_", " ")}. ${suggestions[topSymptom[0]] || "Consider discussing this with your healthcare provider for personalized advice."} 💡`;
    }
  }

  return "Keep tracking your cycles, moods, and symptoms to receive more personalized insights! The more data you log, the better I can help you understand your patterns. ✨";
}

export async function streamAIResponse(
  message: string,
  context: UserHealthContext,
  conversationHistory?: Array<{ role: "user" | "assistant"; content: string }>
): Promise<ReadableStream<string>> {
  const openai = getOpenAIClient();

  if (!openai) {
    // Return a simple stream with fallback response
    const fallback = generateFallbackResponse(message, context);
    return new ReadableStream({
      start(controller) {
        controller.enqueue(fallback);
        controller.close();
      },
    });
  }

  const systemPrompt =
    SYSTEM_PROMPT + (context.pregnancy ? PREGNANCY_CONTEXT : "");

  const messages: OpenAI.Chat.Completions.ChatCompletionMessageParam[] = [
    { role: "system", content: systemPrompt },
    { role: "system", content: buildContextMessage(context) },
  ];

  if (conversationHistory && conversationHistory.length > 0) {
    const recentHistory = conversationHistory.slice(-10);
    recentHistory.forEach((msg) => {
      messages.push({ role: msg.role, content: msg.content });
    });
  }

  messages.push({ role: "user", content: message });

  const response = await openai.chat.completions.create({
    model: "gpt-4o-mini",
    messages,
    max_tokens: 500,
    temperature: 0.7,
    stream: true,
  });

  return new ReadableStream({
    async start(controller) {
      try {
        for await (const chunk of response) {
          const text = chunk.choices[0]?.delta?.content || "";
          if (text) {
            controller.enqueue(text);
          }
        }
        controller.close();
      } catch (error) {
        console.error("Stream error:", error);
        controller.enqueue(generateFallbackResponse(message, context));
        controller.close();
      }
    },
  });
}
