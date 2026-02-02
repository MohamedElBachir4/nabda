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
import { Textarea } from "@/components/ui/textarea";
import { logKickCount } from "@/app/actions/pregnancy";

interface KickSession {
  id: string;
  date: string;
  count: number;
  time_to_ten_kicks: number | null;
  start_time: string | null;
  end_time: string | null;
  notes: string | null;
  created_at: string;
}

interface KickCounterProps {
  pregnancyId: string;
  recentSessions: KickSession[];
}

export default function KickCounter({
  pregnancyId,
  recentSessions,
}: KickCounterProps) {
  const [count, setCount] = useState(0);
  const [isTracking, setIsTracking] = useState(false);
  const [startTime, setStartTime] = useState<Date | null>(null);
  const [elapsedTime, setElapsedTime] = useState(0);
  const [notes, setNotes] = useState("");
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isTracking && startTime) {
      interval = setInterval(() => {
        setElapsedTime(Math.floor((Date.now() - startTime.getTime()) / 1000));
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [isTracking, startTime]);

  function startSession() {
    setIsTracking(true);
    setStartTime(new Date());
    setCount(0);
    setElapsedTime(0);
    setSaved(false);
  }

  function recordKick() {
    if (!isTracking) {
      startSession();
    }
    setCount((c) => c + 1);
  }

  async function endSession() {
    setSaving(true);
    const endTime = new Date();
    const timeToTenKicks = count >= 10 ? Math.floor(elapsedTime / 60) : null;

    const formData = new FormData();
    formData.append("pregnancy_id", pregnancyId);
    formData.append("count", String(count));
    if (timeToTenKicks !== null) {
      formData.append("time_to_ten_kicks", String(timeToTenKicks));
    }
    if (startTime) {
      formData.append("start_time", startTime.toISOString());
    }
    formData.append("end_time", endTime.toISOString());
    if (notes) {
      formData.append("notes", notes);
    }

    await logKickCount(formData);

    setIsTracking(false);
    setSaving(false);
    setSaved(true);
    setNotes("");
  }

  function resetSession() {
    setIsTracking(false);
    setStartTime(null);
    setCount(0);
    setElapsedTime(0);
    setNotes("");
    setSaved(false);
  }

  function formatTime(seconds: number) {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`;
  }

  return (
    <div className="grid gap-6 lg:grid-cols-2">
      {/* Counter */}
      <Card className="border-2 border-pink-100">
        <CardHeader className="text-center">
          <CardTitle className="text-2xl text-gray-900">
            {isTracking ? "Tracking Session" : "Start a Session"}
          </CardTitle>
          <CardDescription>
            {isTracking
              ? "Tap the button each time you feel a kick"
              : "Track 10 kicks in a set time period"}
          </CardDescription>
        </CardHeader>
        <CardContent className="text-center space-y-6">
          {/* Timer */}
          {isTracking && (
            <div className="text-4xl font-mono text-purple-600">
              {formatTime(elapsedTime)}
            </div>
          )}

          {/* Kick Button */}
          <Button
            onClick={recordKick}
            className={`w-40 h-40 rounded-full text-6xl transition-all transform active:scale-95 ${
              count >= 10
                ? "bg-green-500 hover:bg-green-600"
                : "bg-gradient-to-br from-pink-500 to-purple-600 hover:from-pink-600 hover:to-purple-700"
            }`}
          >
            👣
          </Button>

          {/* Count Display */}
          <div>
            <p className="text-6xl font-bold text-gray-900">{count}</p>
            <p className="text-lg text-gray-600">kicks recorded</p>
          </div>

          {/* Status Message */}
          {count >= 10 && isTracking && (
            <div className="p-4 bg-green-50 border border-green-200 rounded-lg">
              <p className="text-green-700 font-medium">
                Great! You&apos;ve reached 10 kicks in {formatTime(elapsedTime)}
              </p>
            </div>
          )}

          {/* Notes */}
          {isTracking && (
            <div className="text-left">
              <Textarea
                placeholder="Add notes about baby's movement patterns..."
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                className="mt-4"
              />
            </div>
          )}

          {/* Action Buttons */}
          <div className="flex gap-3 justify-center">
            {isTracking ? (
              <>
                <Button
                  onClick={endSession}
                  disabled={saving || count === 0}
                  className="bg-purple-600 hover:bg-purple-700 text-white"
                >
                  {saving ? "Saving..." : "End & Save Session"}
                </Button>
                <Button variant="outline" onClick={resetSession}>
                  Cancel
                </Button>
              </>
            ) : (
              <Button
                onClick={startSession}
                className="bg-pink-600 hover:bg-pink-700 text-white"
              >
                Start New Session
              </Button>
            )}
          </div>

          {saved && (
            <div className="p-4 bg-green-50 border border-green-200 rounded-lg">
              <p className="text-green-700">Session saved successfully!</p>
            </div>
          )}
        </CardContent>
      </Card>

      {/* History */}
      <Card className="border-2 border-pink-100">
        <CardHeader>
          <CardTitle className="text-2xl text-gray-900">Recent Sessions</CardTitle>
          <CardDescription>Your kick count history</CardDescription>
        </CardHeader>
        <CardContent>
          {recentSessions.length > 0 ? (
            <div className="space-y-3">
              {recentSessions.map((session) => (
                <div
                  key={session.id}
                  className="p-4 bg-pink-50 rounded-lg border border-pink-100"
                >
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-semibold text-gray-900">
                      {new Date(session.created_at).toLocaleDateString("en-US", {
                        weekday: "short",
                        month: "short",
                        day: "numeric",
                      })}
                    </span>
                    <span
                      className={`px-2 py-1 rounded-full text-sm font-medium ${
                        session.count >= 10
                          ? "bg-green-100 text-green-700"
                          : "bg-purple-100 text-purple-700"
                      }`}
                    >
                      {session.count} kicks
                    </span>
                  </div>
                  {session.time_to_ten_kicks && (
                    <p className="text-sm text-gray-600">
                      Reached 10 kicks in {session.time_to_ten_kicks} minutes
                    </p>
                  )}
                  {session.start_time && session.end_time && (
                    <p className="text-xs text-gray-500 mt-1">
                      {new Date(session.start_time).toLocaleTimeString("en-US", {
                        hour: "numeric",
                        minute: "2-digit",
                      })}{" "}
                      -{" "}
                      {new Date(session.end_time).toLocaleTimeString("en-US", {
                        hour: "numeric",
                        minute: "2-digit",
                      })}
                    </p>
                  )}
                  {session.notes && (
                    <p className="text-sm text-gray-600 mt-2 italic">
                      &quot;{session.notes}&quot;
                    </p>
                  )}
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-8">
              <div className="w-16 h-16 bg-pink-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">👣</span>
              </div>
              <p className="text-gray-600 mb-2">No kick sessions yet</p>
              <p className="text-sm text-gray-500">
                Start tracking to see your history here
              </p>
            </div>
          )}

          {/* Info Card */}
          <div className="mt-6 p-4 bg-blue-50 border border-blue-200 rounded-lg">
            <h4 className="font-semibold text-blue-900 mb-2">Why Track Kicks?</h4>
            <ul className="text-sm text-blue-800 space-y-1">
              <li>• Most healthy babies kick at least 10 times in 2 hours</li>
              <li>• Best times to count: after meals or in the evening</li>
              <li>• Contact your doctor if movements decrease significantly</li>
            </ul>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
