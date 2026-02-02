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
import { logPregnancyWeight } from "@/app/actions/pregnancy";

interface WeightRecord {
  id: string;
  date: string;
  weight_kg: number;
  week: number | null;
  notes: string | null;
  created_at: string;
}

interface WeightTrackerProps {
  pregnancyId: string;
  currentWeek: number;
  weights: WeightRecord[];
}

export default function WeightTracker({
  pregnancyId,
  currentWeek,
  weights,
}: WeightTrackerProps) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);

  const today = new Date().toISOString().split("T")[0];

  async function handleSubmit(formData: FormData) {
    setLoading(true);
    setError(null);
    setSuccess(false);

    formData.append("pregnancy_id", pregnancyId);
    const result = await logPregnancyWeight(formData);

    if (result?.error) {
      setError(result.error);
    } else {
      setSuccess(true);
      setTimeout(() => setSuccess(false), 3000);
    }

    setLoading(false);
  }

  // Calculate stats
  const firstWeight = weights[0]?.weight_kg;
  const lastWeight = weights[weights.length - 1]?.weight_kg;
  const totalGain = firstWeight && lastWeight ? (lastWeight - firstWeight).toFixed(1) : null;

  // Recommended weight gain based on starting BMI (simplified)
  const getRecommendedGain = (week: number) => {
    // General recommendation: 0.5-2 kg in first trimester, 0.5 kg per week after
    if (week <= 12) return { min: 0.5, max: 2 };
    const additionalWeeks = week - 12;
    return {
      min: 0.5 + additionalWeeks * 0.35,
      max: 2 + additionalWeeks * 0.5,
    };
  };

  const recommended = getRecommendedGain(currentWeek);

  return (
    <div className="grid gap-6 lg:grid-cols-3">
      {/* Log Weight */}
      <Card className="border-2 border-blue-100 lg:col-span-1">
        <CardHeader>
          <CardTitle className="text-xl text-gray-900">Log Weight</CardTitle>
          <CardDescription>Week {currentWeek} of your pregnancy</CardDescription>
        </CardHeader>
        <CardContent>
          <form action={handleSubmit} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="date">Date</Label>
              <Input
                id="date"
                name="date"
                type="date"
                defaultValue={today}
                max={today}
                required
                disabled={loading}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="weight_kg">Weight (kg)</Label>
              <Input
                id="weight_kg"
                name="weight_kg"
                type="number"
                step="0.1"
                min="30"
                max="200"
                placeholder="e.g., 65.5"
                required
                disabled={loading}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="notes">Notes (optional)</Label>
              <Textarea
                id="notes"
                name="notes"
                placeholder="Any observations..."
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
                Weight logged successfully!
              </div>
            )}

            <Button
              type="submit"
              className="w-full bg-blue-600 hover:bg-blue-700 text-white"
              disabled={loading}
            >
              {loading ? "Saving..." : "Log Weight"}
            </Button>
          </form>
        </CardContent>
      </Card>

      {/* Stats & Chart */}
      <Card className="border-2 border-blue-100 lg:col-span-2">
        <CardHeader>
          <CardTitle className="text-xl text-gray-900">Weight Progress</CardTitle>
          <CardDescription>Track your pregnancy weight gain</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Summary Stats */}
          <div className="grid grid-cols-3 gap-4">
            <div className="text-center p-4 bg-blue-50 rounded-lg">
              <p className="text-sm text-gray-600">Starting Weight</p>
              <p className="text-2xl font-bold text-blue-600">
                {firstWeight ? `${firstWeight} kg` : "—"}
              </p>
            </div>
            <div className="text-center p-4 bg-purple-50 rounded-lg">
              <p className="text-sm text-gray-600">Current Weight</p>
              <p className="text-2xl font-bold text-purple-600">
                {lastWeight ? `${lastWeight} kg` : "—"}
              </p>
            </div>
            <div className="text-center p-4 bg-green-50 rounded-lg">
              <p className="text-sm text-gray-600">Total Gain</p>
              <p className="text-2xl font-bold text-green-600">
                {totalGain ? `${totalGain} kg` : "—"}
              </p>
            </div>
          </div>

          {/* Recommended Range */}
          <div className="p-4 bg-gray-50 rounded-lg">
            <p className="text-sm text-gray-600 mb-2">
              Recommended total gain by week {currentWeek}:
            </p>
            <p className="font-semibold text-gray-900">
              {recommended.min.toFixed(1)} - {recommended.max.toFixed(1)} kg
            </p>
            {totalGain && (
              <p className={`text-sm mt-2 ${
                parseFloat(totalGain) >= recommended.min && parseFloat(totalGain) <= recommended.max
                  ? "text-green-600"
                  : "text-orange-600"
              }`}>
                {parseFloat(totalGain) >= recommended.min && parseFloat(totalGain) <= recommended.max
                  ? "You're within the recommended range!"
                  : "Your gain is outside the typical range. Consult your healthcare provider."}
              </p>
            )}
          </div>

          {/* Weight Chart (Simple visual representation) */}
          {weights.length > 0 && (
            <div className="space-y-2">
              <h4 className="font-medium text-gray-900">Weight History</h4>
              <div className="space-y-2">
                {weights.slice(-10).map((w, index) => {
                  const minWeight = Math.min(...weights.map(w => w.weight_kg));
                  const maxWeight = Math.max(...weights.map(w => w.weight_kg));
                  const range = maxWeight - minWeight || 1;
                  const percentage = ((w.weight_kg - minWeight) / range) * 100;

                  return (
                    <div key={w.id} className="flex items-center gap-3">
                      <span className="text-xs text-gray-500 w-20">
                        {new Date(w.date).toLocaleDateString("en-US", {
                          month: "short",
                          day: "numeric",
                        })}
                      </span>
                      <div className="flex-1 h-6 bg-gray-100 rounded-full overflow-hidden">
                        <div
                          className="h-full bg-gradient-to-r from-blue-400 to-purple-500 rounded-full transition-all"
                          style={{ width: `${Math.max(20, percentage)}%` }}
                        />
                      </div>
                      <span className="text-sm font-medium text-gray-900 w-16 text-right">
                        {w.weight_kg} kg
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {weights.length === 0 && (
            <div className="text-center py-8">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">⚖️</span>
              </div>
              <p className="text-gray-600 mb-2">No weight records yet</p>
              <p className="text-sm text-gray-500">
                Log your first weight to start tracking
              </p>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Weight History List */}
      {weights.length > 0 && (
        <Card className="border-2 border-blue-100 lg:col-span-3">
          <CardHeader>
            <CardTitle className="text-xl text-gray-900">All Records</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="text-left text-sm text-gray-500 border-b">
                    <th className="pb-2">Date</th>
                    <th className="pb-2">Week</th>
                    <th className="pb-2">Weight</th>
                    <th className="pb-2">Change</th>
                    <th className="pb-2">Notes</th>
                  </tr>
                </thead>
                <tbody>
                  {[...weights].reverse().map((w, index, arr) => {
                    const prevWeight = arr[index + 1]?.weight_kg;
                    const change = prevWeight
                      ? (w.weight_kg - prevWeight).toFixed(1)
                      : null;

                    return (
                      <tr key={w.id} className="border-b border-gray-100">
                        <td className="py-3">
                          {new Date(w.date).toLocaleDateString("en-US", {
                            month: "short",
                            day: "numeric",
                            year: "numeric",
                          })}
                        </td>
                        <td className="py-3">{w.week ? `Week ${w.week}` : "—"}</td>
                        <td className="py-3 font-medium">{w.weight_kg} kg</td>
                        <td className="py-3">
                          {change && (
                            <span
                              className={`text-sm ${
                                parseFloat(change) > 0
                                  ? "text-green-600"
                                  : parseFloat(change) < 0
                                    ? "text-red-600"
                                    : "text-gray-500"
                              }`}
                            >
                              {parseFloat(change) > 0 ? "+" : ""}
                              {change} kg
                            </span>
                          )}
                        </td>
                        <td className="py-3 text-sm text-gray-500">{w.notes || "—"}</td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Info Card */}
      <Card className="border-2 border-green-100 bg-green-50 lg:col-span-3">
        <CardContent className="pt-6">
          <h4 className="font-semibold text-green-900 mb-3">
            Healthy Weight Gain Guidelines
          </h4>
          <div className="grid md:grid-cols-2 gap-4 text-sm text-green-800">
            <div>
              <p className="font-medium mb-2">Based on pre-pregnancy BMI:</p>
              <ul className="space-y-1">
                <li>• Underweight (BMI &lt;18.5): 12.5-18 kg total</li>
                <li>• Normal (BMI 18.5-24.9): 11.5-16 kg total</li>
                <li>• Overweight (BMI 25-29.9): 7-11.5 kg total</li>
                <li>• Obese (BMI &gt;30): 5-9 kg total</li>
              </ul>
            </div>
            <div>
              <p className="font-medium mb-2">General pattern:</p>
              <ul className="space-y-1">
                <li>• First trimester: 0.5-2 kg total</li>
                <li>• Second & third trimester: ~0.5 kg per week</li>
                <li>• Weight may fluctuate due to water retention</li>
                <li>• Discuss concerns with your healthcare provider</li>
              </ul>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
