"use client";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

interface Cycle {
  id: string;
  start_date: string;
  end_date: string | null;
  cycle_length: number | null;
}

interface CycleChartProps {
  cycles: Cycle[];
}

export default function CycleChart({ cycles }: CycleChartProps) {
  const completedCycles = cycles.filter((c) => c.cycle_length).slice(-12);

  if (completedCycles.length === 0) {
    return (
      <Card className="border-2 border-blue-100">
        <CardHeader>
          <CardTitle className="text-xl text-gray-900">Cycle Length History</CardTitle>
          <CardDescription>Track your cycle length over time</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="text-center py-8">
            <p className="text-gray-500">
              Complete at least one full cycle to see your history
            </p>
          </div>
        </CardContent>
      </Card>
    );
  }

  const maxLength = Math.max(...completedCycles.map((c) => c.cycle_length || 0));
  const minLength = Math.min(...completedCycles.map((c) => c.cycle_length || 0));
  const avgLength =
    completedCycles.reduce((sum, c) => sum + (c.cycle_length || 0), 0) /
    completedCycles.length;

  return (
    <Card className="border-2 border-blue-100">
      <CardHeader>
        <CardTitle className="text-xl text-gray-900">Cycle Length History</CardTitle>
        <CardDescription>
          Last {completedCycles.length} cycles (avg: {Math.round(avgLength)} days)
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {/* Chart */}
          <div className="flex items-end gap-2 h-48">
            {completedCycles.map((cycle, index) => {
              const length = cycle.cycle_length || 0;
              const heightPercent = (length / (maxLength + 5)) * 100;
              const isNormal = length >= 24 && length <= 38;

              return (
                <div
                  key={cycle.id}
                  className="flex-1 flex flex-col items-center"
                >
                  <span className="text-xs text-gray-500 mb-1">{length}</span>
                  <div
                    className={`w-full rounded-t transition-all ${
                      isNormal
                        ? "bg-gradient-to-t from-blue-500 to-blue-400"
                        : "bg-gradient-to-t from-orange-500 to-orange-400"
                    }`}
                    style={{ height: `${heightPercent}%` }}
                  />
                  <span className="text-xs text-gray-400 mt-1">
                    {new Date(cycle.start_date).toLocaleDateString("en-US", {
                      month: "short",
                    })}
                  </span>
                </div>
              );
            })}
          </div>

          {/* Reference lines */}
          <div className="flex items-center justify-between text-xs text-gray-500 pt-2 border-t">
            <span>Normal range: 24-38 days</span>
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-1">
                <div className="w-3 h-3 rounded bg-blue-500" />
                <span>Normal</span>
              </div>
              <div className="flex items-center gap-1">
                <div className="w-3 h-3 rounded bg-orange-500" />
                <span>Outside range</span>
              </div>
            </div>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-4 pt-4">
            <div className="text-center p-3 bg-blue-50 rounded-lg">
              <p className="text-2xl font-bold text-blue-600">{minLength}</p>
              <p className="text-xs text-gray-600">Shortest</p>
            </div>
            <div className="text-center p-3 bg-purple-50 rounded-lg">
              <p className="text-2xl font-bold text-purple-600">
                {Math.round(avgLength)}
              </p>
              <p className="text-xs text-gray-600">Average</p>
            </div>
            <div className="text-center p-3 bg-pink-50 rounded-lg">
              <p className="text-2xl font-bold text-pink-600">{maxLength}</p>
              <p className="text-xs text-gray-600">Longest</p>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
