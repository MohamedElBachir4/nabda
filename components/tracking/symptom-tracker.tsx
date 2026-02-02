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
import { logSymptom } from "@/app/actions/tracking";

const symptoms = [
  { value: "cramps", label: "Cramps" },
  { value: "headache", label: "Headache" },
  { value: "bloating", label: "Bloating" },
  { value: "acne", label: "Acne" },
  { value: "breast_tenderness", label: "Breast Tenderness" },
  { value: "fatigue", label: "Fatigue" },
  { value: "nausea", label: "Nausea" },
  { value: "back_pain", label: "Back Pain" },
  { value: "food_cravings", label: "Food Cravings" },
  { value: "insomnia", label: "Insomnia" },
  { value: "dizziness", label: "Dizziness" },
  { value: "hot_flashes", label: "Hot Flashes" },
];

export default function SymptomTracker() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);
  const [severity, setSeverity] = useState(3);
  const today = new Date().toISOString().split("T")[0];

  async function handleSubmit(formData: FormData) {
    setLoading(true);
    setError(null);
    setSuccess(false);

    const result = await logSymptom(formData);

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
          <CardTitle>Log Symptoms</CardTitle>
          <CardDescription>
            Track symptoms to identify patterns and triggers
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
              <Label htmlFor="symptom">Symptom</Label>
              <Select name="symptom" required disabled={loading}>
                <SelectTrigger>
                  <SelectValue placeholder="Select a symptom" />
                </SelectTrigger>
                <SelectContent>
                  {symptoms.map((symptom) => (
                    <SelectItem key={symptom.value} value={symptom.value}>
                      {symptom.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="severity">Severity: {severity} / 5</Label>
              <input
                id="severity"
                name="severity"
                type="range"
                min="1"
                max="5"
                value={severity}
                onChange={(e) => setSeverity(parseInt(e.target.value))}
                className="w-full h-2 bg-pink-200 rounded-lg appearance-none cursor-pointer accent-pink-600"
                disabled={loading}
                required
              />
              <div className="flex justify-between text-xs text-muted-foreground">
                <span>Mild</span>
                <span>Severe</span>
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="notes">Notes (optional)</Label>
              <Textarea
                id="notes"
                name="notes"
                placeholder="Any additional details..."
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
                Symptom logged successfully!
              </div>
            )}

            <Button type="submit" className="w-full" disabled={loading}>
              {loading ? "Logging..." : "Log Symptom"}
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
