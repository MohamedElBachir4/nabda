"use client";

import { useState, useEffect } from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { logContraction, updateContraction } from "@/app/actions/pregnancy";

interface Contraction {
  id: string;
  start_time: string;
  end_time: string | null;
  duration_seconds: number | null;
  intensity: number | null;
  notes: string | null;
  created_at: string;
}

interface ContractionTimerProps {
  pregnancyId: string;
  recentContractions: Contraction[];
}

export default function ContractionTimer({
  pregnancyId,
  recentContractions,
}: ContractionTimerProps) {
  const [isActive, setIsActive] = useState(false);
  const [startTime, setStartTime] = useState<Date | null>(null);
  const [duration, setDuration] = useState(0);
  const [intensity, setIntensity] = useState<string>("");
  const [saving, setSaving] = useState(false);
  const [currentContractionId, setCurrentContractionId] = useState<string | null>(null);

  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isActive && startTime) {
      interval = setInterval(() => {
        setDuration(Math.floor((Date.now() - startTime.getTime()) / 1000));
      }, 100);
    }
    return () => clearInterval(interval);
  }, [isActive, startTime]);

  async function startContraction() {
    const now = new Date();
    setStartTime(now);
    setIsActive(true);
    setDuration(0);
    setIntensity("");

    // Log the start immediately
    const formData = new FormData();
    formData.append("pregnancy_id", pregnancyId);
    formData.append("start_time", now.toISOString());

    const result = await logContraction(formData);
    if (!result.error) {
      // We'd need to get the ID from the response
      // For now, we'll update on stop
    }
  }

  async function stopContraction() {
    setSaving(true);
    const endTime = new Date();

    if (startTime) {
      // Create the complete contraction record
      const formData = new FormData();
      formData.append("pregnancy_id", pregnancyId);
      formData.append("start_time", startTime.toISOString());
      formData.append("end_time", endTime.toISOString());
      if (intensity) {
        formData.append("intensity", intensity);
      }

      await logContraction(formData);
    }

    setIsActive(false);
    setStartTime(null);
    setDuration(0);
    setSaving(false);
  }

  function formatDuration(seconds: number) {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    const tenths = Math.floor((seconds % 1) * 10);
    return `${mins}:${secs.toString().padStart(2, "0")}`;
  }

  function formatTimeBetween(prev: Contraction, current: Contraction) {
    if (!prev.start_time || !current.start_time) return null;
    const diff = new Date(prev.start_time).getTime() - new Date(current.start_time).getTime();
    const mins = Math.floor(Math.abs(diff) / (1000 * 60));
    return mins;
  }

  // Calculate averages
  const completedContractions = recentContractions.filter(c => c.duration_seconds);
  const avgDuration = completedContractions.length > 0
    ? Math.round(completedContractions.reduce((sum, c) => sum + (c.duration_seconds || 0), 0) / completedContractions.length)
    : 0;

  const intervals: number[] = [];
  for (let i = 0; i < recentContractions.length - 1; i++) {
    const interval = formatTimeBetween(recentContractions[i], recentContractions[i + 1]);
    if (interval) intervals.push(interval);
  }
  const avgInterval = intervals.length > 0
    ? Math.round(intervals.reduce((a, b) => a + b, 0) / intervals.length)
    : 0;

  return (
    <div className="grid gap-6 lg:grid-cols-2">
      {/* Timer */}
      <Card className="border-2 border-purple-100">
        <CardHeader className="text-center">
          <CardTitle className="text-2xl text-gray-900">Timer</CardTitle>
          <CardDescription>
            Press when contraction starts and stops
          </CardDescription>
        </CardHeader>
        <CardContent className="text-center space-y-6">
          {/* Duration Display */}
          <div
            className={`text-7xl font-mono py-8 rounded-2xl transition-colors ${
              isActive
                ? "bg-gradient-to-br from-purple-100 to-pink-100 text-purple-700"
                : "bg-gray-100 text-gray-400"
            }`}
          >
            {formatDuration(duration)}
          </div>

          {/* Intensity Selector (when active) */}
          {isActive && (
            <div className="space-y-2">
              <label className="text-sm font-medium text-gray-700">
                Intensity (optional)
              </label>
              <Select value={intensity} onValueChange={setIntensity}>
                <SelectTrigger className="w-full">
                  <SelectValue placeholder="Rate intensity 1-10" />
                </SelectTrigger>
                <SelectContent>
                  {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((i) => (
                    <SelectItem key={i} value={String(i)}>
                      {i} - {i <= 3 ? "Mild" : i <= 6 ? "Moderate" : i <= 8 ? "Strong" : "Very Strong"}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          )}

          {/* Control Button */}
          <Button
            onClick={isActive ? stopContraction : startContraction}
            disabled={saving}
            className={`w-48 h-48 rounded-full text-2xl font-bold transition-all transform active:scale-95 ${
              isActive
                ? "bg-red-500 hover:bg-red-600 text-white"
                : "bg-gradient-to-br from-purple-500 to-pink-600 hover:from-purple-600 hover:to-pink-700 text-white"
            }`}
          >
            {saving ? "Saving..." : isActive ? "STOP" : "START"}
          </Button>

          <p className="text-gray-600">
            {isActive
              ? "Press STOP when contraction ends"
              : "Press START when contraction begins"}
          </p>
        </CardContent>
      </Card>

      {/* Stats & History */}
      <div className="space-y-6">
        {/* Stats */}
        <Card className="border-2 border-purple-100">
          <CardHeader>
            <CardTitle className="text-xl text-gray-900">Session Summary</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-3 gap-4 text-center">
              <div className="p-4 bg-purple-50 rounded-lg">
                <p className="text-3xl font-bold text-purple-600">
                  {recentContractions.length}
                </p>
                <p className="text-sm text-gray-600">Total</p>
              </div>
              <div className="p-4 bg-pink-50 rounded-lg">
                <p className="text-3xl font-bold text-pink-600">
                  {avgDuration}s
                </p>
                <p className="text-sm text-gray-600">Avg Duration</p>
              </div>
              <div className="p-4 bg-blue-50 rounded-lg">
                <p className="text-3xl font-bold text-blue-600">
                  {avgInterval}m
                </p>
                <p className="text-sm text-gray-600">Avg Interval</p>
              </div>
            </div>

            {/* 5-1-1 Rule Alert */}
            {avgDuration >= 60 && avgInterval <= 5 && completedContractions.length >= 5 && (
              <div className="mt-4 p-4 bg-red-50 border border-red-200 rounded-lg">
                <p className="text-red-700 font-semibold">
                  Your contractions may indicate active labor!
                </p>
                <p className="text-sm text-red-600 mt-1">
                  The 5-1-1 rule: Contractions 5 minutes apart, lasting 1 minute, for 1 hour. Consider calling your healthcare provider.
                </p>
              </div>
            )}
          </CardContent>
        </Card>

        {/* History */}
        <Card className="border-2 border-purple-100">
          <CardHeader>
            <CardTitle className="text-xl text-gray-900">Recent Contractions</CardTitle>
          </CardHeader>
          <CardContent>
            {recentContractions.length > 0 ? (
              <div className="space-y-2 max-h-80 overflow-y-auto">
                {recentContractions.map((contraction, index) => {
                  const interval = index < recentContractions.length - 1
                    ? formatTimeBetween(contraction, recentContractions[index + 1])
                    : null;

                  return (
                    <div key={contraction.id}>
                      <div className="flex items-center justify-between p-3 bg-purple-50 rounded-lg">
                        <div>
                          <p className="font-medium text-gray-900">
                            {new Date(contraction.start_time).toLocaleTimeString("en-US", {
                              hour: "numeric",
                              minute: "2-digit",
                            })}
                          </p>
                          {contraction.intensity && (
                            <p className="text-xs text-gray-500">
                              Intensity: {contraction.intensity}/10
                            </p>
                          )}
                        </div>
                        <div className="text-right">
                          <span
                            className={`px-2 py-1 rounded-full text-sm font-medium ${
                              (contraction.duration_seconds || 0) >= 60
                                ? "bg-purple-200 text-purple-800"
                                : "bg-gray-200 text-gray-700"
                            }`}
                          >
                            {contraction.duration_seconds
                              ? `${contraction.duration_seconds}s`
                              : "In progress"}
                          </span>
                        </div>
                      </div>
                      {interval !== null && (
                        <div className="text-center py-1">
                          <span className="text-xs text-gray-400">
                            {interval} min apart
                          </span>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            ) : (
              <div className="text-center py-8">
                <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-3">
                  <span className="text-xl">⏱️</span>
                </div>
                <p className="text-gray-600">No contractions recorded</p>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Info */}
        <Card className="border-2 border-blue-100 bg-blue-50">
          <CardContent className="pt-6">
            <h4 className="font-semibold text-blue-900 mb-2">When to Go to Hospital</h4>
            <ul className="text-sm text-blue-800 space-y-1">
              <li>• <strong>5-1-1 Rule:</strong> Contractions every 5 min, lasting 1 min, for 1 hour</li>
              <li>• Water breaks or you notice fluid leaking</li>
              <li>• Decreased baby movement</li>
              <li>• Heavy bleeding</li>
            </ul>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
