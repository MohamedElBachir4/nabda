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
import { logPeriod, startNewCycle } from "@/app/actions/tracking";

export default function PeriodTracker() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);
  const today = new Date().toISOString().split("T")[0];

  async function handleLogPeriod(formData: FormData) {
    setLoading(true);
    setError(null);
    setSuccess(false);

    const result = await logPeriod(formData);

    if (result?.error) {
      setError(result.error);
    } else {
      setSuccess(true);
      setTimeout(() => setSuccess(false), 3000);
    }

    setLoading(false);
  }

  async function handleStartCycle(formData: FormData) {
    setLoading(true);
    setError(null);
    setSuccess(false);

    const result = await startNewCycle(formData);

    if (result?.error) {
      setError(result.error);
    } else {
      setSuccess(true);
      setTimeout(() => setSuccess(false), 3000);
    }

    setLoading(false);
  }

  return (
    <div className="grid gap-6 md:grid-cols-2">
      <Card>
        <CardHeader>
          <CardTitle>Start New Cycle</CardTitle>
          <CardDescription>Log the first day of your period</CardDescription>
        </CardHeader>
        <CardContent>
          <form action={handleStartCycle} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="start_date">Start Date</Label>
              <Input
                id="start_date"
                name="start_date"
                type="date"
                defaultValue={today}
                max={today}
                required
                disabled={loading}
              />
            </div>

            <Button type="submit" className="w-full" disabled={loading}>
              {loading ? "Starting..." : "Start New Cycle"}
            </Button>
          </form>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Log Daily Flow</CardTitle>
          <CardDescription>Track your flow intensity for today</CardDescription>
        </CardHeader>
        <CardContent>
          <form action={handleLogPeriod} className="space-y-4">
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
              <Label htmlFor="flow_intensity">Flow Intensity</Label>
              <Select name="flow_intensity" required disabled={loading}>
                <SelectTrigger>
                  <SelectValue placeholder="Select intensity" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="spotting">Spotting</SelectItem>
                  <SelectItem value="light">Light</SelectItem>
                  <SelectItem value="medium">Medium</SelectItem>
                  <SelectItem value="heavy">Heavy</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="notes">Notes (optional)</Label>
              <Textarea
                id="notes"
                name="notes"
                placeholder="Any additional notes..."
                disabled={loading}
              />
            </div>

            <Button type="submit" className="w-full" disabled={loading}>
              {loading ? "Logging..." : "Log Flow"}
            </Button>
          </form>
        </CardContent>
      </Card>

      {error && (
        <div className="md:col-span-2 p-4 text-sm text-red-600 bg-red-50 rounded-md">
          {error}
        </div>
      )}

      {success && (
        <div className="md:col-span-2 p-4 text-sm text-green-600 bg-green-50 rounded-md">
          Successfully logged!
        </div>
      )}
    </div>
  );
}
