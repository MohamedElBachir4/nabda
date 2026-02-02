"use client";

import { useState } from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { logMood } from "@/app/actions/tracking";

const moods = [
  { value: "happy", label: "😊 Happy", emoji: "😊" },
  { value: "sad", label: "😢 Sad", emoji: "😢" },
  { value: "anxious", label: "😰 Anxious", emoji: "😰" },
  { value: "irritable", label: "😤 Irritable", emoji: "😤" },
  { value: "energetic", label: "⚡ Energetic", emoji: "⚡" },
  { value: "tired", label: "😴 Tired", emoji: "😴" },
  { value: "calm", label: "😌 Calm", emoji: "😌" },
  { value: "stressed", label: "😫 Stressed", emoji: "😫" },
];

export default function MoodTracker() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);
  const [intensity, setIntensity] = useState(3);
  const today = new Date().toISOString().split("T")[0];

  async function handleSubmit(formData: FormData) {
    setLoading(true);
    setError(null);
    setSuccess(false);

    const result = await logMood(formData);

    if (result?.error) {
      setError(result.error);
    } else {
      setSuccess(true);
      setTimeout(() => setSuccess(false), 3000);
    }

    setLoading(false);
  }

  return (
    <div className="max-w-2xl mx-auto">
      <Card>
        <CardHeader>
          <CardTitle>How are you feeling?</CardTitle>
          <CardDescription>
            Track your mood to identify patterns
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form action={handleSubmit} className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="log_date">Date</Label>
              <Input
                id="log_date"
                name="log_date"
                type="date"
                defaultValue={today}
                max={today}
                required
                disabled={loading}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="mood">Mood</Label>
              <Select name="mood" required disabled={loading}>
                <SelectTrigger>
                  <SelectValue placeholder="Select your mood" />
                </SelectTrigger>
                <SelectContent>
                  {moods.map((mood) => (
                    <SelectItem key={mood.value} value={mood.value}>
                      {mood.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="intensity">Intensity: {intensity} / 5</Label>
              <input
                id="intensity"
                name="intensity"
                type="range"
                min="1"
                max="5"
                value={intensity}
                onChange={(e) => setIntensity(parseInt(e.target.value))}
                className="w-full h-2 bg-purple-200 rounded-lg appearance-none cursor-pointer accent-purple-600"
                disabled={loading}
                required
              />
              <div className="flex justify-between text-xs text-muted-foreground">
                <span>Mild</span>
                <span>Strong</span>
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="notes">Notes (optional)</Label>
              <Textarea
                id="notes"
                name="notes"
                placeholder="What's on your mind?"
                disabled={loading}
              />
            </div>

            {error && (
              <div className="p-3 text-sm text-red-600 bg-red-50 rounded-md">
                {error}
              </div>
            )}

            {success && (
              <div className="p-3 text-sm text-green-600 bg-green-50 rounded-md">
                Mood logged successfully!
              </div>
            )}

            <Button type="submit" className="w-full" disabled={loading}>
              {loading ? "Logging..." : "Log Mood"}
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
