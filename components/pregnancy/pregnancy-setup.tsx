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
import { createPregnancy } from "@/app/actions/pregnancy";

export default function PregnancySetup() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [calculatedDueDate, setCalculatedDueDate] = useState<string>("");

  // Calculate due date from last period (280 days from LMP)
  function calculateDueDate(lmpDate: string) {
    const lmp = new Date(lmpDate);
    const dueDate = new Date(lmp.getTime() + 280 * 24 * 60 * 60 * 1000);
    return dueDate.toISOString().split("T")[0];
  }

  function handleLMPChange(e: React.ChangeEvent<HTMLInputElement>) {
    const lmpDate = e.target.value;
    if (lmpDate) {
      setCalculatedDueDate(calculateDueDate(lmpDate));
    }
  }

  async function handleSubmit(formData: FormData) {
    setLoading(true);
    setError(null);

    const result = await createPregnancy(formData);

    if (result?.error) {
      setError(result.error);
    }

    setLoading(false);
  }

  const today = new Date().toISOString().split("T")[0];

  return (
    <Card className="max-w-2xl mx-auto border-2 border-purple-100">
      <CardHeader className="text-center">
        <div className="w-20 h-20 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
          <span className="text-4xl">🤰</span>
        </div>
        <CardTitle className="text-2xl text-gray-900">
          Start Tracking Your Pregnancy
        </CardTitle>
        <CardDescription className="text-gray-600">
          Enter your due date or last menstrual period to begin
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form action={handleSubmit} className="space-y-6">
          <div className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="lmp">Last Menstrual Period (optional)</Label>
              <Input
                id="lmp"
                type="date"
                max={today}
                onChange={handleLMPChange}
                disabled={loading}
              />
              <p className="text-xs text-gray-500">
                We&apos;ll calculate your due date automatically
              </p>
            </div>

            <div className="relative">
              <div className="absolute inset-0 flex items-center">
                <span className="w-full border-t border-gray-200" />
              </div>
              <div className="relative flex justify-center text-xs uppercase">
                <span className="bg-white px-2 text-gray-500">Or enter due date directly</span>
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="due_date">Due Date *</Label>
              <Input
                id="due_date"
                name="due_date"
                type="date"
                required
                value={calculatedDueDate}
                onChange={(e) => setCalculatedDueDate(e.target.value)}
                min={today}
                disabled={loading}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="conception_date">Conception Date (optional)</Label>
              <Input
                id="conception_date"
                name="conception_date"
                type="date"
                max={today}
                disabled={loading}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="notes">Notes (optional)</Label>
              <Textarea
                id="notes"
                name="notes"
                placeholder="Any additional notes about your pregnancy..."
                disabled={loading}
              />
            </div>
          </div>

          {error && (
            <div className="p-4 text-sm text-red-600 bg-red-50 rounded-md">
              {error}
            </div>
          )}

          <Button
            type="submit"
            className="w-full bg-purple-600 hover:bg-purple-700 text-white"
            disabled={loading || !calculatedDueDate}
          >
            {loading ? "Setting up..." : "Start Pregnancy Tracking"}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}
