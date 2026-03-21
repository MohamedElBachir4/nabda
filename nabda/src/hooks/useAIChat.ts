import { useState, useCallback } from "react";
import { ChatMessage, getAIResponse } from "../utils/aiService";
import { useProfile } from "./useProfile";
import { useAuth } from "./useAuth";

export function useAIChat() {
  const { user } = useAuth();
  const { profile } = useProfile(user);
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: "welcome",
      text: "مرحباً بكِ! أنا نبضة، مساعدتكِ الذكية. كيف يمكنني مساعدتكِ اليوم في رحلة حملكِ؟ 🌸",
      sender: "ai",
      timestamp: new Date(),
      suggestions: ["ماذا آكل اليوم؟ 🥗", "كيف ينمو طفلي؟ 👶", "أشعر ببعض التعب 😴"],
    },
  ]);
  const [isTyping, setIsTyping] = useState(false);

  const sendMessage = useCallback(
    async (text: string) => {
      if (!text.trim()) return;

      const userMsg: ChatMessage = {
        id: `user-${Date.now()}`,
        text,
        sender: "user",
        timestamp: new Date(),
      };

      setMessages((prev) => [...prev, userMsg]);
      setIsTyping(true);

      try {
        const response = await getAIResponse(text, profile, messages);
        setMessages((prev) => [...prev, response]);
      } catch (error) {
        console.error("AI Chat Error:", error);
        setMessages((prev) => [
          ...prev,
          {
            id: `error-${Date.now()}`,
            text: "عذراً، حدث خطأ ما. هل يمكنكِ المحاولة مرة أخرى؟",
            sender: "ai",
            timestamp: new Date(),
          },
        ]);
      } finally {
        setIsTyping(false);
      }
    },
    [profile, messages]
  );

  const clearChat = () => {
    setMessages([messages[0]]);
  };

  return {
    messages,
    sendMessage,
    isTyping,
    clearChat,
  };
}
