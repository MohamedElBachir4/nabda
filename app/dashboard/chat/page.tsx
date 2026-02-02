"use client";

import { useState, useEffect, useRef } from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { createClient } from "@/lib/supabase/client";
import { clearChatHistory, getQuickSuggestions } from "@/app/actions/ai";

interface Message {
  id: string;
  role: "user" | "assistant";
  content: string;
  created_at: string;
}

export default function ChatPage() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [streamingContent, setStreamingContent] = useState("");
  const [suggestions, setSuggestions] = useState<string[]>([]);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const supabase = createClient();

  useEffect(() => {
    loadMessages();
    loadSuggestions();
  }, []);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, streamingContent]);

  async function loadMessages() {
    const { data } = await supabase
      .from("chat_messages")
      .select("*")
      .order("created_at", { ascending: true })
      .limit(50);

    if (data) {
      setMessages(data);
    }
  }

  async function loadSuggestions() {
    const result = await getQuickSuggestions();
    if (result.suggestions) {
      setSuggestions(result.suggestions);
    }
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();

    if (!input.trim() || loading) return;

    const userMessage = input;
    setInput("");
    setLoading(true);
    setStreamingContent("");

    // Optimistically add user message
    const userMsg: Message = {
      id: Date.now().toString(),
      role: "user",
      content: userMessage,
      created_at: new Date().toISOString(),
    };
    setMessages((prev) => [...prev, userMsg]);

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: userMessage }),
      });

      if (!response.ok) {
        throw new Error("Failed to get response");
      }

      const reader = response.body?.getReader();
      const decoder = new TextDecoder();
      let fullContent = "";

      if (reader) {
        while (true) {
          const { done, value } = await reader.read();
          if (done) break;

          const chunk = decoder.decode(value, { stream: true });
          fullContent += chunk;
          setStreamingContent(fullContent);
        }
      }

      // Add AI response to messages
      setMessages((prev) => [
        ...prev,
        {
          id: (Date.now() + 1).toString(),
          role: "assistant",
          content: fullContent,
          created_at: new Date().toISOString(),
        },
      ]);
      setStreamingContent("");
    } catch (error) {
      console.error("Chat error:", error);
      setMessages((prev) => [
        ...prev,
        {
          id: (Date.now() + 1).toString(),
          role: "assistant",
          content:
            "I'm sorry, I encountered an error. Please try again. If the issue persists, check that the AI service is configured correctly.",
          created_at: new Date().toISOString(),
        },
      ]);
    }

    setLoading(false);
  }

  async function handleClearHistory() {
    if (confirm("Are you sure you want to clear all chat history?")) {
      await clearChatHistory();
      setMessages([]);
    }
  }

  function handleSuggestionClick(suggestion: string) {
    setInput(suggestion);
  }

  return (
    <div className="space-y-8">
      <div className="bg-gradient-to-r from-purple-50 to-pink-100 rounded-2xl p-8 border border-purple-200">
        <h1 className="text-4xl font-bold mb-2 text-gray-900">AI Health Assistant</h1>
        <p className="text-lg text-gray-600">
          Ask questions about your cycle, pregnancy, or get personalized health insights
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-4">
        {/* Chat Card */}
        <Card className="border-2 border-purple-100 lg:col-span-3">
          <CardHeader className="border-b">
            <div className="flex items-center justify-between">
              <div>
                <CardTitle className="text-xl text-gray-900">Chat with Nabda AI</CardTitle>
                <CardDescription>
                  Powered by AI &bull; Your data stays private
                </CardDescription>
              </div>
              {messages.length > 0 && (
                <Button
                  variant="outline"
                  size="sm"
                  onClick={handleClearHistory}
                  className="text-gray-500"
                >
                  Clear History
                </Button>
              )}
            </div>
          </CardHeader>
          <CardContent className="p-0">
            {/* Messages */}
            <div className="h-[500px] overflow-y-auto p-4 space-y-4">
              {messages.length === 0 && !streamingContent ? (
                <div className="h-full flex items-center justify-center text-center">
                  <div className="space-y-4">
                    <div className="w-20 h-20 bg-purple-100 rounded-full flex items-center justify-center mx-auto">
                      <span className="text-4xl">💬</span>
                    </div>
                    <div>
                      <p className="text-lg font-medium text-gray-900">
                        Hi! I&apos;m your AI health assistant
                      </p>
                      <p className="text-sm text-gray-500 mt-1">
                        I can help with cycle predictions, symptom advice, and pregnancy support
                      </p>
                    </div>
                  </div>
                </div>
              ) : (
                <>
                  {messages.map((msg) => (
                    <div
                      key={msg.id}
                      className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}
                    >
                      <div
                        className={`max-w-[85%] rounded-2xl px-4 py-3 ${
                          msg.role === "user"
                            ? "bg-gradient-to-r from-pink-500 to-purple-600 text-white"
                            : "bg-gray-100 text-gray-900"
                        }`}
                      >
                        <p className="text-sm whitespace-pre-wrap leading-relaxed">
                          {msg.content}
                        </p>
                        <p
                          className={`text-xs mt-2 ${
                            msg.role === "user" ? "text-pink-100" : "text-gray-400"
                          }`}
                        >
                          {new Date(msg.created_at).toLocaleTimeString([], {
                            hour: "2-digit",
                            minute: "2-digit",
                          })}
                        </p>
                      </div>
                    </div>
                  ))}

                  {/* Streaming response */}
                  {streamingContent && (
                    <div className="flex justify-start">
                      <div className="max-w-[85%] rounded-2xl px-4 py-3 bg-gray-100 text-gray-900">
                        <p className="text-sm whitespace-pre-wrap leading-relaxed">
                          {streamingContent}
                          <span className="inline-block w-2 h-4 bg-purple-500 ml-1 animate-pulse" />
                        </p>
                      </div>
                    </div>
                  )}

                  {/* Loading indicator */}
                  {loading && !streamingContent && (
                    <div className="flex justify-start">
                      <div className="bg-gray-100 rounded-2xl px-4 py-3">
                        <div className="flex gap-1">
                          <div
                            className="w-2 h-2 bg-purple-400 rounded-full animate-bounce"
                            style={{ animationDelay: "0ms" }}
                          />
                          <div
                            className="w-2 h-2 bg-purple-400 rounded-full animate-bounce"
                            style={{ animationDelay: "150ms" }}
                          />
                          <div
                            className="w-2 h-2 bg-purple-400 rounded-full animate-bounce"
                            style={{ animationDelay: "300ms" }}
                          />
                        </div>
                      </div>
                    </div>
                  )}
                </>
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Input */}
            <div className="border-t p-4">
              <form onSubmit={handleSubmit} className="flex gap-2">
                <Input
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="Ask about your health, cycle, or pregnancy..."
                  disabled={loading}
                  className="flex-1"
                />
                <Button
                  type="submit"
                  disabled={loading || !input.trim()}
                  className="bg-purple-600 hover:bg-purple-700 text-white"
                >
                  {loading ? "..." : "Send"}
                </Button>
              </form>
            </div>
          </CardContent>
        </Card>

        {/* Sidebar */}
        <div className="space-y-4">
          {/* Quick Suggestions */}
          <Card className="border-2 border-purple-100">
            <CardHeader>
              <CardTitle className="text-sm text-gray-900">Quick Questions</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              {suggestions.map((suggestion, index) => (
                <Button
                  key={index}
                  variant="outline"
                  size="sm"
                  className="w-full text-left justify-start text-xs h-auto py-2 px-3"
                  onClick={() => handleSuggestionClick(suggestion)}
                  disabled={loading}
                >
                  {suggestion}
                </Button>
              ))}
            </CardContent>
          </Card>

          {/* Features */}
          <Card className="border-2 border-pink-100 bg-pink-50">
            <CardHeader>
              <CardTitle className="text-sm text-gray-900">What I Can Help With</CardTitle>
            </CardHeader>
            <CardContent className="text-xs text-gray-600 space-y-2">
              <div className="flex items-center gap-2">
                <span>🔮</span>
                <span>Period predictions</span>
              </div>
              <div className="flex items-center gap-2">
                <span>📊</span>
                <span>Cycle pattern analysis</span>
              </div>
              <div className="flex items-center gap-2">
                <span>💡</span>
                <span>Symptom management tips</span>
              </div>
              <div className="flex items-center gap-2">
                <span>🤰</span>
                <span>Pregnancy support</span>
              </div>
              <div className="flex items-center gap-2">
                <span>😊</span>
                <span>Mood & wellness advice</span>
              </div>
            </CardContent>
          </Card>

          {/* Disclaimer */}
          <Card className="border-2 border-blue-100 bg-blue-50">
            <CardContent className="pt-4">
              <p className="text-xs text-blue-800">
                <strong>Note:</strong> I provide general health information and support.
                Always consult a healthcare provider for medical advice, diagnosis, or
                treatment.
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
