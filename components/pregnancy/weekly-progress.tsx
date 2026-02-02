"use client";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

interface WeeklyProgressProps {
  currentWeek: number;
}

export default function WeeklyProgress({ currentWeek }: WeeklyProgressProps) {
  const progressPercent = (currentWeek / 40) * 100;

  const trimesterWeeks = [
    { name: "First Trimester", start: 1, end: 12, color: "bg-pink-400" },
    { name: "Second Trimester", start: 13, end: 27, color: "bg-purple-400" },
    { name: "Third Trimester", start: 28, end: 40, color: "bg-blue-400" },
  ];

  return (
    <Card className="border-2 border-purple-100">
      <CardHeader>
        <CardTitle className="text-2xl text-gray-900">Pregnancy Progress</CardTitle>
        <CardDescription>Your journey at a glance</CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Progress Bar */}
        <div>
          <div className="flex justify-between text-sm text-gray-600 mb-2">
            <span>Week 1</span>
            <span>Week {currentWeek} of 40</span>
            <span>Week 40</span>
          </div>
          <div className="h-4 bg-gray-100 rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-pink-400 via-purple-400 to-blue-400 rounded-full transition-all duration-500"
              style={{ width: `${progressPercent}%` }}
            />
          </div>
          <p className="text-center text-sm text-gray-600 mt-2">
            {Math.round(progressPercent)}% complete
          </p>
        </div>

        {/* Trimester Breakdown */}
        <div className="space-y-3">
          {trimesterWeeks.map((trimester) => {
            const isActive = currentWeek >= trimester.start && currentWeek <= trimester.end;
            const isComplete = currentWeek > trimester.end;
            const trimesterProgress = isComplete
              ? 100
              : isActive
                ? ((currentWeek - trimester.start + 1) / (trimester.end - trimester.start + 1)) * 100
                : 0;

            return (
              <div
                key={trimester.name}
                className={`p-4 rounded-lg border-2 transition-all ${
                  isActive
                    ? "border-purple-300 bg-purple-50"
                    : isComplete
                      ? "border-green-200 bg-green-50"
                      : "border-gray-100 bg-gray-50"
                }`}
              >
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-2">
                    <span
                      className={`w-3 h-3 rounded-full ${
                        isComplete ? "bg-green-500" : isActive ? trimester.color : "bg-gray-300"
                      }`}
                    />
                    <span
                      className={`font-medium ${
                        isActive ? "text-gray-900" : "text-gray-600"
                      }`}
                    >
                      {trimester.name}
                    </span>
                  </div>
                  <span className="text-sm text-gray-500">
                    Weeks {trimester.start}-{trimester.end}
                  </span>
                </div>
                <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                  <div
                    className={`h-full rounded-full transition-all duration-500 ${
                      isComplete ? "bg-green-400" : trimester.color
                    }`}
                    style={{ width: `${trimesterProgress}%` }}
                  />
                </div>
                {isActive && (
                  <p className="text-xs text-purple-600 mt-2">
                    You are here - Week {currentWeek}
                  </p>
                )}
                {isComplete && (
                  <p className="text-xs text-green-600 mt-2">Completed</p>
                )}
              </div>
            );
          })}
        </div>

        {/* Countdown */}
        <div className="text-center p-4 bg-gradient-to-r from-purple-50 to-pink-50 rounded-lg">
          <p className="text-sm text-gray-600">Weeks remaining</p>
          <p className="text-4xl font-bold text-purple-600">{40 - currentWeek}</p>
        </div>
      </CardContent>
    </Card>
  );
}
