/**
 * Nabda AI Blueprint
 * Use this file to integrate AI/Chatbot features in the future.
 * 
 * To add a chatbot:
 * 1. Install an AI SDK (e.g., `openai` or `langchain`)
 * 2. Add your API Key to .env and Vercel environment variables
 * 3. Use the helper functions below to build context for the AI.
 */

import { JournalEntry, BabyMessage } from "../types";

/**
 * Formats user clinical data/journal for AI context
 */
export function formatContextForAI(
  journalEntries: JournalEntry[],
  measurements: any[], // Type appropriately when ready
  userName: string
) {
  const journalSummary = journalEntries
    .slice(0, 5)
    .map((e) => `Week ${e.week}: ${e.text} (Mood: ${e.mood})`)
    .join("\n");

  return `
    Patient Name: ${userName}
    Recent Journal Entries:
    ${journalSummary}
    
    Medical Context: (Placeholder for measurements logic)
  `;
}

/**
 * Placeholder for AI Completion API call
 */
export async function getAIAdvice(prompt: string, context: string) {
  // Example implementation (uncomment when SDK is installed):
  /*
  const response = await fetch('https://api.openai.com/v1/chat/completions', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${process.env.EXPO_PUBLIC_OPENAI_API_KEY}`
    },
    body: JSON.stringify({
      model: 'gpt-4',
      messages: [
        { role: 'system', content: 'You are a helpful pregnancy assistant (OMS/WHO backed).' },
        { role: 'user', content: `Context: ${context}\n\nQuestion: ${prompt}` }
      ]
    })
  });
  return response.json();
  */
  console.log("AI context ready:", context);
  return { message: "AI Integration Placeholder: Please add an API Key to enable responses." };
}
